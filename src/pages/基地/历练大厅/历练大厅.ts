import { screen } from "../../../util";
import { BasePage, Route } from "../../public";
import { page_历练大厅_商店 } from "./历练大厅_商店";
import { page_寰球救援 } from "./寰球救援";

class Page_历练大厅 extends BasePage {
  static img_寰球救援 = images.read("./images/历练大厅_寰球救援.png")
  static img_历练大厅_玩法商店 = images.read("./images/历练大厅_玩法商店.png")
  static colors_挑战_多点: colorPaths = [[72, 10, '#39210a'], [1, 3, '#ffc139'], [91, 43, '#fdac1e'], [94, 36, '#fdab16'], [78, 13, '#402409'], [44, 6, '#febe2a'], [1, 25, '#ffbc34'], [74, 32, '#6d3704'], [86, 48, '#ffaa1c'], [92, 20, '#ffb520'], [51, 24, '#5a3006'], [47, 10, '#ffaf23'], [56, 20, '#512c07'], [51, 3, '#ffb324'], [58, 19, '#4e2b08'], [34, 30, '#683504'], [93, 39, '#ffab19'], [10, 37, '#793d02'], [79, 14, '#422509'], [26, 37, '#793d02'], [68, 21, '#f7ad19'], [34, 24, '#5a3006'], [20, 46, '#fdb42c'], [0, 26, '#ffbb33'], [53, 36, '#763c02'], [40, 47, '#ffb930'], [26, 26, '#5f3105'], [25, 32, '#6d3704'], [2, 3, '#ffc139']]
  static colors_挑战 = '#ffbe36'
  name: string = "Page_历练大厅"
  is(img: ImageWrapper): boolean {
    let point = images.findImageInRegion(img, Page_历练大厅.img_寰球救援,
      screen.width * 0.25, screen.height * 0.2, screen.width * 0.5, screen.height * 0.6)
    return !!point
  }
  click_寰球救援(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_历练大厅.img_寰球救援,
      screen.width * 0.25, screen.height * 0.2, screen.width * 0.5, screen.height * 0.6)
    if (point) {
      point = images.findMultiColors(screen.capture(), Page_历练大厅.colors_挑战, Page_历练大厅.colors_挑战_多点, {
        region: [point.x, point.y, screen.width - point.x, screen.height * 0.3],
        threshold: 26,
      })
      return this.click(point)
    }
    return false
  }

  click_商店(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_历练大厅.img_历练大厅_玩法商店,
      screen.width * 0.8, screen.height * 0.1, screen.width * 0.2, screen.height * 0.3)
    return this.click(point)
  }

  routes(): Route[] | void {
    return [
      { nextPage: page_历练大厅_商店, action: this.click_商店 },
      { nextPage: page_寰球救援, action: this.click_寰球救援 },
    ]
  }
}
export const page_历练大厅 = new Page_历练大厅()