import { screen } from "../../util"
import { BasePage, img_活动_免费 } from "../public"

class Page_先锋宝藏 extends BasePage {
  static img_先锋宝藏 = images.read("./images/战斗_先锋宝藏.png")
  name: string = 'Page_先锋宝藏'
  is = (img: ImageWrapper) => {
    return !!images.findImageInRegion(img, Page_先锋宝藏.img_先锋宝藏,
      screen.width * 0.7, screen.height * 0.6, screen.width * 0.3, screen.height * 0.3)
  }

  click_免费(): boolean {
    let point = images.findImageInRegion(screen.capture(), img_活动_免费,
      screen.width * 0.1, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }
}
export const page_先锋宝藏 = new Page_先锋宝藏()