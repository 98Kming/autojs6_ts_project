import { screen } from "../../util";
import { BasePage, img_扫荡, PageRoute, Route, 确认_point } from "../public";
import { page_军团首领奖励 } from "./军团首领奖励";


class Page_异域挑战 extends BasePage {
  static readonly img_异域挑战_强化引擎 = images.read("./images/军团_异域挑战_强化引擎.png");
  static readonly img_异域挑战_奖励 = images.read("./images/军团_异域挑战_奖励.png");
  static readonly color = img_扫荡.pixel(0, 0);

  name: string = "Page_异域挑战";
  private 扫荡_point?: OpenCV.Point | null
  is(img: ImageWrapper): boolean {
    return !!images.findImageInRegion(img, Page_异域挑战.img_异域挑战_强化引擎,
      0, screen.height * 0.5, screen.width * 0.4, screen.height * 0.2)
  }
  routes(): Route[] | void {
    return [
      { nextPage: page_军团首领奖励, action: () => this.click_奖励() }
    ];
  }

  click_奖励(): boolean {
    const img = screen.capture();
    const point = images.findImageInRegion(img, Page_异域挑战.img_异域挑战_奖励,
      0, 0, screen.width * 0.2, screen.height * 0.2);
    if (point) {
      return this.clickPoint(point.x + 10, point.y + 30);
    }
    return false;
  }

  click_扫荡(): boolean {
    if (!this.扫荡_point) {
      this.扫荡_point = images.findImageInRegion(screen.capture(), img_扫荡,
        screen.width * 0.2, screen.height * 0.9, screen.width * 0.3, screen.height * 0.1)
    }
    for (let i = 0; i < 2; i++) {
      if (this.扫荡_point && this.click(this.扫荡_point)) {
        sleep(800);
        const confirmPoint = 确认_point();
        if (this.click(confirmPoint)) {
          PageRoute.goto(page_异域挑战)
        }
      }
    }
    return true;
  }
}

export const page_异域挑战 = new Page_异域挑战();