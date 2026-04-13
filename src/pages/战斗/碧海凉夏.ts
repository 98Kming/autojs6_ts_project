import { screen } from "../../util"
import { BasePage, img_活动_免费 } from "../public"

class Page_碧海凉夏 extends BasePage {
  static img_碧海凉夏 = images.read("./images/战斗_碧海凉夏.png")
  name: string = 'Page_碧海凉夏'
  is = (img: ImageWrapper) => {
    return !!images.findImageInRegion(img, Page_碧海凉夏.img_碧海凉夏,
      screen.width * 0.7, screen.height * 0.1, screen.width * 0.3, screen.height * 0.3)
  }
  click_免费() {
    let point = images.findImageInRegion(screen.capture(), img_活动_免费,
      screen.width * 0.1, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }
}

export const page_碧海凉夏 = new Page_碧海凉夏()