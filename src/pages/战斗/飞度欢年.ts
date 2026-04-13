import { screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_飞度欢年 extends BasePage {
  static img_燃梦对撞 = images.read("./images/飞度欢年_燃梦对撞.png")
  static img_团圆留念 = images.read("./images/飞度欢年_团圆留念.png")
  name: string = "Page_飞度欢年"
  private 燃梦对撞_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_飞度欢年.img_燃梦对撞, screen.width * 0.6,
      screen.height * 0.1, screen.width * 0.4, screen.height * 0.4)
    if (point) {
      this.燃梦对撞_point || (this.燃梦对撞_point = point)
      return true
    }
    return false
  }

  click_燃梦对撞() {
    return this.click(this.燃梦对撞_point)
  }

  click_团圆留念() {
    let point = images.findImageInRegion(screen.capture(), Page_飞度欢年.img_团圆留念,
      screen.width * 0.1, screen.height * 0.5, screen.width * 0.3, screen.height * 0.2)
    //let point = images.findImage(screen.capture(),Page_飞度欢年.img_燃梦对撞)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_燃梦对撞, action: this.click_燃梦对撞 },
      { nextPage: page_团圆留念, action: this.click_团圆留念 },
    ]
  }
}
export const page_飞度欢年 = new Page_飞度欢年()
class Page_燃梦对撞 extends BasePage {
  static img_燃梦对撞_免费 = images.read("./images/飞度欢年_燃梦对撞_免费.png")
  static img_燃梦对撞_抽5次 = images.read("./images/飞度欢年_燃梦对撞_抽5次.png")
  name: string = "Page_燃梦对撞"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_燃梦对撞.img_燃梦对撞_抽5次,
      screen.width * 0.5, screen.height * 0.7, screen.width * 0.2, screen.height * 0.2)
    if (point) {
      return true
    }
    return false
  }

  click_免费() {
    let point = images.findImageInRegion(screen.capture(), Page_燃梦对撞.img_燃梦对撞_免费,
      screen.width * 0.1, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }
}
export const page_燃梦对撞 = new Page_燃梦对撞()
class Page_团圆留念 extends BasePage {
  static img_团圆留念_第 = images.read("./images/飞度欢年_团圆留念_第.png")
  static img_团圆留念_签到 = images.read("./images/飞度欢年_团圆留念_签到.png")
  name: string = "Page_团圆留念"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_团圆留念.img_团圆留念_第,
      0, screen.height * 0.6, screen.width * 0.2, screen.height * 0.3)
    return !!point
  }

  click_签到() {
    let point = images.findImageInRegion(screen.capture(), Page_团圆留念.img_团圆留念_签到,
      screen.width * 0.7, screen.height * 0.6, screen.width * 0.2, screen.height * 0.3)
    return this.click(point)
  }
}
export const page_团圆留念 = new Page_团圆留念()