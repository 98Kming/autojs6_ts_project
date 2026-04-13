import { page_战斗中 } from "../../../model/战斗中";
import { screen } from "../../../util";
import { BasePage, page_组队邀请_接受邀请列表, page_组队邀请_推荐, Route, 副本邀请_point, 添加队友_point, 退队_point } from "../../public";

class Page_寰球救援 extends BasePage {
  static colors_寰球救援_入场券_多点: colorPaths = [[29, 19, '#71b0f5'], [10, 10, '#3e3e87'], [30, 12, '#89c3f7'], [13, 1, '#83baf7'], [12, 28, '#4e70d6'], [25, 23, '#5f9eed'], [11, 1, '#7fb8f7'], [13, 9, '#39418c'], [12, 2, '#80b8f7'], [41, 6, '#f7f3f7'], [16, 15, '#39387b'], [3, 2, '#72a9ee'], [11, 27, '#4e71d6'], [29, 14, '#83bdf7'], [10, 28, '#486dd4'], [5, 28, '#4767cb'], [34, 6, '#a5dbff'], [32, 24, '#6495ec'], [32, 25, '#6394ec'], [25, 24, '#5e9ced'], [32, 21, '#6ca6f0'], [33, 21, '#6da6f1'], [6, 2, '#73abef'], [25, 18, '#6fb0f7'], [33, 28, '#5588e1'], [25, 22, '#61a2f0'], [12, 26, '#4f72d6'], [26, 22, '#63a3f1'], [-4, 14, '#4a6dd5']]
  static colors_寰球救援_入场券 = '#6ea3eb'
  static img_寰球救援_开始游戏 = images.read("./images/寰球救援_开始游戏.png")
  static img_寰球救援_入场券_免费 = images.read("./images/寰球救援_入场券_免费.png")
  static img_寰球救援_入场券 = images.read("./images/寰球救援_入场券.png")
  name: string = "Page_寰球救援"
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_寰球救援.colors_寰球救援_入场券, Page_寰球救援.colors_寰球救援_入场券_多点, {
      region: [0, 0, screen.width * 0.25, screen.height * 0.1], threshold: 26,
    })
    return !!point
  }


  click_开始游戏(): boolean {
    let 开始游戏_point = images.findImageInRegion(screen.capture(), Page_寰球救援.img_寰球救援_开始游戏,
      screen.width * 0.2, screen.height * 0.7, screen.width * 0.3, screen.height * 0.3)
    return this.click(开始游戏_point)
  }

  领取入场券(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_寰球救援.img_寰球救援_入场券,
      screen.width * 0, screen.height * 0.25, screen.width * 0.2, screen.height * 0.25)
    if (!point) {
      sleep(2000)
      point = images.findImageInRegion(screen.capture(), Page_寰球救援.img_寰球救援_入场券,
        screen.width * 0, screen.height * 0.25, screen.width * 0.2, screen.height * 0.25)
    }
    if (point) {
      point = images.findImageInRegion(screen.forceCapture(), Page_寰球救援.img_寰球救援_入场券_免费,
        screen.width * 0, screen.height * 0.25, screen.width * 0.2, screen.height * 0.25)
      return this.click(point)
    }
    //log("寰球救援入场票已领取完")
    return false
  }

  添加队友(): boolean {
    return this.click(添加队友_point())
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_组队邀请_推荐, action: this.添加队友 },
      { nextPage: page_组队邀请_接受邀请列表, action: () => this.click(副本邀请_point()) },
      { nextPage: page_战斗中, action: this.click_开始游戏 },
    ]
  }
}
export const page_寰球救援 = new Page_寰球救援()
