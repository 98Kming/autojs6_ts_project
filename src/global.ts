import { PrefCheckBox } from '../component/PrefCheckBox';
import { PrefEnableNumInput } from '../component/PrefEnableNumInput';
import { PrefNumInput } from '../component/PrefNumInput';
import { PrefNumSeekBar } from '../component/PrefNumSeekBar';
import { PrefSpinner } from '../component/PrefSpinner';
import { PrefSwitch } from '../component/PrefSwitch';
import { MainWindow } from './MainWindow';
import { SmallWindow } from './SmallWindows';

ui.registerWidget("pref-checkbox", () => new PrefCheckBox());
ui.registerWidget("pref-switch", () => new PrefSwitch());
ui.registerWidget("pref-num-input", () => new PrefNumInput());
ui.registerWidget("pref-enable-num-input", () => new PrefEnableNumInput());
ui.registerWidget("pref-num-seekbar", () => new PrefNumSeekBar());
ui.registerWidget("pref-spinner", () => new PrefSpinner());

export const mainWindow = new MainWindow()
export const smallWindow = new SmallWindow(mainWindow)

export enum GameType { 普通关卡 = '普通关卡', 精英关卡 = '精英关卡', 寰球救援 = '寰球救援', 元素试炼 = '元素试炼', 寰球远征_准备 = '寰球远征_准备' }

export abstract class GameConfig {
  abstract type: GameType
  runNum: number = -1 // 执行次数，-1为一直执行
  selectStage: number = 0 // 选择的关卡，0为默认
  exitLevel: number = 0 // 提前退出等级，99为不提前退出
  timeOut: number = 0 // 超时退出时间
  abstract enableStart: boolean // 开始游戏
  enableTeam: boolean = false
  isLeader: boolean = false
  invite: boolean = false
  acceptInvite = false
  teammate?: Teammate
  identifySkill = false // 识别技能
}
