
import { screen } from "../../util";
import { BasePage, Route } from "../public";
import { page_个人信息 } from "../个人信息";
import { page_军团 } from "../军团/军团";
import { page_基地 } from "../基地/基地";
import { page_服务器选择 } from "../服务器选择";
import { page_战斗_下拉菜单 } from "./下拉菜单";
import { page_先锋宝藏 } from "./先锋宝藏";
import { page_碧海凉夏 } from "./碧海凉夏";
import { page_飞度欢年 } from "./飞度欢年";

class Page_战斗 extends BasePage {
  name: string = "Page_战斗"
  static img_战斗_white = images.read("./images/战斗_white.png")
  static img_战斗 = images.read("./images/战斗.png")
  static img_碧海凉夏_入口 = images.read("./images/战斗_碧海凉夏_入口.png")
  static img_先锋宝藏_入口 = images.read("./images/战斗_先锋宝藏_入口.png")
  static img_飞度欢年_入口 = images.read("./images/飞度欢年_入口.png")
  static img_下拉菜单_入口 = images.read("./images/战斗_下拉菜单_入口.png")
  readonly color = Page_战斗.img_战斗_white.pixel(0, 0)
  is(img: Image): boolean {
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
  click_飞度欢年(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_飞度欢年_入口,
      screen.width * 0, screen.height * 0.1, screen.width * 0.25, screen.height * 0.2, 0.8)
    return this.click(point)
  }
  click_下拉菜单 = (): boolean => {
    let point = images.findImageInRegion(screen.capture(), Page_战斗.img_下拉菜单_入口,
      screen.width * 0.8, screen.height * 0.1, screen.width * 0.2, screen.height * 0.3)
    return point != null && this.clickPoint(point.x + 10, point.y + 30)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_基地, action: () => page_基地.click_基地() },
      { nextPage: page_军团, action: () => page_军团.click_军团() },
      { nextPage: page_碧海凉夏, action: this.click_碧海凉夏 },
      { nextPage: page_先锋宝藏, action: this.click_先锋宝藏 },
      { nextPage: page_飞度欢年, action: this.click_飞度欢年 },
      { nextPage: page_个人信息, action: this.click_头像 },
      { nextPage: page_战斗_下拉菜单, action: this.click_下拉菜单 },
    ]
  }
}
export const page_战斗 = new Page_战斗()