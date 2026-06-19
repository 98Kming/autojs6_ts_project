import { screen } from "../../util"
import { BasePage, img_活动_免费 } from "../public"

class Page_火种源降临 extends BasePage {
  static img_火种源降临_main = images.read("./images/战斗.火种源降临.main_955_1833_1071_1914.png")
  static img_火种源降临_可领取 = images.read("./images/战斗.火种源降临.可领取_275_428_386_470.png")
  name: string = "Page_团圆留念"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_火种源降临.img_火种源降临_main,
      screen.width * 0.8, screen.height * 0.8, screen.width * 0.2, screen.height * 0.2, 0.6)
    return !!point
  }

  click_可领取() {
    let point = images.findImageInRegion(screen.capture(), Page_火种源降临.img_火种源降临_可领取,
      screen.width * 0, screen.height * 0.2, screen.width * 0.9, screen.height * 0.7, 0.6)
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}

export const page_火种源降临 = new Page_火种源降临()