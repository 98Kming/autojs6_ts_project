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
let _ui = mainWindow.window
export const smallWindow = new SmallWindow(mainWindow)

export enum GameType { 普通关卡 = '普通关卡', 精英关卡 = '精英关卡', 寰球救援 = '寰球救援', 元素试炼 = '元素试炼', 寰球远征_准备 = '寰球远征_准备' }


