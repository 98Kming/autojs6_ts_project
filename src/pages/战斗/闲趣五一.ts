import { screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_端午 extends BasePage {
  static img_正阳吉时 = images.read("./images/端午.正阳吉时_555_616_636_696.png")
  static img_舟趣横生 = images.read("./images/端午.舟趣横生_426_1389_514_1461.png")
  name: string = "Page_端午"
  private 正阳吉时_point?: OpenCV.Point
  private 舟趣横生_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_端午.img_正阳吉时, screen.width * 0.4,
      screen.height * 0.3, screen.width * 0.3, screen.height * 0.2)
    if (point) {
      this.正阳吉时_point || (this.正阳吉时_point = point)
      return true
    }
    point = images.findImageInRegion(img, Page_端午.img_舟趣横生, screen.width * 0.3,
      screen.height * 0.7, screen.width * 0.2, screen.height * 0.2)
    if (point) {
      this.舟趣横生_point || (this.舟趣横生_point = point)
      return true
    }
    return false
  }

  click_正阳吉时() {
    return this.click(this.正阳吉时_point)
  }

  click_舟趣横生() {
    if (this.舟趣横生_point) {
      return this.click(this.舟趣横生_point)
    }
    let point = images.findImageInRegion(screen.capture(), Page_端午.img_舟趣横生, screen.width * 0.3,
      screen.height * 0.7, screen.width * 0.2, screen.height * 0.2)
    point && (this.舟趣横生_point || (this.舟趣横生_point = point))
    return this.click(this.舟趣横生_point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_正阳吉时, action: this.click_正阳吉时 },
      { nextPage: page_舟趣横生, action: this.click_舟趣横生 },
    ]
  }
}
export const page_端午 = new Page_端午()
class Page_正阳吉时 extends BasePage {
  static img_正阳吉时_签到 = images.read("./images/正阳吉时.点击签到_471_777_597_812.png")
  static img_正阳吉时_main = images.read("./images/正阳吉时_main_970_1259_1066_1367.png")
  name: string = "Page_正阳吉时"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_正阳吉时.img_正阳吉时_main,
      920, 1248, 160, 489, 0.7)
    if (point) {
      return true
    }
    return false
  }

  click_签到() {
    let point = images.findImageInRegion(screen.capture(), Page_正阳吉时.img_正阳吉时_签到)
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}
export const page_正阳吉时 = new Page_正阳吉时()
class Page_舟趣横生 extends BasePage {
  static img_舟趣横生_main = images.read("./images/舟趣横生_main_750_1796_872_1848.png")
  static img_舟趣横生_免费 = images.read("./images/舟趣横生.免费_179_1573_340_1627.png")
  name: string = "Page_舟趣横生"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_舟趣横生.img_舟趣横生_main,
      screen.width * 0.6, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2, 0.7)
    return !!point
  }

  click_免费() {
    let point = images.findImageInRegion(screen.capture(), Page_舟趣横生.img_舟趣横生_免费,
      screen.width * 0, screen.height * 0.6, screen.width * 0.5, screen.height * 0.3, 0.7)
    if (this.click(point)) {
      sleep(1500)
      return this.back()
    }
    return false
  }
}
export const page_舟趣横生 = new Page_舟趣横生()