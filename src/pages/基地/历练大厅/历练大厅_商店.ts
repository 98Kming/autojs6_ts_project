import { screen } from "../../../util";
import { BasePage, img_数量_最大, 关闭_point } from "../../public";

class Page_历练大厅_商店 extends BasePage {
  static img_商店_终末危机 = images.read("./images/历练大厅_商店_终末危机.png")
  static img_商店_终末危机_超时空军团兵碎片 = images.read("./images/历练大厅_商店_终末危机_超时空军团兵碎片.png")
  name: string = "Page_历练大厅_商店"
  readonly color = Page_历练大厅_商店.img_商店_终末危机.pixel(0, 0)
  is(img: Image): boolean {
    let point = images.findImageInRegion(img, Page_历练大厅_商店.img_商店_终末危机,
      0, screen.height * 0.8, screen.width * 0.3, screen.height * 0.2)
    return !!point && colors.isSimilar(img.pixel(point.x + 1, point.y + 1), this.color, 26)
  }

  back(): boolean {
    return this.click(关闭_point())
  }

  购买超时空军团兵碎片() {
    swipe(screen.width * 0.3, screen.height * 0.7, screen.width * 0.3, screen.height * 0.3, 200)
    sleep(200)
    swipe(screen.width * 0.3, screen.height * 0.7, screen.width * 0.7, screen.height * 0.7, 100)
    let point = images.findImageInRegion(screen.forceCapture(), Page_历练大厅_商店.img_商店_终末危机_超时空军团兵碎片,
      0, screen.height * 0.6, screen.width * 0.25, screen.height * 0.3)
    if (point && this.clickPoint(screen.width - Page_历练大厅_商店.img_商店_终末危机_超时空军团兵碎片.width, point.y + 50)) {
      log("超时空军团兵碎片")
      sleep(800)
      point = images.findImageInRegion(screen.capture(), img_数量_最大,
        screen.width * 0.5, screen.height * 0.5, screen.width * 0.4, screen.height * 0.3)
      if (point && this.clickPoint(point.x + 10, point.y + 10)) {
        return this.clickPoint(screen.width / 2, point.y + 200)
      }
    }
  }
}
export const page_历练大厅_商店 = new Page_历练大厅_商店()