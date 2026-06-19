import { getRecentAppsSorted, ocr_zh, screen } from "../../util";
import { BasePage, Route } from "../public";

class Page_异星盟友 extends BasePage {
  static img_声波震天 = images.read("./images/战斗.异星盟友.声波震天_103_663_191_739.png")
  static img_星球联结 = images.read("./images/战斗.异星盟友.星球联结_884_658_982_724.png")
  static img_星海商市 = images.read("./images/战斗.异星盟友.星海商市_739_1001_843_1069.png")
  name: string = "Page_异星盟友"
  private 声波震天_point?: OpenCV.Point
  private 星球联结_point?: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_异星盟友.img_声波震天, screen.width * 0,
      screen.height * 0.3, screen.width * 0.2, screen.height * 0.15,0.7)
      
    if (point) {
      this.声波震天_point || (this.声波震天_point = point)
      return true
    }
    return false
  }

  click_声波震天() {
    return this.click(this.声波震天_point)
  }

  click_星球联结() {
    if (this.星球联结_point) {
      return this.click(this.星球联结_point)
    }
    sleep(800)
    let point = images.findImageInRegion(screen.capture(), Page_异星盟友.img_星球联结,
      screen.width * 0.8, screen.height * 0.3, screen.width * 0.15, screen.height * 0.15)
    point && (this.星球联结_point || (this.星球联结_point = point))
    return this.click(this.星球联结_point)
  }

  click_星海商市() {
    let point = images.findImageInRegion(screen.capture(), Page_异星盟友.img_星海商市,
      screen.width * 0.65, screen.height * 0.5, screen.width * 0.15, screen.height * 0.15,0.7)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_声波震天, action: this.click_声波震天 },
      { nextPage: page_星球联结, action: this.click_星球联结 },
      { nextPage: page_星海商市, action: this.click_星海商市 },
    ]
  }
}
export const page_异星盟友 = new Page_异星盟友()
class Page_声波震天 extends BasePage {
  static img_声波震天_免费 = images.read("./images/战斗.异星盟友.声波震天.免费_215_1577_343_1626.png")
  static img_声波震天_不灭火种 = images.read("./images/战斗.异星盟友.声波震天.不灭火种_904_1823_1048_1896.png")
  name: string = "Page_声波震天"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_声波震天.img_声波震天_不灭火种,
      screen.width * 0.8, screen.height * 0.8, screen.width * 0.2, screen.height * 0.2)
    return !!point
  }

  click_免费() {
    sleep(800)
    let point = images.findImageInRegion(screen.capture(), Page_声波震天.img_声波震天_免费,
      screen.width * 0.05, screen.height * 0.7, screen.width * 0.4, screen.height * 0.2,0.7)
    if (this.click(point)) {
      sleep(1500)
      return this.back()
    }
    return false
  }
}
export const page_声波震天 = new Page_声波震天()
class Page_星球联结 extends BasePage {
  static img_星球联结_main = images.read("./images/战斗.异星盟友.星球联结.main_39_1418_131_1490.png")
  static img_星球联结_可领取 = images.read("./images/战斗.异星盟友.星球联结.签到_834_1426_967_1487.png")
  name: string = "Page_团圆留念"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_星球联结.img_星球联结_main,
      screen.width * 0, screen.height * 0.7, screen.width * 0.2, screen.height * 0.15)
    return !!point
  }

  click_可领取() {
    sleep(800)
    let point = images.findImageInRegion(screen.capture(), Page_星球联结.img_星球联结_可领取,
      screen.width * 0.7, screen.height * 0.7, screen.width * 0.25, screen.height * 0.15, 0.7)
    if (this.click(point)) {
      sleep(1500)
      return this.back()
    }
    return false
  }
}
export const page_星球联结 = new Page_星球联结()

class Page_星海商市 extends BasePage {
  static img_星海商市 = images.read("./images/战斗.异星盟友.星海商市.收购价_364_1455_567_1509.png")
  static img_星海商市_复制 = images.read("./images/战斗.异星盟友.星海商市.复制_839_925_908_994.png")
  static img_星海商市_转发 = images.read("./images/战斗.异星盟友.星海商市.转发_975_238_1046_283.png")
  name: string = "Page_星海商市"
  收购价_point!: OpenCV.Point
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_星海商市.img_星海商市,
      screen.width * 0.3, screen.height * 0.7, screen.width * 0.3, screen.height * 0.2)
    if (point) {
      point.x += Page_星海商市.img_星海商市.width
      this.收购价_point = point
      return true
    }
    return false
  }

  click_复制() {
    let tmp = images.clip(screen.capture(), this.收购价_point.x, this.收购价_point.y, Page_星海商市.img_星海商市.width, Page_星海商市.img_星海商市.height)
    const matchResult = ocr_zh(tmp).text.match(/^[^@]+/)
    let num = matchResult ? matchResult[0].replace(/\D/g, "") : ""
    if (!num || parseInt(num) < 900) {
      return
    }
    //log("收购价", num)
    let point = images.findImageInRegion(screen.capture(), Page_星海商市.img_星海商市_转发,
      screen.width * 0.85, screen.height * 0.1, screen.width * 0.15, screen.height * 0.1)
    if (this.click(point)) {
      sleep(500)
      let point = images.findImageInRegion(screen.capture(), Page_星海商市.img_星海商市_复制,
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
export const page_星海商市 = new Page_星海商市()