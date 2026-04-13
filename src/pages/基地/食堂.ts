import { screen } from "../../util";
import { BasePage, img_一键领取 } from "../public";

class Page_食堂 extends BasePage {
  static img_食堂 = images.read("./images/基地_食堂_main.png")
  name: string = "Page_食堂"
  readonly color = Page_食堂.img_食堂.pixel(0, 0)
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_食堂.img_食堂,
      0, screen.height * 0.6, screen.width * 0.5, screen.height * 0.2)
    return !!point && colors.isSimilar(this.color, img.pixel(point.x, point.y))
  }

  领取体力(): boolean {
    let point = images.findImageInRegion(screen.capture(), img_一键领取,
      screen.width * 0.3, screen.height * 0.8, screen.width * 0.4, screen.height * 0.2)
    return this.click(point)
  }
}
export const page_食堂 = new Page_食堂()