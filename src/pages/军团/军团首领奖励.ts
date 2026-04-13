import { screen } from "../../util"
import { BasePage, 领取_point } from "../public"

class Page_军团首领奖励 extends BasePage {
  static img_军团奖励 = images.read("./images/军团_异域挑战_军团奖励.png")
  static img_个人奖励 = images.read("./images/军团_异域挑战_个人奖励.png")
  name: string = "Page_军团首领奖励"
  is = (img: ImageWrapper) => {
    return !!images.findImageInRegion(img, Page_军团首领奖励.img_军团奖励,
      screen.width * 0, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2)
  }

  领取奖励(): boolean {
    this.click(领取_point())
    sleep(800)
    let point = images.findImageInRegion(screen.capture(), Page_军团首领奖励.img_个人奖励,
      screen.width * 0.3, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2)
    //console.log("点击个人奖励", point)
    if (point) {
      point.x += 10
      point.y += 10
    }
    if (this.click(point)) {
      sleep(800)
      this.click(point)
      sleep(800)
      this.click(领取_point())
    }
    return true
  }
}
export const page_军团首领奖励 = new Page_军团首领奖励()