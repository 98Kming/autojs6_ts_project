import { PageRoute } from "../src/pages/public";
import { page_军团 } from "../src/pages/军团/军团";
import { page_军团商店 } from "../src/pages/军团/军团商店";
import { page_军团首领奖励 } from "../src/pages/军团/军团首领奖励";
import { page_异域挑战 } from "../src/pages/军团/异域挑战";
import { page_每日一刀 } from "../src/pages/军团/每日一刀";
import { page_历练大厅 } from "../src/pages/基地/历练大厅/历练大厅";
import { page_历练大厅_商店 } from "../src/pages/基地/历练大厅/历练大厅_商店";
import { page_寰球救援 } from "../src/pages/基地/历练大厅/寰球救援";
import { page_基地 } from "../src/pages/基地/基地";
import { page_食堂 } from "../src/pages/基地/食堂";
import { page_先锋宝藏 } from "../src/pages/战斗/先锋宝藏";
import { page_战斗 } from "../src/pages/战斗/战斗";
import { page_碧海凉夏 } from "../src/pages/战斗/碧海凉夏";
import { page_邮件 } from "../src/pages/战斗/邮件";
import { page_团圆留念, page_燃梦对撞, page_飞度欢年 } from "../src/pages/战斗/飞度欢年";
import { page_服务器选择 } from "../src/pages/服务器选择";
import { screen } from "../src/util";
log('路由测试开始')
// 申请截屏权限
while (!images.requestScreenCapture()) {
  toast('请求截图失败')
  sleep(2000)
}
page_战斗.name
// PageRoute.goto(page_基地)
// PageRoute.goto(page_战斗)
// PageRoute.goto(page_历练大厅)
// PageRoute.goto(page_军团)
// PageRoute.goto(page_碧海凉夏)
// PageRoute.goto(page_先锋宝藏) && page_先锋宝藏.click_免费()
//console.log(PageRoute.goto(page_团圆留念) && page_团圆留念.click_签到())
//console.log(PageRoute.goto(page_燃梦对撞) && page_燃梦对撞.click_免费())
let count = 0
//do {
count++
// console.log('先锋宝藏', '免费', PageRoute.goto(page_先锋宝藏) && page_先锋宝藏.click_免费())
// console.log('团圆留念', '签到', PageRoute.goto(page_团圆留念) && page_团圆留念.click_签到())
// console.log('燃梦对撞', '免费', PageRoute.goto(page_燃梦对撞) && page_燃梦对撞.click_免费())
// console.log('军团', ' 每日一刀', PageRoute.goto(page_每日一刀) && page_每日一刀.click_砍一刀())
// console.log('异域挑战', ' 扫荡', PageRoute.goto(page_异域挑战) && page_异域挑战.click_扫荡())
// console.log('军团首领奖励', ' 领取奖励', PageRoute.goto(page_军团首领奖励) && page_军团首领奖励.领取奖励())
// console.log('军团商店', ' 购买寰球救援入场券', PageRoute.goto(page_军团商店) && page_军团商店.click_军团商店_寰球救援入场券())
// console.log('军团商店', '购买寰球远征入场券', PageRoute.goto(page_军团商店) && page_军团商店.click_军团商店_寰球远征入场券())
console.log('邮件', ' 领取邮件', PageRoute.goto(page_邮件) && page_邮件.领取邮件())
console.log('历练大厅_商店', ' 购买超时空军团兵碎片', PageRoute.goto(page_历练大厅_商店) && page_历练大厅_商店.购买超时空军团兵碎片())
console.log('食堂 领取体力', PageRoute.goto(page_食堂) && page_食堂.领取体力())
console.log('寰球救援', ' 领取入场券', PageRoute.goto(page_寰球救援) && page_寰球救援.领取入场券())
//} while ((PageRoute.goto(page_服务器选择) && page_服务器选择.next()))
console.log('尝试切换服务器' + count + '次')
