import { ocr_zh, screen } from "../util";

export type Route = {
  nextPage: BasePage // 下一页
  action: () => boolean // 到下一页的动作
}

export abstract class BasePage {
  abstract name: string // 页面名称
  /**
   * 根据图片判断是否是本页面
   * let point = img.findImage(页面特征图)
   * return point && colors.isSimilar(img.pixel(point.x,point.y),页面特征图.pixel(0,0),100)
   * @param img 屏幕截图
   */
  abstract is(img: ImageWrapper): boolean
  // 返回上一页
  back(): boolean {
    return this.clickPoint(50, screen.height - 100)
  }
  routes(): Route[] | void { return [] } // 路由表
  constructor() {
    PageRoute.registerPage(this)
  }
  protected click(point: OpenCV.Point | null | undefined): boolean {
    if (!point) {
      return false
    }
    return this.clickPoint(point.x, point.y)
  }
  protected clickPoint(x: number, y: number): boolean {
    return click(x, y)
  }
}
// 辅助类型，用于内部路径记录
interface PathStep {
  currentPage: BasePage
  nextPage: BasePage
  route: Route
}

export class PageRoute {
  private static knownPages: BasePage[] = []
  // 注册页面
  static registerPage(page: BasePage) {
    if (!this.knownPages.includes(page)) {
      this.knownPages.push(page)
    }
  }

  static currentPage(img: ImageWrapper): BasePage {
    for (const page of this.knownPages) {
      if (page instanceof UnknownPage) continue
      try {
        if (page.is(img)) {
          return page
        }
      } catch (e) {
        console.error(`页面 ${page.name} 识别出错:`, e)
      }
    }
    return unknownPage
  }

  // BFS 查找路径
  private static findPath(start: BasePage, target: BasePage, maxSteps: number): PathStep[] {
    if (start === target) return []

    const queue: { page: BasePage, path: PathStep[] }[] = []
    queue.push({ page: start, path: [] })

    const visited = new Set<BasePage>()
    visited.add(start)

    while (queue.length > 0) {
      const { page: current, path: currentPath } = queue.shift()!

      if (currentPath.length >= maxSteps) continue

      const routes = current.routes() || []

      for (const route of routes) {
        const next = route.nextPage
        if (visited.has(next)) continue

        const newPath = [...currentPath, { currentPage: current, nextPage: next, route }]

        if (next === target) {
          return newPath
        }

        visited.add(next)
        queue.push({ page: next, path: newPath })
      }
    }

    return []
  }

  /**
   * 前往目标页面：
   * 1. 识别当前页面 currentPage
   * 2. currentPage === targetPage 返回true
   * 3. currentPage === unknownPage 时，尝试执行back3次，成功时重置尝试次数，重新执行步骤1；连续3次失败返回false，
   * 4. dfs 搜索 currentPage 到 targetPage 的路径，执行action到达下一页，action返回false时返回false，action返回true时，页面不变抛出错误。
   * 5. 重复上述步骤，直到currentPage === targetPage
   * 优化当前逻辑
   * @param targetPage 目标页面
   */
  static goto(targetPage: BasePage, maxSteps: number = 20, maxRetryCount: number = 3): boolean {
    let sleepTime = 800
    let lastPage: BasePage | null = null
    let retryCount = 0
    let path: PathStep[] = []

    const pageLog: string[] = []
    for (let attempt = 0; attempt < maxSteps; attempt++) {
      if (retryCount >= maxRetryCount) {
        // console.warn(`[路由] 页面重试 ${maxRetryCount} 次失败`)
        return false
      }

      let currentPage = this.currentPage(screen.capture())
      if (currentPage === unknownPage) { // 可能是过渡动画，重新识别1次
        sleep(600)
        currentPage = this.currentPage(screen.capture())
      }
      // 记录页面轨迹（去重）
      if (pageLog[pageLog.length - 1] !== currentPage.name) {
        pageLog.push(currentPage.name)
      }
      // 检查是否卡在相同页面（action 未生效）
      if (lastPage && lastPage === currentPage) {
        // console.log(`当前页面：${currentPage.name} 和上一页相同，上一次 action 未生效`)
        retryCount++
        sleep(sleepTime)
        continue
      }
      if (currentPage === targetPage) {
        //console.log(`[路由] 路径： ${pageLog.join(" -> ")}`)
        return true
      }
      if (currentPage === unknownPage) {
        // if (retryCount >= maxRetryCount) {
        //   //console.warn(`[路由] 未知页面重试 ${maxRetryCount} 次失败`)
        //   return false
        // }

        const backSuccess = currentPage.back()
        if (backSuccess) {
          retryCount = 0
          lastPage = null
        } else {
          retryCount++
        }
        //console.log("[路由] 尝试从未知页面返回", backSuccess, retryCount)
        sleep(sleepTime)
        continue
      }
      // 路径无效或不属于当前页，重新规划
      if (path.length === 0 || path[0].currentPage !== currentPage) {
        path = this.findPath(currentPage, targetPage, 20)
        if (path.length === 0) {
          const backSuccess = currentPage.back()
          if (backSuccess) {
            retryCount = 0
            lastPage = null
          } else {
            retryCount++
          }
          // console.log(`[路由] 无路径: ${currentPage.name} → ${targetPage.name}，尝试返回`, backSuccess, retryCount)
          sleep(sleepTime)
          continue
        }
      }
      // 执行下一步
      const step = path.shift()!
      if (!step.route.action.call(currentPage)) {
        //console.error(`[路由] 步骤 "${currentPage.name} -> ${step.nextPage.name}" 执行失败`)
        return false
      }
      lastPage = currentPage
      sleep(sleepTime)
    }
    //console.error(`[路由] 尝试 ${maxSteps} 次，仍未到达目标页面： "${targetPage.name}"`)
    return false
  }
}


export const img_活动_免费 = images.read("./images/活动_免费.png")
export const img_数量_最大 = images.read("./images/数量_最大.png")
export const img_扫荡 = images.read("./images/扫荡.png")
export const img_一键领取 = images.read("./images/一键领取.png")

const img_邀请 = images.read("./images/添加队友.png")
const img_速度角力_邀请 = images.read("./images/战斗.速度角力_邀请_717_1336_893_1397.png")
export function 添加队友_point() {
  let time = Date.now()
  let point
  if (time < 1775750400000) {
    point = images.findImageInRegion(screen.capture(), img_速度角力_邀请,
      screen.width * 0.6, screen.height * 0.65, screen.width * 0.4, screen.height * 0.2)
  } else {
    point = images.findImageInRegion(screen.capture(), img_邀请,
      screen.width * 0.6, screen.height * 0.65, screen.width * 0.4, screen.height * 0.2)
  }
  return point
}
const img_离开 = images.read("./images/离开.png")
export function 离开_point() {
  return images.findImageInRegion(screen.capture(), img_离开,
    screen.width * 0.7, screen.height * 0.65, screen.width * 0.3, screen.height * 0.2)
}
const colors_副本邀请_多点: colorPaths = [[126, 39, '#501d22'], [54, 37, '#4d1e24'], [107, 0, '#4c1d24'], [132, 39, '#501d22'], [35, 36, '#4e1d26'], [134, 35, '#4c1d24'], [54, 9, '#ffef9f'], [28, 38, '#4f1c25'], [91, 39, '#501d22'], [84, 38, '#4e1d23'], [136, 14, '#4c1c23'], [122, 37, '#4c1e24'], [67, 0, '#4c1e24'], [96, 37, '#4c1e24'], [40, 35, '#49171a'], [105, 21, '#fff6c8'], [98, 39, '#501d22'], [134, 4, '#4c1c23'], [79, 18, '#fff4be'], [114, 20, '#fff5c5'], [3, 12, '#fff1a9'], [40, 39, '#4f191d'], [37, 33, '#4d1a1d'], [97, 39, '#501d22'], [134, 8, '#4c1c23'], [113, 28, '#fffae1'], [80, 37, '#4c1e24'], [117, 37, '#4c1e25'], [35, 39, '#531d21']]
const colors_副本邀请 = '#531c21'
const img_副本邀请 = images.read("./images/副本邀请.png")
export function 副本邀请_point() {
  let point = images.findMultiColors(screen.capture(), colors_副本邀请, colors_副本邀请_多点, {
    region: [screen.width * 0.6, screen.height * 0.6, screen.width * 0.4, screen.height * 0.3],
    threshold: 26,
  })
  if (!point) {
    point = images.findImageInRegion(screen.capture(), img_副本邀请,
      screen.width * 0.6, screen.height * 0.6, screen.width * 0.4, screen.height * 0.3)
  }
  return point
}

const img_关闭_边框 = images.read("./images/关闭_边框.png")
const 关闭_color = img_关闭_边框.pixel(1, 1)
const colors_关闭_无框_多点: colorPaths = [[4, 13, "#fde6bc"], [6, 21, "#fce4bb"], [13, 42, "#fadda4"], [16, 48, "#fdd59d"], [-1, 24, "#fbe3ba"], [14, 22, "#fce4bb"], [21, 18, "#ffebc4"], [29, 15, "#fff8d8"], [0, 2, "#fee6bc"], [4, 7, "#fde5bb"], [2, 19, "#fde9c4"], [10, 24, "#fce4bb"], [15, 47, "#f3cb93"], [-15, 29, "#fee9c4"], [12, 23, "#fce4bb"]]
const colors_关闭_无框_多点_exclude: colorPaths = [[-8, 14, "#1b1209"], [0, 43, "#1b110a"], [26, 35, "#191009"], [14, 11, "#1b1108"]]
const colors_关闭_无框 = "#fff8d3"
const colors_关闭_无框2_多点: colorPaths = [[4, 5, "#ebdab8"], [10, 11, "#ebdab9"], [17, 17, "#ebdab8"], [30, 26, "#eed4a9"], [32, 29, "#f1d5a4"], [-1, 31, "#ead9b9"], [2, 26, "#ebdab8"], [9, 21, "#ebdab8"], [17, 13, "#ebdab8"], [31, -4, "#f8ead1"], [25, 3, "#eddcbc"]]
const colors_关闭_无框2_多点_exclude: colorPaths = [[12, -6, "#0d0a07"], [36, 12, "#201b11"], [17, 35, "#13110c"], [15, 40, "#110c07"], [38, 17, "#090704"]]
const colors_关闭_无框2 = "#ebdab8"
export function 关闭_point(img: ImageWrapper = screen.capture()) {
  let point = images.findMultiColors(img, colors_关闭_无框, colors_关闭_无框_多点, {
    region: [screen.width * 0.8, 0, screen.width * 0.2, screen.height * 0.4], threshold: 26
  })
  if (point) {
    for (let item of colors_关闭_无框_多点_exclude) {
      if (images.detectsColor(img, colors_关闭_无框, point.x + item[0], point.y + item[1], 26, "diff")) {
        point = null
        break
      }
    }
    if (point) {
      point.y += 30
      return point
    }
  }

  point = images.findMultiColors(img, colors_关闭_无框2, colors_关闭_无框2_多点, {
    region: [screen.width * 0.82, 0, screen.width * 0.18, screen.height * 0.4],
    threshold: 20
  })
  if (point) {
    for (let item of colors_关闭_无框2_多点_exclude) {
      if (images.detectsColor(img, colors_关闭_无框2, point.x + item[0], point.y + item[1], 26, "diff")) {
        point = null
        break
      }
    }
    if (point) {
      point.y += 30
      return point
    }

  }
  point = images.findImageInRegion(img, img_关闭_边框,
    screen.width * 0.8, 0, screen.width * 0.2, screen.height * 0.4)
  if (point && colors.isSimilar(img.pixel(point.x + 1, point.y + 1), 关闭_color, 26)) {
    point.y += 30
    return point
  }
  return undefined
}

const img_确定 = images.read("./images/确定.png")
const img_确定_2 = images.read("./images/确定_2.png")
const img_确定_更新_重启 = images.read("./images/确定_更新_重启.png")
export function 确定_point() {
  let img = screen.capture()
  let point = images.findImageInRegion(img, img_确定,
    screen.width * 0.33, screen.height * 0.6, screen.width * 0.45, screen.height * 0.2)
  if (!point) {
    point = images.findImageInRegion(img, img_确定_2,
      screen.width * 0.33, screen.height * 0.5, screen.width * 0.45, screen.height * 0.3)
  }
  if (!point) {
    point = images.findImageInRegion(img, img_确定_更新_重启,
      screen.width * 0.33, screen.height * 0.6, screen.width * 0.3, screen.height * 0.3)
  }
  return point || undefined
}

const img_确认 = images.read("./images/确认.png")
export function 确认_point() {
  return images.findImageInRegion(screen.capture(), img_确认,
    screen.width * 0.5, screen.height * 0.5, screen.width * 0.3, screen.height * 0.3)
}

const img_领取 = images.read("./images/领取.png")
export function 领取_point() {
  return images.findImageInRegion(screen.capture(), img_领取,
    screen.width * 0.6, screen.height * 0.1, screen.width * 0.4, screen.height * 0.4)
}

const img_退队 = images.read("./images/退队.png")
export function 退队_point() {
  let point = images.findImageInRegion(screen.capture(), img_退队,
    screen.width * 0.7, screen.height * 0.65, screen.width * 0.3, screen.height * 0.2)
  return !!point
}

export function pageChange(beforeImg: ImageWrapper) {
  const afterImg = screen.capture(0, false)
  const isScreenChanged = images.findImage(beforeImg, afterImg, { threshold: 0.8 })
  beforeImg.recycle()
  return !isScreenChanged
}
// 兜底页面
class UnknownPage extends BasePage {
  name: string = "未知页面"
  static img_跳过 = images.read("./images/战斗.能源之变.跳过_912_283_986_349.png")
  is(img: ImageWrapper): boolean { return true }
  back(): boolean {
    let point = 关闭_point()
    if (point) {
      return this.click(point)
    }
    point = images.findImageInRegion(screen.capture(), UnknownPage.img_跳过,
      screen.width * 0.6, screen.height * 0.1, screen.width * 0.4, screen.height * 0.4) || undefined
    if (point) {
      return this.click(point)
    }
    const beforeImg = screen.forceCapture()
    this.clickPoint(50, screen.height - 50)
    sleep(150)
    this.clickPoint(screen.width / 2 - 20, screen.height - 20)
    sleep(1000)
    return pageChange(beforeImg)
  }
}
export const unknownPage = new UnknownPage()

class Page_重新连接 extends BasePage {
  static colors_重新连接_多点: colorPaths = [[109, 30, '#5d3105'], [6, 22, '#4d2a07'], [124, 12, '#39220a'], [46, 55, '#ffc138'], [31, 2, '#ffbc34'], [199, 34, '#ffa813'], [35, 55, '#ffc43c'], [97, 32, '#febc30'], [108, 21, '#4b2908'], [87, 19, '#472808'], [106, 38, '#6d3803'], [56, 30, '#5d3105'], [67, 21, '#4b2907'], [29, 1, '#ffbb33'], [107, 54, '#ffad25'], [146, 41, '#ffb723'], [175, 45, '#7b3e02'], [138, 1, '#ffb722'], [191, 57, '#ffa514'], [89, 21, '#4b2907'], [178, 54, '#ffb019'], [78, 27, '#572f06'], [198, 53, '#fea315'], [63, 35, '#673504'], [159, 19, '#472808'], [131, 21, '#4b2908'], [176, 57, '#ffb21d'], [200, 18, '#ffa914'], [33, 54, '#ffc33c']]
  static colors_重新连接 = '#ffc239'
  name: string = "Page_重新连接"
  重新连接_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_重新连接.colors_重新连接, Page_重新连接.colors_重新连接_多点,
      {
        region: [img.getWidth() * 0.3, img.getHeight() * 0.5, img.getWidth() * 0.3, img.getHeight() * 0.3],
        threshold: 26
      })
    if (point) {
      this.重新连接_point || (this.重新连接_point = point)
      return true
    }
    return false
  }
  back(): boolean {
    return this.click(this.重新连接_point)
  }
}
export const page_重新连接 = new Page_重新连接()

function uniqueDescMatches(matches: org.autojs.autojs.core.image.TemplateMatching.Match[]) {
  const seen = new Set<string>();
  return matches.filter(match => {
    const key = match.point.y + "";
    if (seen.has(key)) {
      return false;
    }
    seen.add(key);
    return true;
  }).sort((a, b) => b.point.y - a.point.y);
}

const img_组队邀请_邀请 = images.read("./images/组队邀请_邀请.png")
const img_组队邀请_接受 = images.read("./images/组队邀请_接受.png")
const img_组队邀请_战力 = images.read("./images/组队邀请_战力.png")
export function find_队友(isLeader: boolean) {
  let temps: Teammate[] = []
  let j = 0
  let x
  while (true) {
    let img = screen.forceCapture()
    let result = images.matchTemplate(img, isLeader ? img_组队邀请_邀请 : img_组队邀请_接受,
      { region: [screen.width * 0.7, screen.height * 0.1, screen.width * 0.2, screen.height * 0.8] })
    let size = temps.length
    let matches = uniqueDescMatches(result.matches)
    let arr: Teammate[] = []
    for (let match of matches) {
      let temp
      x || (x = screen.width - match.point.x - 10)
      if (isLeader) {
        temp = images.clip(img, x, match.point.y + 20, 300, 60)
      } else {
        temp = images.clip(img, x, match.point.y, 300, 60)
      }
      let exists
      for (let it of temps) {
        if (images.findImage(it.img, temp, { threshold: 0.9 })) {
          //log(ocr_zh(temp).text, "跳过", ocr_zh(it.img).text)
          temp.recycle()
          exists = true
          break
        }
      }
      if (exists) {
        break
      }
      arr.push({ img: temp, name: ocr_zh(temp).text })
    }
    for (let i = arr.length - 1; i >= 0; i--) {
      //log(arr[i].name,x)
      temps.push(arr[i])
    }
    if (size == temps.length || temps.length < 5) {
      break
    }
    gesture(300, [screen.width * 0.3, screen.height * 0.7], [screen.width * 0.4, screen.height * 0.3])
    sleep(100)
    gesture(100, [screen.width * 0.3, screen.height * 0.7], [screen.width * 0.7, screen.height * 0.7])
    sleep(700)
  }
  return temps
}

export function select_队友(teammate: Teammate): OpenCV.Point | null {
  let last: ImageWrapper | null = null
  while (true) {
    let img = screen.forceCapture()
    let point = images.findImageInRegion(img, teammate.img,
      0, screen.height * 0.1, screen.width, screen.height * 0.8, 0.9)
    if (point) {
      point.x = screen.width - point.x
      point.y += 30
      return point
    }
    let result = images.matchTemplate(img, img_组队邀请_战力,
      { region: [screen.width * 0.1, screen.height * 0.1, screen.width * 0.8, screen.height * 0.8] })
    let matches = uniqueDescMatches(result.matches)
    if (matches.length == 0) {
      return null
    }
    let temp = images.clip(img, matches[0].point.x, matches[0].point.y - 50, 300, 50)
    if (!temp) {
      last = temp
    } else if (last && images.findImage(temp, last, { threshold: 0.9 })) {
      // 最后一个
      return null
    }
    gesture(300, [screen.width * 0.3, screen.height * 0.7], [screen.width * 0.4, screen.height * 0.3])
    sleep(200)
    gesture(100, [screen.width * 0.3, screen.height * 0.7], [screen.width * 0.7, screen.height * 0.7])
    sleep(700)
  }
}

class Page_组队邀请_推荐 extends BasePage {
  static img_组队邀请_推荐 = images.read("./images/组队邀请_推荐.png")
  static colors_组队邀请_好友_多点: colorPaths = [[5, -1, '#71543c'], [5, 12, '#79583c'], [24, 13, '#c1926c'], [39, 12, '#79583c'], [57, 22, '#c1926c'], [68, 19, '#8b6749'], [-329, -46, '#d5c5aa'], [-339, -36, '#fdf5e5']]
  static colors_组队邀请_好友 = '#c1926c'
  name: string = "Page_组队邀请_推荐"
  好友_point: OpenCV.Point | null = null
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_组队邀请_推荐.img_组队邀请_推荐,
      0, screen.height * 0.6, screen.width * 0.3, screen.height * 0.4)
    if (point) {
      this.好友_point || (this.好友_point = images.findMultiColors(img, Page_组队邀请_推荐.colors_组队邀请_好友, Page_组队邀请_推荐.colors_组队邀请_好友_多点, {
        region: [0, screen.height * 0.7, screen.width, screen.height * 0.3],
        threshold: 26,
      }))
      return true
    }
    return false
  }

  routes(): Route[] | void {
    return [{ nextPage: page_组队邀请_好友, action: () => this.click(this.好友_point) }]
  }
}

export const page_组队邀请_推荐 = new Page_组队邀请_推荐()
class Page_组队邀请_好友 extends BasePage {
  static colors_组队邀请_好友_多点: colorPaths = [[70, 34, '#ffffff'], [91, 32, '#e87f24'], [1, 29, '#e77e24'], [27, 14, '#df7820'], [91, 38, '#eb8324'], [79, 9, '#ffffff'], [58, 2, '#db7420'], [91, 3, '#dc7520'], [91, 10, '#dd7720'], [11, 2, '#db7420'], [35, 26, '#ffffff'], [84, 0, '#da741f'], [59, 27, '#ffffff'], [10, 52, '#ef8524'], [80, 49, '#ef8424'], [84, 5, '#dd7520'], [68, 45, '#ed8424'], [1, 17, '#e17a20'], [69, 46, '#ee8524']]
  static colors_组队邀请_好友 = '#da741e'
  static colors_组队邀请_好友_邀请_多点: colorPaths = [[26, 33, '#6d3803'], [18, 39, '#7b3e01'], [18, 44, '#ffb72b'], [45, 14, '#ffaf24'], [70, 43, '#ffba26'], [44, 0, '#ffbb32'], [43, 26, '#ffbb2e'], [53, 20, '#4f2b07'], [3, 5, '#ffbb33'], [39, 16, '#462709'], [17, 31, '#693604'], [70, 39, '#fdab1f'], [88, 44, '#ffb529'], [91, 42, '#ffb11f'], [79, 38, '#793d02'], [67, 0, '#ffb322'], [45, 12, '#ffaf24'], [90, 41, '#ffb521'], [40, 5, '#ffbd31']]
  static colors_组队邀请_好友_邀请 = '#ffc139'
  name: string = "Page_组队邀请_好友"
  is(img: ImageWrapper): boolean {
    return !!images.findMultiColors(img, Page_组队邀请_好友.colors_组队邀请_好友, Page_组队邀请_好友.colors_组队邀请_好友_多点, {
      region: [screen.width * 0.2, screen.height * 0.6, screen.width * 0.4, screen.height * 0.4],
      threshold: 26,
    })
  }

  click_邀请(teammateImg: Teammate) {
    return this.click(select_队友(teammateImg))
  }
}
export const page_组队邀请_好友 = new Page_组队邀请_好友()

class Page_组队邀请_接受邀请列表 extends BasePage {
  static colors_组队邀请_接受_多点: colorPaths = [[69, 42, '#f9a81e'], [53, 14, '#3e230a'], [22, 28, '#5f3105'], [83, 32, '#ffb722'], [83, 39, '#965609'], [67, 28, '#5f3105'], [17, 37, '#ffb632'], [89, 44, '#ffb421'], [87, 32, '#ffb620'], [86, 8, '#fdac20'], [6, 14, '#3e230a'], [55, 5, '#ffaf24'], [20, 38, '#eba226'], [80, 6, '#7f5914'], [75, 43, '#d79118'], [87, 7, '#feac20'], [47, 11, '#be811d'], [29, 9, '#321e0b'], [54, 42, '#803f01'], [75, 5, '#ffb723'], [63, 21, '#845611'], [29, 3, '#ffbd31'], [22, 21, '#4e2a08'], [50, 20, '#4c2908'], [10, 49, '#ffb72f'], [76, 13, '#3f260b'], [50, 14, '#db951e'], [72, 43, '#fdb522'], [20, 52, '#ffbe35']]
  static colors_组队邀请_接受 = '#ffc13a'
  name: string = "Page_组队邀请_接受邀请列表"
  is(img: ImageWrapper): boolean {
    return !!images.findMultiColors(img, Page_组队邀请_接受邀请列表.colors_组队邀请_接受, Page_组队邀请_接受邀请列表.colors_组队邀请_接受_多点, {
      region: [screen.width * 0.5, screen.height * 0.1, screen.width * 0.5, screen.height * 0.8],
      threshold: 26,
    })
  }

  click_接受邀请(teammateImg: Teammate) {
    return this.click(select_队友(teammateImg))
  }
}
export const page_组队邀请_接受邀请列表 = new Page_组队邀请_接受邀请列表()

class Page_快速巡逻 extends BasePage {
  static img_快速巡逻 = images.read("./images/快速巡逻.png")
  name: string = "Page_快速巡逻"
  private 领取_point!: OpenCV.Point
  private 快速巡逻_point!: OpenCV.Point
  private readonly color = Page_快速巡逻.img_快速巡逻.pixel(0, 0)
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_快速巡逻.img_快速巡逻,
      screen.width * 0, screen.height * 0.7, screen.width * 0.4, screen.height * 0.3)
    if (point) {
      this.快速巡逻_point = point
      let flag = colors.isSimilar(img.pixel(point.x, point.y), this.color, 26)
      if (!this.领取_point) {
        point.x = screen.width / 2 + point.x
        this.领取_point = point
      }
      return flag
    }
    return false
  }

  back() {
    this.click(this.领取_point)
    sleep(1000)
    return super.back()
  }

  快速巡逻() {
    return this.click(this.快速巡逻_point)
  }
}
export const page_快速巡逻 = new Page_快速巡逻()

class Page_登录 extends BasePage {
  static colors_登录_开始游戏_多点: colorPaths = [[63, 50, "#ffd91b"], [121, 46, "#fad10b"], [106, 30, "#843708"], [121, 12, "#ffc81a"], [213, 13, "#6b3210"], [240, 46, "#ffd51f"], [239, 26, "#fed326"], [174, 29, "#ffdb1d"], [30, 6, "#603013"], [122, 41, "#fdd315"], [39, 53, "#ffea24"], [57, 50, "#fdd716"], [88, 40, "#fad113"], [76, 25, "#7c350a"], [36, 47, "#ffe123"], [225, 54, "#fed617"], [24, 8, "#633112"], [33, 44, "#ffe025"], [34, 12, "#fffb00"], [24, 12, "#693211"], [25, 35, "#ffce1c"], [75, 45, "#f8cf11"], [105, 35, "#fffb00"], [57, 12, "#fffb00"], [103, 24, "#ffcb1a"], [236, 36, "#ffda22"], [229, 18, "#ffca1e"], [15, 52, "#fed81a"], [205, 15, "#ffc81a"], [221, 55, "#fed91b"], [236, 19, "#ffcb1c"], [176, 1, "#ffbe19"], [6, 32, "#ffd427"], [239, 0, "#ffb71c"], [235, 34, "#ffd722"], [68, 27, "#7f3609"], [221, 11, "#683111"], [3, 41, "#ffd924"], [79, 21, "#76340c"], [158, 29, "#833709"], [136, 40, "#ffcf11"], [18, 22, "#78350c"], [136, 25, "#7d360b"], [202, 7, "#ffc81c"], [43, 43, "#fedf22"], [56, 47, "#fddc1d"], [147, 50, "#ffee1f"], [25, 33, "#ffcb1c"], [191, 36, "#ffd317"], [99, 52, "#ffef1f"], [219, 53, "#fee922"], [242, 22, "#ffc81f"], [242, 8, "#ffc11c"], [239, 6, "#ffbd1c"], [12, 46, "#fdd31e"], [66, 51, "#ffdc1e"], [207, 55, "#ffef23"], [125, 56, "#ffd812"], [178, 39, "#fed618"], [90, 29, "#823608"], [93, 15, "#6e330f"], [53, 17, "#fdc417"], [69, 54, "#fcdb15"], [74, 50, "#ffdb14"], [238, 2, "#ffb91c"], [161, 41, "#ffe71d"], [240, 7, "#ffbf1c"], [193, 19, "#73340d"], [76, 42, "#ffd216"], [64, 6, "#ffc01a"], [70, 38, "#ffd118"], [118, 18, "#ffd61f"], [5, 7, "#ffb91d"], [149, 34, "#fffb00"], [156, 22, "#fec919"], [113, 52, "#fed50f"], [176, 4, "#fec118"], [71, 7, "#623013"], [44, 18, "#72340e"], [238, 22, "#ffc91c"], [27, 27, "#fdc51d"], [25, 39, "#ffcf1c"], [211, 7, "#623013"], [233, 3, "#ffbb1c"], [44, 48, "#ffe523"], [137, 44, "#ffd212"], [218, 42, "#ffe023"], [34, 6, "#603013"], [110, 1, "#592f15"], [227, 23, "#ffce1c"], [121, 10, "#ffc81a"], [94, 52, "#ffef20"], [121, 47, "#fed40f"], [217, 41, "#ffe023"], [80, 54, "#fff123"], [232, 4, "#ffbc1c"], [62, 7, "#fec21c"], [176, 18, "#ffd51c"], [124, 48, "#fdd40f"], [174, 47, "#fcd610"], [213, 25, "#7c350a"], [214, 20, "#75340d"], [41, 40, "#ffdf23"], [162, 10, "#673211"], [14, 7, "#623013"], [215, 27, "#7f3609"], [221, 54, "#ffdb1d"], [126, 26, "#7e360a"], [233, 36, "#fdd920"], [213, 39, "#ffe120"], [140, 38, "#ffd217"], [168, 41, "#ffe520"], [190, 34, "#fdcc16"], [172, 54, "#ffe014"], [79, 47, "#fed416"], [31, 28, "#ffcb1d"], [13, 51, "#ffde20"], [220, 41, "#ffe023"], [47, 48, "#ffe723"], [210, 6, "#603013"], [226, 44, "#ffe528"], [28, 47, "#ffe028"], [138, 55, "#fff21e"], [69, 0, "#582e16"], [42, 44, "#ffe427"], [228, 24, "#ffce1c"], [61, 16, "#ffcd1c"], [188, 15, "#6e330f"], [77, 18, "#72330e"], [187, 55, "#ffdf13"], [15, 38, "#ffcd1d"], [182, 38, "#fed218"], [141, 2, "#5b2f15"], [148, 15, "#6e330f"], [109, 44, "#ffeb1e"], [175, 49, "#fbda14"], [8, 45, "#ffd11f"], [209, 44, "#ffe923"], [150, 44, "#ffe81e"], [3, 8, "#ffb81d"], [241, 31, "#fed21c"], [168, 55, "#ffdc11"], [194, 21, "#76340c"], [111, 14, "#6c320f"], [72, 39, "#ffd217"], [202, 18, "#ffc81a"], [236, 10, "#ffc21d"], [11, 39, "#ffcd1b"], [147, 40, "#ffdd19"], [13, 19, "#ffc621"], [203, 53, "#fff022"], [235, 15, "#ffc71c"], [235, 14, "#ffc61c"], [118, 29, "#ffdd1c"], [204, 48, "#ffe921"], [8, 24, "#fec521"], [186, 2, "#5b2f15"], [43, 20, "#75340d"], [25, 14, "#6c3210"], [235, 33, "#ffd722"], [154, 52, "#fff11e"], [143, 34, "#fffb00"], [183, 50, "#ffd812"], [212, 17, "#71330e"], [104, 47, "#ffec1f"], [218, 45, "#fee621"], [191, 20, "#75340d"], [195, 55, "#fff022"], [45, 56, "#ffeb25"], [164, 43, "#ffe920"], [3, 30, "#ffd023"], [42, 52, "#ffea24"], [68, 43, "#ffd01a"], [216, 27, "#7f3609"], [111, 25, "#7c350a"], [107, 30, "#843708"], [170, 12, "#6a3211"], [0, 37, "#ffd521"], [230, 13, "#ffbf1d"], [105, 10, "#663111"], [226, 53, "#ffdd1d"], [171, 28, "#ffdc1e"], [16, 25, "#7d360b"], [139, 45, "#ffd811"], [197, 47, "#fee41e"], [175, 1, "#ffbe19"], [184, 3, "#5c2f14"], [225, 23, "#ffd01e"], [94, 10, "#663111"], [238, 4, "#ffba1c"], [5, 37, "#ffd321"], [123, 10, "#ffcb1c"], [94, 16, "#6f330f"], [51, 54, "#fbda14"], [154, 53, "#fff01f"], [45, 45, "#ffe023"], [177, 50, "#ffdd17"], [41, 48, "#ffe523"], [205, 56, "#ffef23"]]
  static colors_登录_开始游戏 = "#ffb51d"
  name: string = "Page_登录"
  private 登录_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_登录.colors_登录_开始游戏, Page_登录.colors_登录_开始游戏_多点, {
      region: [img.getWidth() * 0.1, img.getHeight() * 0.7, img.getWidth() * 0.8, img.getHeight() * 0.3],
      threshold: 26
    })
    if (point) {
      this.登录_point || (this.登录_point = point)
      return true
    }
    return false
  }

  back(): boolean {
    return this.click(this.登录_point)
  }
}
export const page_登录 = new Page_登录()
class Page_继续挑战 extends BasePage {
  static colors_继续挑战_多点: colorPaths = [[56, 3, "#a6bd26"], [3, 8, "#b2ca30"], [127, 26, "#2c360c"], [147, 9, "#394510"], [194, 13, "#8ca409"], [126, 15, "#343f0e"], [51, 27, "#b0c32c"], [5, 25, "#b6c934"], [52, 35, "#aec329"], [7, 47, "#b5c931"], [62, 47, "#a6bc24"], [102, 36, "#252d0a"], [34, 3, "#b2c52c"], [196, 8, "#8ba208"], [47, 3, "#a9c026"], [28, 49, "#b1c72e"], [190, 21, "#91a70c"], [138, 45, "#98ad15"], [165, 22, "#2f390d"], [95, 27, "#a6b920"], [116, 2, "#a2b71c"], [3, 4, "#b3cb30"], [110, 46, "#a2b51c"], [181, 44, "#90a70c"], [15, 18, "#323d0e"], [82, 22, "#2f390d"], [138, 23, "#9eb318"], [70, 31, "#29320b"], [13, 38, "#232c09"], [162, 45, "#9aaf13"], [4, 23, "#b2c830"], [179, 31, "#94ab0c"], [59, 38, "#242c09"], [113, 3, "#a2b71c"], [132, 0, "#98b015"], [191, 29, "#90a40b"], [41, 12, "#36420f"], [161, 0, "#9aaf10"], [165, 17, "#333e0e"], [177, 46, "#92a60d"], [12, 2, "#b2c730"], [91, 52, "#9fb51e"], [95, 50, "#9eb51c"], [121, 52, "#a3b51c"], [7, 1, "#b0c630"], [177, 0, "#90a70c"], [78, 34, "#272f0a"], [69, 50, "#acbf24"], [150, 14, "#35400f"]]
  static colors_继续挑战 = "#b6cb32"
  name: string = "Page_继续挑战"
  private 继续挑战_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_继续挑战.colors_继续挑战, Page_继续挑战.colors_继续挑战_多点,
      {
        region: [0, img.getHeight() / 2, img.getWidth() / 2, img.getHeight() / 4],
        threshold: 26
      })
    if (point && !this.继续挑战_point) {
      this.继续挑战_point = point
    }
    return !!point
  }

}
export const page_继续挑战 = new Page_继续挑战()