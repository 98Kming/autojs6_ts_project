import { screen } from "../../util"
import { BasePage, Route } from "../public"
import { page_战斗 } from "../战斗/战斗"
import { page_军团商店 } from "./军团商店"
import { page_异域挑战 } from "./异域挑战"
import { page_每日一刀 } from "./每日一刀"

class Page_军团 extends BasePage {
  static img_军团 = images.read("./images/军团.png")
  static img_军团_white = images.read("./images/军团_white.png")
  static img_每日一刀 = images.read("./images/军团_每日一刀.png")
  static img_军团商店 = images.read("./images/军团_军团商店.png")
  static img_异域挑战 = images.read("./images/军团_异域挑战.png")
  name: string = "Page_军团"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_军团.img_军团_white,
      screen.width * 0.7, screen.height * 0.9, screen.width * 0.3, screen.height * 0.1)
    return !!point && colors.isSimilar(images.pixel(img, screen.width / 2, screen.height - 10), -12505556)
  }
  back(): boolean {
    return page_战斗.click_战斗()
  }
  click_军团(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_军团.img_军团,
      screen.width * 0.7, screen.height * 0.9, screen.width * 0.3, screen.height * 0.1)
    return this.click(point)
  }
  click_每日一刀(): boolean {
    const point = images.findImageInRegion(screen.capture(), Page_军团.img_每日一刀,
      screen.width * 0.45, screen.height * 0.5, screen.width * 0.25, screen.height * 0.3)
    return this.click(point)
  }
  click_军团商店(): boolean {
    const point = images.findImageInRegion(screen.capture(), Page_军团.img_军团商店,
      screen.width * 0.5, screen.height * 0.2, screen.width * 0.4, screen.height * 0.3)
    return this.click(point)
  }
  click_异域挑战(): boolean {
    const point = images.findImageInRegion(screen.capture(), Page_军团.img_异域挑战,
      0, screen.height * 0.25, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_异域挑战, action: this.click_异域挑战 },
      { nextPage: page_每日一刀, action: this.click_每日一刀 },
      { nextPage: page_军团商店, action: this.click_军团商店 },
    ]
  }
}
export const page_军团 = new Page_军团()