import { screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_二载长欢 extends BasePage {
  static img_派对幸运星 = images.read("./images/二载长欢_派对幸运星.png")
  static img_时光刻痕 = images.read("./images/二载长欢_时光刻痕.png")
  name: string = "Page_二载长欢"
  private 派对幸运星_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_二载长欢.img_派对幸运星, screen.width * 0.6,
      screen.height * 0.1, screen.width * 0.4, screen.height * 0.4)
    if (point) {
      this.派对幸运星_point || (this.派对幸运星_point = point)
      return true
    }
    return false
  }

  click_派对幸运星() {
    return this.click(this.派对幸运星_point)
  }

  click_时光刻痕() {
    let point = images.findImageInRegion(screen.capture(), Page_二载长欢.img_时光刻痕,
      screen.width * 0.4, screen.height * 0.5, screen.width * 0.4, screen.height * 0.3)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_派对幸运星, action: this.click_派对幸运星 },
      { nextPage: page_时光刻痕, action: this.click_时光刻痕 },
    ]
  }
}
export const page_二载长欢 = new Page_二载长欢()
class Page_派对幸运星 extends BasePage {
  static img_派对幸运星_免费 = images.read("./images/二载长欢_派对幸运星_免费.png")
  static img_派对幸运星_抽5次 = images.read("./images/二载长欢_派对幸运星_抽5次.png")
  name: string = "Page_派对幸运星"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_派对幸运星.img_派对幸运星_抽5次,
      screen.width * 0.5, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2)
    if (point) {
      return true
    }
    return false
  }

  click_免费() {
    let point = images.findImageInRegion(screen.capture(), Page_派对幸运星.img_派对幸运星_免费,
      screen.width * 0.1, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }
}
export const page_派对幸运星 = new Page_派对幸运星()
class Page_时光刻痕 extends BasePage {
  static img_时光刻痕_main = images.read("./images/二载长欢_时光刻痕_main.png")
  static img_时光刻痕_可领取 = images.read("./images/二载长欢_时光刻痕_可领取.png")
  name: string = "Page_团圆留念"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_时光刻痕.img_时光刻痕_main,
      screen.width * 0.6, screen.height * 0.6, screen.width * 0.4, screen.height * 0.4)
    return !!point
  }

  click_可领取() {
    let point = images.findImageInRegion(screen.capture(), Page_时光刻痕.img_时光刻痕_可领取,
      screen.width * 0.1, screen.height * 0.3, screen.width * 0.8, screen.height * 0.5)
    return this.click(point)
  }
}
export const page_时光刻痕 = new Page_时光刻痕()