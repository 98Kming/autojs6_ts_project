
import { screen } from "../../util";
import { BasePage, Route } from "../public";
import { page_军团 } from "../军团/军团";
import { page_战斗 } from "../战斗/战斗";
import { page_历练大厅 } from "./历练大厅/历练大厅";
import { page_食堂 } from "./食堂";

class Page_基地 extends BasePage {
  static colors_基地_selected_多点: colorPaths = [[53, 46, '#fff9f2'], [117, 41, '#ef7d09'], [6, 49, '#ef7c0c'], [107, 58, '#eb7a0e'], [80, 32, '#ffeed9'], [8, 7, '#f79b00'], [81, 20, '#ffe4c2'], [1, 39, '#f4830d'], [117, 47, '#ef7c0c'], [113, 44, '#ef7d0b'], [115, 25, '#f38005'], [12, 46, '#ef7c0c'], [93, 19, '#ffe3c1'], [89, 32, '#ffeed9'], [12, 44, '#ef7d0b'], [7, 6, '#f79c00'], [83, 19, '#ffe3c1'], [32, 23, '#ffe7c8'], [82, 19, '#ffe3c1'], [114, 5, '#f58200'], [8, 2, '#f79c00'], [67, 51, '#a56020'], [47, 53, '#a56020'], [34, 46, '#fff9f2'], [112, 58, '#eb7a0e'], [118, 22, '#f37f04'], [99, 54, '#a45f20'], [55, 31, '#ffedd7'], [0, 13, '#f79900']]
  static colors_基地_selected = '#f28c04'
  static colors_基地_多点: colorPaths = [[38, 15, '#fec98b'], [66, 2, '#724a1b'], [67, 42, '#493430'], [46, 12, '#fec98b'], [8, 45, '#4d3838'], [14, 30, '#fec98b'], [72, 20, '#3d2c2b'], [54, 45, '#493430'], [23, 44, '#4d3835'], [71, 25, '#493430'], [72, 15, '#3a2a29'], [22, 22, '#fec98b'], [19, 45, '#4d3838'], [28, 44, '#483633'], [52, 0, '#6a4017'], [60, 43, '#473430'], [61, 26, '#fec98b'], [34, 21, '#241b15'], [51, 45, '#493330']]
  static colors_基地 = '#784f26'
  static colors_基地_历练大厅_多点: colorPaths = [[136, 14, '#fef3dd'], [71, 0, '#241a18'], [87, 16, '#261f1e'], [25, 45, '#28211f'], [195, 43, '#40291d'], [97, 18, '#231c1c'], [194, 6, '#2a2320'], [122, 50, '#343333'], [68, 45, '#211b1c'], [138, 50, '#211a17'], [74, 16, '#fef3dd'], [176, 47, '#2c1f1a'], [148, 36, '#fef3dd'], [39, 52, '#27211f'], [125, 31, '#fef3dd'], [193, 7, '#2a2320'], [71, 36, '#fef3dd'], [36, 29, '#29221f'], [196, 34, '#3b251c'], [15, 9, '#fef3dd'], [96, 16, '#211a19'], [33, 8, '#fef3dd'], [57, 53, '#351d22'], [94, 17, '#231c1c'], [58, 25, '#fef3dd'], [160, 31, '#27211f'], [94, 14, '#1f1818'], [57, 30, '#fef3dd'], [190, 31, '#231b19']]
  static colors_基地_历练大厅 = '#231d1d'
  static img_基地_食堂 = images.read("./images/基地_食堂.png")
  name: string = "Page_基地"
  is(img: ImageWrapper): boolean {
    let point = images.findMultiColors(img, Page_基地.colors_基地_selected, Page_基地.colors_基地_selected_多点, {
      region: [screen.width * 0.5, screen.height * 0.8, screen.width * 0.5, screen.height * 0.2],
      threshold: 26,
    })
    return !!point
  }
  back(): boolean {
    return page_战斗.click_战斗()
  }

  click_基地(): boolean {
    let point = images.findMultiColors(screen.capture(), Page_基地.colors_基地, Page_基地.colors_基地_多点, {
      region: [screen.width * 0.5, screen.height * 0.8, screen.width * 0.5, screen.height * 0.2],
      threshold: 26,
    })
    return this.click(point)
  }
  click_历练大厅(): boolean {
    let point = images.findMultiColors(screen.capture(), Page_基地.colors_基地_历练大厅, Page_基地.colors_基地_历练大厅_多点, {
      region: [0, 0, screen.width, screen.height * 0.9],
      threshold: 26,
    })
    return this.click(point)
  }
  click_军团(): boolean {
    return page_军团.click_军团()
  }

  click_食堂(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_基地.img_基地_食堂,
      screen.width / 2, screen.height * 0.1, screen.width / 2, screen.height * 0.8)
    return this.click(point)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_历练大厅, action: this.click_历练大厅 },
      { nextPage: page_军团, action: this.click_军团 },
      { nextPage: page_食堂, action: this.click_食堂 },
    ]
  }
}
export const page_基地 = new Page_基地()