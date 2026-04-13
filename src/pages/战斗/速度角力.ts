import { getRecentAppsSorted, ocr_region, ocr_zh, screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_速度角力 extends BasePage {
  static img_终点制胜 = images.read("./images/战斗.速度角力.终点制胜_193_810_373_859.png")
  static img_参数记录 = images.read("./images/战斗.速度角力.参赛记录_351_1104_524_1152.png")
  static img_车友集会 = images.read("./images/战斗.速度角力.车友集会_715_1336_887_1386.png")
  name: string = "Page_速度角力"
  private 终点制胜_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_速度角力.img_终点制胜,
      screen.width * 0.1, screen.height * 0.4, screen.width * 0.3, screen.height * 0.1)
    if (point) {
      this.终点制胜_point || (this.终点制胜_point = point)
      return true
    }
    return false
  }

  click_终点制胜() {
    return this.click(this.终点制胜_point)
  }

  click_参数记录() {
    let point = images.findImageInRegion(screen.capture(), Page_速度角力.img_参数记录,
      screen.width * 0.3, screen.height * 0.5, screen.width * 0.3, screen.height * 0.3, 0.8)
    return this.click(point)
  }

  click_车友集会() {
    let point = images.findImageInRegion(screen.capture(), Page_速度角力.img_车友集会,
      screen.width * 0.6, screen.height * 0.6, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_终点制胜, action: this.click_终点制胜 },
      { nextPage: page_参数记录, action: this.click_参数记录 },
      { nextPage: page_车友集会, action: this.click_车友集会 },
    ]
  }
}
export const page_速度角力 = new Page_速度角力()
class Page_终点制胜 extends BasePage {
  static img_终点制胜_免费 = images.read("./images/战斗.速度角力.终点制胜.免费_197_1579_381_1636.png")
  static img_终点制胜_抽5次 = images.read("./images/战斗.速度角力.终点制胜.抽5次_809_1565_972_1626.png")
  name: string = "Page_终点制胜"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_终点制胜.img_终点制胜_抽5次,
      screen.width * 0.7, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    if (point) {
      return true
    }
    return false
  }

  click_免费() {
    let point = images.findImageInRegion(screen.capture(), Page_终点制胜.img_终点制胜_免费,
      screen.width * 0.1, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}
export const page_终点制胜 = new Page_终点制胜()
class Page_参数记录 extends BasePage {
  static img_参数记录 = images.read("./images/战斗.速度角力.参数记录.车_815_124_955_193.png")
  static img_参数记录_签到 = images.read("./images/战斗.速度角力.参赛记录.vs_470_511_570_574.png")
  name: string = "Page_参数记录"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_参数记录.img_参数记录,
      screen.width * 0.5, screen.height * 0, screen.width * 0.5, screen.height * 0.5)
    return !!point
  }

  click_签到() {
    let point = images.findImageInRegion(screen.capture(), Page_参数记录.img_参数记录_签到,
      screen.width * 0.4, screen.height * 0.2, screen.width * 0.2, screen.height * 0.7, 0.5)
    //log(point)
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}
export const page_参数记录 = new Page_参数记录()
class Page_车友集会 extends BasePage {
  static img_车友集会 = images.read("./images/战斗.速度角力.车友集会.收购价_363_1453_551_1505.png")
  static img_车友集会_复制 = images.read("./images/战斗.速度角力.车友集会.复制_839_925_908_994.png")
  static img_车友集会_转发 = images.read("./images/战斗.速度角力.车友集会.转发_975_238_1046_283.png")
  name: string = "Page_车友集会"
  收购价_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_车友集会.img_车友集会,
      screen.width * 0.3, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    if (point) {
      point.x += Page_车友集会.img_车友集会.width
      this.收购价_point = point
      return true
    }
    return false
  }

  click_复制() {
    let tmp = images.clip(screen.capture(), this.收购价_point.x, this.收购价_point.y, Page_车友集会.img_车友集会.width, Page_车友集会.img_车友集会.height)
    const matchResult = ocr_zh(tmp).text.match(/^[^@]+/)
    let num = matchResult ? matchResult[0].replace(/\D/g, "") : ""
    if (!num || parseInt(num) < 900) {
      return
    }
    //log("收购价", num)
    let point = images.findImageInRegion(screen.capture(), Page_车友集会.img_车友集会_转发,
      screen.width * 0.85, screen.height * 0.1, screen.width * 0.15, screen.height * 0.1)
    if (this.click(point)) {
      sleep(500)
      let point = images.findImageInRegion(screen.capture(), Page_车友集会.img_车友集会_复制,
        screen.width * 0.7, screen.height * 0.4, screen.width * 0.2, screen.height * 0.2)
      if (point) {
        point.x += 20
        point.y += 20
        this.click(point)
        sleep(300)
        click(screen.width - 50, screen.height - 50)
        launch(context.getPackageName())
        sleep(500)
        let str = `${getClip()} 抢购码 ${num}`
        log(str)
        setClip(str)
        sleep(500)
        click(screen.width - 50, screen.height - 50)
        let recentApps = getRecentAppsSorted(2);
        launch(recentApps[1].packageName)
      }
    }
  }

}
export const page_车友集会 = new Page_车友集会()