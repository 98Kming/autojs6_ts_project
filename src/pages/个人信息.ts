import { screen } from "../util";
import { BasePage, Route } from "./public";
import { page_服务器选择 } from "./服务器选择";

class Page_个人信息 extends BasePage {
  static img_选服 = images.read("./images/个人信息_选服.png")
  name: string = "Page_个人信息"
  private 选服_point?: OpenCV.Point
  is(img: Image): boolean {
    let point = images.findImageInRegion(img, Page_个人信息.img_选服,
      screen.width * 0.3, screen.height * 0.7, screen.width * 0.5, screen.height * 0.3)
    if (point) {
      this.选服_point || (this.选服_point = point)
      return true
    }
    return false
  }
  选服(): boolean {
    return this.click(this.选服_point)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_服务器选择, action: () => this.选服() },
    ]
  }
}
export const page_个人信息 = new Page_个人信息()