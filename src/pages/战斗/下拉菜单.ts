import { screen } from "../../util";
import { BasePage, Route } from "../public";
import { page_战斗 } from "./战斗";
import { page_邮件 } from "./邮件";

class Page_战斗_下拉菜单 extends BasePage {
  static img_邮件 = images.read("./images/战斗_下拉菜单_邮件.png")
  static img_未领邮件 = images.read("./images/战斗_下拉菜单_未领邮件.png")
  name: string = "Page_战斗_下拉菜单"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_战斗_下拉菜单.img_邮件,
      screen.width * 0.7, screen.height * 0.15, screen.width * 0.2, screen.height * 0.2)
    return !!point
  }

  back(): boolean {
    return this.clickPoint(screen.width * 0.5, screen.height * 0.5)
  }

  click_邮件(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_战斗_下拉菜单.img_未领邮件,
      screen.width * 0.7, screen.height * 0.15, screen.width * 0.3, screen.height * 0.2, 0.99)
    return !!point && this.clickPoint(point.x + 120, point.y + 20)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_邮件, action: this.click_邮件 },
    ]
  }
}
export const page_战斗_下拉菜单 = new Page_战斗_下拉菜单()