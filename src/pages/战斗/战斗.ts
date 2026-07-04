
import { page_战斗中 } from "../../model/战斗中";
import { screen } from "../../util";
import { BasePage, page_组队邀请_接受邀请列表, page_组队邀请_推荐, Route, 副本邀请_point, 添加队友_point } from "../public";
import { page_个人信息 } from "../个人信息";
import { page_军团 } from "../军团/军团";
import { page_基地 } from "../基地/基地";
import { page_服务器选择 } from "../服务器选择";
import { page_战斗_下拉菜单 } from "./下拉菜单";
import { page_先锋宝藏 } from "./先锋宝藏";
import { page_碧海凉夏 } from "./碧海凉夏";
import { page_速度角力 } from "./速度角力";
import { page_火种源降临 } from "./火种源降临";
import { page_异星盟友 } from "./异星盟友";
import { page_端午 } from "./闲趣五一";
import { page_援手 } from "./援手";
class Page_战斗 extends BasePage {
  name: string = "Page_战斗"
  static img_战斗_white = images.read("./images/战斗_white.png")
  static img_战斗 = images.read("./images/战斗.png")
  static img_开始游戏 = images.read("./images/战斗_开始游戏.png")
  static img_碧海凉夏_入口 = images.read("./images/战斗_碧海凉夏_入口.png")
  static img_先锋宝藏_入口 = images.read("./images/战斗_先锋宝藏_入口.png")
  static img_异星盟友_入口 = images.read("./images/战斗.异星盟友_103_320_240_378.png")
  static img_援手_入口 = images.read("./images/援手_149_427_232_474.png")
  static img_下拉菜单_入口 = images.read("./images/战斗_下拉菜单_入口.png")
  readonly color = Page_战斗.img_战斗_white.pixel(0, 0)
  private 开始游戏_point: OpenCV.Point | null = null
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_战斗.img_战斗_white,
      screen.width * 0.3, screen.height * 0.9, screen.width * 0.3, screen.height * 0.1)
    return !!point && colors.isSimilar(img.pixel(point.x, point.y), this.color, 26)
  }
  back(): boolean {
    throw new Error("战斗页不可返回");
  }

  click_头像(): boolean {
    return this.clickPoint(100, 150)
  }
  click_战斗(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_战斗,
      screen.width * 0.3, screen.height * 0.9, screen.width * 0.3, screen.height * 0.1)
    return this.click(point)
  }
  click_碧海凉夏(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_碧海凉夏_入口,
      screen.width * 0, screen.height * 0.1, screen.width * 0.15, screen.height * 0.6, 0.8)
    return this.click(point)
  }
  click_先锋宝藏(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_先锋宝藏_入口,
      screen.width * 0, screen.height * 0.1, screen.width * 0.15, screen.height * 0.6, 0.8)
    return this.click(point)
  }
  click_异星盟友(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_异星盟友_入口,
      screen.width * 0, screen.height * 0.1, screen.width * 0.3, screen.height * 0.3, 0.5)
    point && (point.x += 10)
    return this.click(point)
  }
  click_援手(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_援手_入口,
      screen.width * 0, screen.height * 0.1, screen.width * 0.3, screen.height * 0.5, 0.5)
    return this.click(point)
  }
  click_下拉菜单(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_下拉菜单_入口,
      screen.width * 0.8, screen.height * 0.1, screen.width * 0.2, screen.height * 0.3)
    return point != null && this.clickPoint(point.x + 10, point.y + 30)
  }
  static 开始游戏2 = images.read("./images/战斗.能源之变.开始游戏_421_1516_657_1615.png")
  click_开始游戏(): boolean {
    const date = new Date('2026-05-23T00:00:00Z');
    if (Date.now() <= date.getTime()) {
      return this.click(images.findImageInRegion(screen.capture(), Page_战斗.开始游戏2,
        screen.width * 0.3, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2))
    } else {
      return this.click(images.findImageInRegion(screen.capture(), Page_战斗.img_开始游戏,
        screen.width * 0.3, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2))
    }
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_基地, action: () => page_基地.click_基地() },
      { nextPage: page_军团, action: () => page_军团.click_军团() },
      { nextPage: page_碧海凉夏, action: this.click_碧海凉夏 },
      { nextPage: page_先锋宝藏, action: this.click_先锋宝藏 },
      // { nextPage: page_异星盟友, action: this.click_异星盟友 },
      { nextPage: page_援手, action: this.click_援手 },
      { nextPage: page_个人信息, action: this.click_头像 },
      { nextPage: page_战斗_下拉菜单, action: this.click_下拉菜单 },
      { nextPage: page_组队邀请_接受邀请列表, action: () => this.click(副本邀请_point()) },
      { nextPage: page_战斗中, action: this.click_开始游戏 },
      { nextPage: page_组队邀请_推荐, action: () => this.click(添加队友_point()) },
    ]
  }
}
export const page_战斗 = new Page_战斗()