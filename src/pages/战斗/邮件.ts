import { screen } from "../../util";
import { BasePage, img_一键领取 } from "../public";

class Page_邮件 extends BasePage {
  static img_指挥官邮箱 = images.read("./images/战斗_下拉菜单_邮件_指挥官邮箱.png")
  name: string = "Page_邮件";
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_邮件.img_指挥官邮箱,
      screen.width * 0.1, screen.height * 0.2, screen.width * 0.5, screen.height * 0.2, 0.7)
    return !!point
  }
  领取邮件(): boolean {
    let point = images.findImageInRegion(screen.capture(), img_一键领取,
      screen.width * 0.3, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2)
    return this.click(point)
  }
}
export const page_邮件 = new Page_邮件()