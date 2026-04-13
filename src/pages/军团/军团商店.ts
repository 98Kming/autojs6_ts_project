import { screen } from "../../util";
import { BasePage, img_数量_最大, 关闭_point } from "../public";

class Page_军团商店 extends BasePage {
  static img_寰球救援入场券 = images.read("./images/军团_军团商店_寰球救援入场券.png");
  static img_寰球远征入场券 = images.read("./images/军团_军团商店_寰球远征入场券.png");

  name: string = "Page_军团商店";

  is(img: ImageWrapper): boolean {
    const point = images.findImageInRegion(img, Page_军团商店.img_寰球救援入场券,
      0, screen.height * 0.2, screen.width * 0.4, screen.height * 0.5);
    return !!point;
  }

  back(): boolean {
    return this.click(关闭_point());
  }

  click_军团商店_寰球救援入场券(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_军团商店.img_寰球救援入场券,
      0, screen.height * 0.2, screen.width * 0.4, screen.height * 0.5);
    if (point && this.clickPoint(screen.width - 1.5 * point.x, point.y)) {
      sleep(500);
      point = images.findImageInRegion(screen.forceCapture(), img_数量_最大,
        screen.width * 0.5, screen.height * 0.5, screen.width * 0.4, screen.height * 0.3);
      if (point && this.clickPoint(point.x + 10, point.y + 10)) {
        return this.clickPoint(screen.width / 2, point.y + 200);
      }
    }
    return false;
  }

  click_军团商店_寰球远征入场券(): boolean {
    let point = images.findImageInRegion(screen.capture(), Page_军团商店.img_寰球远征入场券,
      0, screen.height * 0.1, screen.width * 0.4, screen.height * 0.5);
    if (point && this.clickPoint(screen.width - 1.5 * point.x, point.y + 50)) {
      sleep(500);
      point = images.findImageInRegion(screen.forceCapture(), img_数量_最大,
        screen.width * 0.5, screen.height * 0.5, screen.width * 0.4, screen.height * 0.3);
      if (point && this.clickPoint(point.x + 10, point.y + 10)) {
        return this.clickPoint(screen.width / 2, point.y + 200);
      }
    }
    return false;
  }
}
export const page_军团商店 = new Page_军团商店()