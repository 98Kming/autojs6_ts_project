import { screen } from "../util";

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
  abstract is(img: Image): boolean
  // 返回上一页
  back(): boolean {
    return this.clickPoint(100, screen.height - 100)
  }
  routes(): Route[] | void { } // 路由表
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
  private static readonly MAX_SAME_UNKNOWN_RETRY = 3
  // 注册页面
  static registerPage(page: BasePage) {
    if (!this.knownPages.includes(page)) {
      this.knownPages.push(page)
    }
  }

  static currentPage(img: Image): BasePage {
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
  static goto(targetPage: BasePage, maxSteps: number = 10): boolean {
    let sleepTime = 1200
    let lastPage: BasePage | null = null
    let unknownRetryCount = 0
    let path: PathStep[] = []

    const pageLog: string[] = []
    for (let attempt = 0; attempt < maxSteps; attempt++) {
      const img = screen.capture()
      const currentPage = this.currentPage(img)
      // 记录页面轨迹（去重）
      if (pageLog[pageLog.length - 1] !== currentPage.name) {
        pageLog.push(currentPage.name)
      }
      // 检查是否卡在相同页面（action 未生效）
      if (lastPage && lastPage === currentPage) {
        console.log(`当前页面：${currentPage.name} 和上一页相同，上一次 action 未生效`)
        return false
      }
      if (currentPage === targetPage) {
        console.log(`[路由] 路径： ${pageLog.join(" -> ")}`)
        return true
      }
      if (currentPage === unknownPage) {
        if (unknownRetryCount >= this.MAX_SAME_UNKNOWN_RETRY) {
          console.warn(`[路由] 未知页面重试 ${this.MAX_SAME_UNKNOWN_RETRY} 次失败`)
          return false
        }
        console.log("[路由] 尝试从未知页面返回")
        const backSuccess = currentPage.back()
        if (backSuccess) {
          unknownRetryCount = 0
          lastPage = null
        } else {
          unknownRetryCount++
        }
        sleep(sleepTime)
        continue
      }
      // 路径无效或不属于当前页，重新规划
      if (path.length === 0 || path[0].currentPage !== currentPage) {
        path = this.findPath(currentPage, targetPage, maxSteps - attempt)
        if (path.length === 0) {
          console.error(`[路由] 无路径: ${currentPage.name} → ${targetPage.name}，尝试返回`)
          if (!currentPage.back()) {
            return false
          }
          sleep(sleepTime)
          continue
        }
      }
      // 执行下一步
      const step = path.shift()!
      if (!step.route.action.call(currentPage)) {
        console.error(`[路由] 步骤 "${currentPage.name} -> ${step.nextPage.name}" 执行失败`)
        return false
      }
      lastPage = currentPage
      sleep(sleepTime)
    }
    console.error(`[路由] 尝试 ${maxSteps} 次，仍未到达目标页面： "${targetPage.name}"`)
    return false
  }
}


export const img_活动_免费 = images.read("./images/活动_免费.png")
export const img_数量_最大 = images.read("./images/数量_最大.png")
export const img_扫荡 = images.read("./images/扫荡.png")
export const img_一键领取 = images.read("./images/一键领取.png")

const img_邀请 = images.read("./images/邀请.png")
export function 邀请_point() {
  return images.findImageInRegion(screen.capture(), img_邀请,
    screen.width * 0.6, screen.height * 0.65, screen.width * 0.4, screen.height * 0.2)
}
const img_离开 = images.read("./images/离开.png")
export function 离开_point() {
  return images.findImageInRegion(screen.capture(), img_离开,
    screen.width * 0.7, screen.height * 0.65, screen.width * 0.3, screen.height * 0.2)
}
const colors_副本邀请_多点: colorPaths = [[126, 39, '#501d22'], [54, 37, '#4d1e24'], [107, 0, '#4c1d24'], [132, 39, '#501d22'], [35, 36, '#4e1d26'], [134, 35, '#4c1d24'], [54, 9, '#ffef9f'], [28, 38, '#4f1c25'], [91, 39, '#501d22'], [84, 38, '#4e1d23'], [136, 14, '#4c1c23'], [122, 37, '#4c1e24'], [67, 0, '#4c1e24'], [96, 37, '#4c1e24'], [40, 35, '#49171a'], [105, 21, '#fff6c8'], [98, 39, '#501d22'], [134, 4, '#4c1c23'], [79, 18, '#fff4be'], [114, 20, '#fff5c5'], [3, 12, '#fff1a9'], [40, 39, '#4f191d'], [37, 33, '#4d1a1d'], [97, 39, '#501d22'], [134, 8, '#4c1c23'], [113, 28, '#fffae1'], [80, 37, '#4c1e24'], [117, 37, '#4c1e25'], [35, 39, '#531d21']]
const colors_副本邀请 = '#531c21'
export function 副本邀请_point() {
  return images.findMultiColors(screen.capture(), colors_副本邀请, colors_副本邀请_多点, {
    region: [screen.width * 0.6, screen.height * 0.6, screen.width * 0.4, screen.height * 0.3],
    threshold: 26,
  })
}

const img_关闭_边框 = images.read("./images/关闭_边框.png")
const 关闭_color = img_关闭_边框.pixel(1, 1)
const colors_关闭_无框_多点: colorPaths = [[4, 13, "#fde6bc"], [6, 21, "#fce4bb"], [13, 42, "#fadda4"], [16, 48, "#fdd59d"], [-1, 24, "#fbe3ba"], [14, 22, "#fce4bb"], [21, 18, "#ffebc4"], [29, 15, "#fff8d8"], [0, 2, "#fee6bc"], [4, 7, "#fde5bb"], [2, 19, "#fde9c4"], [10, 24, "#fce4bb"], [15, 47, "#f3cb93"], [-15, 29, "#fee9c4"], [12, 23, "#fce4bb"]]
const colors_关闭_无框_多点_exclude: colorPaths = [[-8, 14, "#1b1209"], [0, 43, "#1b110a"], [26, 35, "#191009"], [14, 11, "#1b1108"]]
const colors_关闭_无框 = "#fff8d3"
const colors_关闭_无框2_多点: colorPaths = [[4, 5, "#ebdab8"], [10, 11, "#ebdab9"], [17, 17, "#ebdab8"], [30, 26, "#eed4a9"], [32, 29, "#f1d5a4"], [-1, 31, "#ead9b9"], [2, 26, "#ebdab8"], [9, 21, "#ebdab8"], [17, 13, "#ebdab8"], [31, -4, "#f8ead1"], [25, 3, "#eddcbc"]]
const colors_关闭_无框2_多点_exclude: colorPaths = [[12, -6, "#0d0a07"], [36, 12, "#201b11"], [17, 35, "#13110c"], [15, 40, "#110c07"], [38, 17, "#090704"]]
const colors_关闭_无框2 = "#ebdab8"
export function 关闭_point() {
  let img = screen.capture()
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
      screen.width * 0.33, screen.height * 0.6, screen.width * 0.45, screen.height * 0.2)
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

export function pageChange(beforeImg: Image) {
  const afterImg = screen.capture(0, false)
  const isScreenChanged = images.findImage(beforeImg, afterImg, { threshold: 0.8 })
  beforeImg.recycle()
  return !isScreenChanged
}
// 兜底页面
class UnknownPage extends BasePage {
  name: string = "未知页面"
  is(img: Image): boolean { return true }
  back(): boolean {
    let point = 关闭_point()
    if(point) {
      return this.click(point)
    }
    const beforeImg = screen.forceCapture()
    this.clickPoint(100, screen.height - 100) && this.clickPoint(screen.width / 2, screen.height - 10)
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
  is(img: Image): boolean {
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
