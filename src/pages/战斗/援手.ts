import { getRecentAppsSorted, ocr_region, ocr_zh, screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_援手 extends BasePage {
  static img_机械之心 = images.read("./images/援手_机械之心_714_976_807_1049.png")
  static img_手记 = images.read("./images/援手_手记_491_1894_589_1975.png")
  static img_车友集会 = images.read("./images/战斗.速度角力.车友集会_715_1336_887_1386.png")
  name: string = "Page_援手"
  private 机械之心_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_援手.img_机械之心,
      Math.max(714 - 50, 0), Math.max(976 - 400, 0),
      Math.min(807 + 50, screen.width) - Math.max(714 - 50, 0),
      Math.min(1049 + 400, screen.height) - Math.max(976 - 400, 0))
    if (point) {
      this.机械之心_point || (this.机械之心_point = point)
      return true
    }
    return false
  }

  click_机械之心() {
    return this.click(this.机械之心_point)
  }

  click_手记() {
    let point = images.findImageInRegion(screen.capture(), Page_援手.img_手记,
      Math.max(491 - 50, 0), Math.max(1894 - 400, 0),
      Math.min(589 + 50, screen.width) - Math.max(491 - 50, 0),
      Math.min(1975 + 400, screen.height) - Math.max(1894 - 400, 0), 0.8)
    return this.click(point)
  }

  click_车友集会() {
    let point = images.findImageInRegion(screen.capture(), Page_援手.img_车友集会,
      screen.width * 0.6, screen.height * 0.6, screen.width * 0.3, screen.height * 0.2)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_机械之心, action: this.click_机械之心 },
      { nextPage: page_手记, action: this.click_手记 },
      { nextPage: page_车友集会, action: this.click_车友集会 },
    ]
  }
}
export const page_援手 = new Page_援手()
class Page_机械之心 extends BasePage {
  static img_机械之心_免费 = images.read("./images/援手_机械之心_免费_224_2047_339_2109.png")
  static img_机械之心_main = images.read("./images/援手_机械之心_main_738_2315_880_2374.png")
  name: string = "Page_机械之心"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_机械之心.img_机械之心_main,
      Math.max(738 - 50, 0), Math.max(2315 - 400, 0),
      Math.min(880 + 50, screen.width) - Math.max(738 - 50, 0),
      Math.min(2374 + 400, screen.height) - Math.max(2315 - 400, 0))
    if (point) {
      return true
    }
    return false
  }

  click_免费() {
    let point = images.findImageInRegion(screen.capture(), Page_机械之心.img_机械之心_免费,
      Math.max(224 - 50, 0), Math.max(2047 - 400, 0),
      Math.min(339 + 50, screen.width) - Math.max(224 - 50, 0),
      Math.min(2109 + 400, screen.height) - Math.max(2047 - 400, 0))
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}
export const page_机械之心 = new Page_机械之心()
class Page_手记 extends BasePage {
  static img_手记_main = images.read("./images/援手_手记_main_315_745_532_806.png")
  static img_手记_签到 = images.read("./images/援手_手记_签到_209_1126_334_1162.png")
  name: string = "Page_手记"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_手记.img_手记_main,
      Math.max(315 - 50, 0), Math.max(745 - 400, 0),
      Math.min(532 + 50, screen.width) - Math.max(315 - 50, 0),
      Math.min(806 + 400, screen.height) - Math.max(745 - 400, 0))
    return !!point
  }

  click_签到() {
    let point = images.findImage(screen.capture(), Page_手记.img_手记_签到, {threshold: 0.7})
    if (this.click(point)) {
      sleep(1200)
      return this.back()
    }
    return false
  }
}
export const page_手记 = new Page_手记()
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
