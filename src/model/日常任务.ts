import { GameConfig, GameType, mainWindow } from "../global"
import { PageRoute } from "../pages/public"
import { page_军团 } from "../pages/军团/军团"
import { page_军团商店 } from "../pages/军团/军团商店"
import { page_军团首领奖励 } from "../pages/军团/军团首领奖励"
import { page_异域挑战 } from "../pages/军团/异域挑战"
import { page_每日一刀 } from "../pages/军团/每日一刀"
import { page_历练大厅_商店 } from "../pages/基地/历练大厅/历练大厅_商店"
import { page_寰球救援 } from "../pages/基地/历练大厅/寰球救援"
import { page_食堂 } from "../pages/基地/食堂"
import { page_时光刻痕, page_派对幸运星 } from "../pages/战斗/二载长欢"
import { page_先锋宝藏 } from "../pages/战斗/先锋宝藏"
import { page_战斗 } from "../pages/战斗/战斗"
import { page_碧海凉夏 } from "../pages/战斗/碧海凉夏"
import { page_参数记录, page_终点制胜, page_车友集会, page_速度角力 } from "../pages/战斗/速度角力"
import { page_邮件 } from "../pages/战斗/邮件"
import { page_团圆留念, page_燃梦对撞 } from "../pages/战斗/飞度欢年"
import { page_服务器选择 } from "../pages/服务器选择"
import { 闪退 } from "./闪退"

export class 日常任务 {
  static start() {
    let count = 0
    page_战斗.name
    let ui = mainWindow.window
    do {
      count++
      if(ui.闪退19次.isChecked()) {
        log('开始19次闪退')
        let gameConfig : GameConfig = {
          type: GameType.普通关卡,
          runNum: 19,
          selectStage: 0,
          exitLevel: 0,
          timeOut: 0,
          enableStart: false,
          enableTeam: false,
          isLeader: false,
          invite: false,
          acceptInvite: false,
          identifySkill: false
        }
        闪退.start(gameConfig)
      }
      if(Date.now() <= 1775750400000 && PageRoute.goto(page_速度角力)) {
        PageRoute.goto(page_车友集会) && page_车友集会.click_复制()
        PageRoute.goto(page_参数记录) && page_参数记录.click_签到()
        PageRoute.goto(page_终点制胜) && page_终点制胜.click_免费()
      }
      ui.先锋宝藏_免费抽.isChecked() && PageRoute.goto(page_先锋宝藏) && page_先锋宝藏.click_免费()
      ui.碧海凉夏_免费抽.isChecked() && PageRoute.goto(page_碧海凉夏) && page_碧海凉夏.click_免费()
      ui.邮件.isChecked() && PageRoute.goto(page_邮件) && page_邮件.领取邮件()
      ui.寰球救援_领票.isChecked()&&PageRoute.goto(page_寰球救援) && page_寰球救援.领取入场券()
      sleep(500)
      ui.寰球救援_领票.isChecked()&&PageRoute.goto(page_寰球救援) && page_寰球救援.领取入场券()
      ui.食堂.isChecked() && PageRoute.goto(page_食堂) && page_食堂.领取体力()
      ui.商店_超时空军团兵碎片.isChecked() && PageRoute.goto(page_历练大厅_商店) && page_历练大厅_商店.购买超时空军团兵碎片()
      if((ui.军团_每日一刀.widget.isChecked() || ui.军团_军团商店.isChecked() || ui.军团_异域挑战.isChecked()) && PageRoute.goto(page_军团)) {
        ui.军团_每日一刀.widget.isChecked() && PageRoute.goto(page_每日一刀) && (page_每日一刀.click_砍一刀() || page_每日一刀.click_零元购())
        ui.军团_军团商店.isChecked() && PageRoute.goto(page_军团商店) && page_军团商店.click_军团商店_寰球救援入场券()
        ui.军团_军团商店.isChecked() && PageRoute.goto(page_军团商店) && page_军团商店.click_军团商店_寰球远征入场券()
        ui.军团_异域挑战.isChecked() && PageRoute.goto(page_异域挑战) && page_异域挑战.click_扫荡()
        ui.军团_异域挑战.isChecked() && PageRoute.goto(page_军团首领奖励) && page_军团首领奖励.领取奖励()
      }
    } while ((PageRoute.goto(page_服务器选择) && page_服务器选择.next()))
    console.log('尝试切换服务器' + count + '次')
  }
}