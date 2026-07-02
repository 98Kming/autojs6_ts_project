import { BasePage } from "../pages/public";
import { ocr_region, ocr_zh, ocrPointFind, paddle_ocr, paddle_ocr_region, screen } from "../util";
import { skillStrategy } from "./技能策略";

class Page_选择技能 extends BasePage {
  static img_战斗中_选择技能 = images.read("./images/战斗中_选择技能.png")
  static img_能源之变_选择技能 = images.read("./images/战斗中.选择技能2_425_319_654_366.png")
  name: string = "Page_选择技能"
  private 选择技能_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point
    const date = new Date('2026-05-23T00:00:00Z');
    if (Date.now() <= date.getTime()) {
      point = images.findImageInRegion(img, Page_选择技能.img_能源之变_选择技能,
        screen.width * 0.3, screen.height * 0.1, screen.width * 0.4, screen.height * 0.4)
      if (point) {
        point.y += Page_选择技能.img_能源之变_选择技能.height
        this.选择技能_point = point
        return true
      }
    }
    point = images.findImageInRegion(img, Page_选择技能.img_战斗中_选择技能,
      screen.width * 0.3, screen.height * 0.2, screen.width * 0.4, screen.height * 0.4)
    if (point) {
      point.y += Page_选择技能.img_战斗中_选择技能.height
      this.选择技能_point = point
    }

    return !!point
  }
  back(identifySkill: boolean = true): boolean {
    if (!this.selectSkill(identifySkill)) {
      // 选择技能失败，可能由于技能页动画在加载中识别技能错误，重试一次
      sleep(800)
      let flag = this.selectSkill(identifySkill)
      if (!flag) {
        click(screen.width * 0.5, screen.height - 10)
      }
      return flag
    }
    return true
  }
  retrySelect = 0
  selectSkill(identifySkill: boolean = true): boolean {
    let img = screen.forceCapture()
    let sure_point = images.findMultiColors(img, "#ffbe40", [[276, 0, "#ff9a0c"]],
      {
        region: [screen.width * 0.2, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2],
        threshold: 26
      })
    let skillPoints = this.entryPoints(img, sure_point ? 4 : 3, identifySkill)
    if (skillPoints.length == 0) {
      return false
    }
    // if(skillPoints[0].weight == 0) {
    //   if(this.retrySelect < 2) {
    //     this.retrySelect++
    //     return false
    //   }else {
    //     this.retrySelect = 0
    //   }
    // }
    //log(skillPoints)
    let count = sure_point ? 2 : 1
    let str = ""
    for (let i = 0; i < skillPoints.length; i++) {
      let point = skillPoints[i]
      if (i < count) {
        this.clickPoint(point.x, point.y)
        if (sure_point) {
          this.clickPoint(sure_point.x + 200, sure_point.y + 10)
        }
      }
      str += `[${point.name} ${point.weight} ${point.match}]\n`
    }
    log(str)
    return true
  }

  // 封装计算像素点亮度的函数
  getPixelBrightness(color: string) {
    // 2. 提取 R, G, B 分量
    var r = colors.red(color);
    var g = colors.green(color);
    var b = colors.blue(color);
    // 3. 使用人眼感知亮度公式计算 (结果范围 0~255)
    // 如果你需要 0~1 的小数，可以将结果除以 255
    var brightness = r * 0.299 + g * 0.587 + b * 0.114;
    return Math.round(brightness); // 四舍五入取整
  }

  entryPoints(img: ImageWrapper, count: number, identifySkill: boolean): SkillPoint[] {
    let y = this.选择技能_point.y + 50
    let x = count == 3 ? screen.width / 2 : screen.width - 200
    for (let i = 0; i <= 5;) {
      //if (!colors.isSimilar("#060A0D", images.pixel(img, x, y), 100)) {
      let num = this.getPixelBrightness(colors.toString(images.pixel(img, x, y)))
      //log(num,x,y)
      if (num > 70) {
        i++
      } else {
        i = 0
      }
      y += 2
      if (y > screen.height * 0.7) {
        return []
      }
    }
    let width = screen.width / count
    let height = screen.height * 0.3
    let skillPoints: SkillPoint[] = []
    for (let i = 0; i < count; i++) {
      skillPoints.push({ x: i * width + width / 2, y: y + height / 2 })
    }
    if (identifySkill) {
      let temp = images.clip(img, 0, y - 10, screen.width, height)
      //images.save(temp, "/sdcard/ocr.png")
      let ocrResult = ocr_zh(temp)
      temp.recycle()
      for (let i = 0; i < count; i++) {
        let result = ocr_region(ocrResult, i * width, 0, width, height)
        if (result) {
          let it = skillPoints[i]
          it.name = result
          let strategy = skillStrategy.weight(it.name)
          it.weight = strategy.weight
          it.match = strategy.match.source
          //log(it.name, it.weight, it.match)
        } else {
          //skillPoints[i].weight = 0
        }
      }
      return skillPoints.sort((a, b) => b.weight! - a.weight!)
    }
    return skillPoints
  }
  routes() { }
}

export const page_选择技能 = new Page_选择技能()

class Page_精英掉落 extends BasePage {
  static colors_游戏中_精英掉落_多点: colorPaths = [[-103, 41, "#bf6c13"], [-79, 35, "#ffffff"], [-64, 45, "#bf6b17"], [-74, 29, "#ffffff"], [-14, 14, "#ffffff"], [-112, 3, "#ffffff"], [-4, 8, "#27190c"], [-67, 40, "#bf6e14"], [-27, 32, "#ffffff"], [-155, 15, "#ffffff"], [-95, 32, "#ffffff"], [0, 34, "#46290b"], [-129, 22, "#ffffff"], [-13, 45, "#563712"], [-143, 24, "#ffffff"], [-131, 20, "#ffffff"], [-122, 29, "#341f09"], [-103, 18, "#ffffff"], [-131, 29, "#ffffff"], [-144, 44, "#5c3510"], [-102, 43, "#bf6b16"], [-29, 5, "#ffffff"], [-160, 43, "#442507"], [-16, 3, "#ffffff"], [-95, 46, "#9c5c14"], [-67, 12, "#ffffff"], [-2, 43, "#3c250b"], [-61, 42, "#bf6b17"], [-22, 11, "#ffffff"]]
  static colors_游戏中_精英掉落 = "#4d2f11"
  name: string = "Page_精英掉落"
  private 精英掉落_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_精英掉落.colors_游戏中_精英掉落, Page_精英掉落.colors_游戏中_精英掉落_多点,
      { region: [img.getWidth() * 0.3, img.getHeight() * 0.5, img.getWidth() * 0.3, img.getHeight() * 0.3], threshold: 26 })
    if (point) {
      this.精英掉落_point || (this.精英掉落_point = point)
      return true
    }
    return false
  }
  back(): boolean {
    this.click(this.精英掉落_point)
    sleep(2000)
    return this.click(this.精英掉落_point)
  }
  routes() { }
}
export const page_精英掉落 = new Page_精英掉落()

class Page_暂停 extends BasePage {
  static colors_游戏中_继续战斗_多点: colorPaths = [[78, 46, "#ffbe30"], [96, 18, "#fdb327"], [144, 47, "#ffae1f"], [76, 34, "#6d3804"], [0, 51, "#ffc53c"], [49, 38, "#753b02"], [78, 26, "#5c3006"], [92, 51, "#ffb028"], [140, 14, "#ffb01f"], [31, 33, "#6b3604"], [30, 15, "#452609"], [158, 46, "#ffb51e"], [176, 48, "#ffae18"], [46, 47, "#ffbf37"], [102, 40, "#7a3d02"], [100, 50, "#ffb024"], [65, 25, "#5a2f06"], [3, 10, "#3a220a"], [86, 16, "#472708"], [64, 1, "#ffba30"], [160, 39, "#fea619"], [182, 18, "#f7a510"], [100, 33, "#6b3704"], [49, 17, "#492808"], [0, 1, "#ffc239"], [141, 17, "#ffb520"], [108, 48, "#fead21"], [155, 38, "#fdab16"], [148, 49, "#fdab1f"]]
  static colors_游戏中_继续战斗 = "#ffc33a"
  static colors_游戏中_退出_多点: colorPaths = [[62, 35, "#ffb628"], [48, 39, "#ffbd2f"], [11, 10, "#39210b"], [0, 43, "#ffc13a"], [86, 14, "#412509"], [54, 36, "#713903"], [84, 20, "#4e2a08"], [72, 25, "#592f06"], [88, 1, "#ffb723"], [33, 29, "#623305"], [64, 4, "#ffad25"], [47, 23, "#fdb327"], [20, 36, "#713903"], [88, 15, "#432609"], [70, 5, "#2e1d0c"], [82, 30, "#ffaf23"], [88, 10, "#39210a"], [6, 18, "#4a2908"], [2, 11, "#ffbb33"], [96, 22, "#ffb723"], [79, 28, "#ffb024"], [82, 37, "#ffba26"], [39, 17, "#482809"], [56, 17, "#482808"], [97, 34, "#ffb723"], [63, 50, "#ffae24"], [66, 26, "#ffba2a"], [95, 45, "#fdb31f"], [89, 30, "#643405"]]
  static colors_游戏中_退出 = "#ffc138"
  static img_继续战斗 = images.read("./images/战斗中.继续战斗.png")
  static img_退出 = images.read("./images/战斗中.退出.png")
  name: string = "Page_暂停"
  private 继续战斗_point!: OpenCV.Point
  private 退出_point!: OpenCV.Point | null
  is(img: ImageWrapper): boolean {
    // let point = images.findImageInRegion(img, Page_暂停.img_继续战斗,
    //   screen.width * 0.5, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2)
    // if (point) {
    //   this.继续战斗_point || (this.继续战斗_point = point)
    //   this.退出_point || (this.退出_point = images.findImageInRegion(img, Page_暂停.img_退出,
    //     screen.width * 0.1, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2)
    //   )
    //   return true
    // }
    // return false
    let point = images.findMultiColors(img, Page_暂停.colors_游戏中_继续战斗, Page_暂停.colors_游戏中_继续战斗_多点, {
      region: [img.getWidth() * 0.5, img.getHeight() * 0.7, img.getWidth() * 0.3, img.getHeight() * 0.2],
      threshold: 26
    })
    if (point) {
      this.继续战斗_point || (this.继续战斗_point = point)
      this.退出_point || (this.退出_point = images.findMultiColors(img, Page_暂停.colors_游戏中_退出, Page_暂停.colors_游戏中_退出_多点, {
        region: [img.getWidth() * 0.2, img.getHeight() * 0.7, img.getWidth() * 0.5, img.getHeight() * 0.2],
        threshold: 26
      })
      )
      return true
    }
    return false
  }

  back() {
    return this.click(this.继续战斗_point)
  };
  退出() {
    return this.click(this.退出_point)
  }
  routes() { }
}

export const page_暂停 = new Page_暂停()

class Page_返回 extends BasePage {
  static colors_游戏中_返回_多点: colorPaths = [[21, 11, "#3d230a"], [20, 18, "#4c2a08"], [96, 36, "#ffb723"], [53, 7, "#34200b"], [49, 27, "#fdbb2f"], [87, 31, "#683504"], [55, 40, "#7c3e02"], [60, 5, "#301e0c"], [70, 47, "#ffb82a"], [1, 5, "#ffc034"], [9, 7, "#35200b"], [16, 40, "#7c3e02"], [11, 35, "#713903"], [48, 45, "#ffbb2e"], [79, 46, "#ffb926"], [25, 47, "#ffba2f"], [30, 42, "#804001"], [88, 42, "#804001"], [61, 48, "#ffad25"], [96, 47, "#ffae22"], [88, 7, "#34200b"], [98, 46, "#ffae1e"], [77, 26, "#5d3106"], [96, 8, "#ffa91c"], [42, 16, "#482808"], [60, 42, "#804001"], [91, 35, "#713903"], [96, 41, "#fdb31f"], [2, 48, "#ffbf36"]]
  static colors_游戏中_返回 = "#ffc235"
  static img_战斗中_继续组队 = images.read("./images/战斗中_继续组队.png")
  private point!: OpenCV.Point | null
  name: string = "Page_返回"
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_返回.colors_游戏中_返回, Page_返回.colors_游戏中_返回_多点,
      {
        region: [img.getWidth() * 0.1, img.getHeight() * 0.8, img.getWidth() * 0.8, img.getHeight() * 0.2],
        threshold: 26
      })
    if (point) {
      this.point = point
      return true
    }
    point = images.findImageInRegion(img, Page_返回.img_战斗中_继续组队,
      screen.width * 0.55, screen.height * 0.8, screen.width * 0.3, screen.height * 0.15)
    if (point) {
      this.point = point
      return true
    }
    return false
  }
  back() {
    return this.click(this.point)
  }
  routes() { }
}

export const page_返回 = new Page_返回()

class Page_战斗中 extends BasePage {
  //static colors_游戏中_暂停_多点: colorPaths = [[0, 25, "#ffffff"], [5, 0, "#ffffff"], [5, 25, "#ffffff"], [25, 0, "#ffffff"], [25, 10, "#ffffff"], [25, 25, "#ffffff"]]
  //static colors_游戏中_暂停 = '#ffffff'
  //static colors_游戏中_暂停_left = "#342F2F"
  static img_暂停 = images.read("./images/战斗中.暂停2.png")
  static colors_游戏中_暂停 = '#ffffff'
  name: string = "Page_战斗中"
  暂停_point!: OpenCV.Point | null
  is(img: ImageWrapper): boolean {
    this.暂停_point = images.findImageInRegion(img, Page_战斗中.img_暂停,
      60, 0, 60, screen.height * 0.2, 0.8)
      log(this.暂停_point, 22)
    if (this.暂停_point) {
      if(!images.findColorInRegion(img, "#101310", this.暂停_point.x-5, this.暂停_point.y, 5, 10, 50)){
        return false
      }
      this.暂停_point.x += 5
      this.暂停_point.y += 5
    }
    return !!this.暂停_point
    // let x = 0;
    // let y = 0;
    // let w = img.getWidth() * 0.15 - x;
    // let h = img.getHeight() * 0.2 - y;
    // if (this.暂停_point) {
    //   x = this.暂停_point.x-5
    //   y = this.暂停_point.y-5
    //   w = this.暂停_point.x + 25
    //   h = this.暂停_point.y + 25
    // }

    // let point = images.findMultiColors(img, Page_战斗中.colors_游戏中_暂停, Page_战斗中.colors_游戏中_暂停_多点,
    //   {
    //     region: [x, y, w, h],
    //     threshold: 0
    //   })

    // if (point && images.findColorInRegion(img, Page_战斗中.colors_游戏中_暂停_left, point.x - 5, point.y, 5, 1, 50)) {
    //   if (!this.暂停_point) {
    //     point.x +=5
    //     point.y +=5
    //     this.暂停_point = point
    //   }
    //   return true
    // }
    // return false
  }


  hasUplayer(img: ImageWrapper) {
    return this.暂停_point && !colors.isSimilar(img.pixel(this.暂停_point.x, this.暂停_point.y), Page_战斗中.colors_游戏中_暂停, 10)
  }

  back(): boolean {
    return this.click(this.暂停_point)
  }
}
export const page_战斗中 = new Page_战斗中()
