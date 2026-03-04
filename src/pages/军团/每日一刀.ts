import { screen } from "../../util";
import { BasePage, 关闭_point, 确定_point } from "../public";


class Page_每日一刀 extends BasePage {
  static img_每日一刀 = images.read("./images/军团_每日一刀_main.png");
  static img_零元购 = images.read("./images/军团_每日一刀_零元购.png");
  static img_砍一刀 = images.read("./images/军团_每日一刀_砍一刀.png");
  static readonly color = Page_每日一刀.img_每日一刀.pixel(0, 0);

  name: string = "Page_每日一刀";

  is(img: Image): boolean {
    const point = images.findImageInRegion(img,Page_每日一刀.img_每日一刀,
      screen.width * 0.2,screen.height * 0.6,screen.width * 0.6,screen.height * 0.3
    );
    return !!point && colors.isSimilar(Page_每日一刀.color, images.pixel(img, point.x, point.y), 10)
  }

  back(): boolean {
    return this.click(关闭_point());
  }

  click_砍一刀(): boolean {
    const point = images.findImageInRegion(screen.capture(),Page_每日一刀.img_砍一刀,
      screen.width * 0.2,screen.height * 0.8,screen.width * 0.6,screen.height * 0.2
    );
    console.log("点击砍一刀",point);
    return this.click(point);
  }

  click_零元购(): boolean {
    const img = screen.capture();
    const zeroBuyPoint = images.findImageInRegion(img,Page_每日一刀.img_零元购,
      screen.width * 0.2,screen.height * 0.8,screen.width * 0.6,screen.height * 0.2
    );
    if(this.click(zeroBuyPoint)) {
      sleep(200);
     return this.click(确定_point());
    }
    return false;
  }
}

export const page_每日一刀 = new Page_每日一刀();