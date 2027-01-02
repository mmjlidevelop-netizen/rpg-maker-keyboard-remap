//=============================================================================
// UniversalToolbox.js
//=============================================================================
/*:
 * @target MV MZ
 * @plugindesc 4-in-1 Universal RPG Maker MV/MZ Toolbox: Visual Key Config, Dialogue BackLog, Map Camera Offset (+ Live Calibration), and Expandable Save Slots (200+) in one unified tabbed window.
 * @author Antigravity
 *
 * @param ---General---
 * @default
 *
 * @param ToggleKeyCode
 * @parent ---General---
 * @text Toggle Toolbox KeyCode
 * @desc KeyCode that opens/closes Universal Toolbox (default: 118 = F7). Ctrl+Shift+K always works as backup.
 * @type number
 * @default 118
 *
 * @param ShowHintBadge
 * @parent ---General---
 * @text Show Startup Hint
 * @desc Briefly show a single unified corner hint when the game starts.
 * @type boolean
 * @default true
 *
 * @param ShowOptionsEntry
 * @parent ---General---
 * @text Show in Options Menu
 * @desc Add a single "Universal Toolbox" entry to the built-in Options menu.
 * @type boolean
 * @default true
 *
 * @param LabelOptionsEntry
 * @parent ---General---
 * @text Options Menu Label
 * @desc Display label in the built-in Options menu.
 * @type string
 * @default 通用工具箱
 *
 * @param ---Key Config---
 * @default
 *
 * @param EnableKeyConfig
 * @parent ---Key Config---
 * @text Enable Key Config
 * @desc Enable the visual keyboard remapper module (Input.keyMapper + Raw DOM remap + WASD preset + custom FF_Key fast-forward).
 * @type boolean
 * @default true
 *
 * @param KC_DefaultFFKeyCode
 * @parent ---Key Config---
 * @text Default Fast-Forward KeyCode
 * @desc Optional default KeyCode bound to FF_Key (0 = unbound by default; e.g. 67 = C, 70 = F). Can always be bound in-game via F7.
 * @type number
 * @min 0
 * @max 255
 * @default 0
 *
 * @param KC_DefaultFFSpeed
 * @parent ---Key Config---
 * @text Default Fast-Forward Speed
 * @desc Default game speed multiplier while holding FF_Key (e.g. 2 = 2x, 3 = 3x, 1.5 = 1.5x).
 * @type number
 * @decimals 2
 * @min 1
 * @max 10
 * @default 3
 *
 * @param KC_MaxFFSpeed
 * @parent ---Key Config---
 * @text Max Fast-Forward Speed
 * @desc Maximum allowed speed multiplier configurable by the player (default: 10).
 * @type number
 * @decimals 2
 * @min 2
 * @max 20
 * @default 10
 *
 * @param KC_FFShowIndicator
 * @parent ---Key Config---
 * @text Show Fast-Forward Indicator
 * @desc Show a subtle corner badge (e.g. ⏩ 3x) while holding FF_Key.
 * @type boolean
 * @default true
 *
 * @param ---BackLog---
 * @default
 *
 * @param EnableBacklog
 * @parent ---BackLog---
 * @text Enable BackLog
 * @desc Enable the in-game dialogue history BackLog module.
 * @type boolean
 * @default true
 *
 * @param BL_HoldTabEnabled
 * @parent ---BackLog---
 * @text Hold Tab Quick Open
 * @desc Allow holding Tab anytime in-game to open the Toolbox directly on the BackLog tab.
 * @type boolean
 * @default true
 *
 * @param BL_HoldDurationMs
 * @parent ---BackLog---
 * @text Tab Hold Duration (ms)
 * @desc How long (in milliseconds) Tab must be held to open BackLog (default: 350). Short taps pass to the game.
 * @type number
 * @min 50
 * @max 5000
 * @default 350
 *
 * @param BL_MaxEntries
 * @parent ---BackLog---
 * @text Max Log Entries
 * @desc Maximum number of dialogue entries kept in memory and DOM (default: 300).
 * @type number
 * @min 10
 * @max 5000
 * @default 300
 *
 * @param BL_ScrollSpeed
 * @parent ---BackLog---
 * @text Keyboard Scroll Speed (px/s)
 * @desc Continuous scroll speed in pixels per second while holding W/S or Up/Down in BackLog (default: 600).
 * @type number
 * @min 100
 * @max 3000
 * @default 600
 *
 * @param BL_RightClickClose
 * @parent ---BackLog---
 * @text Right-Click to Close BackLog
 * @desc Allow right-clicking anywhere on the BackLog tab to close the Toolbox immediately.
 * @type boolean
 * @default true
 *
 * @param ---Camera Offset---
 * @default
 *
 * @param EnableCameraOffset
 * @parent ---Camera Offset---
 * @text Enable Camera Offset
 * @desc Enable map camera center offset (X & Y), automatic edge overscroll, and live in-map calibration HUD.
 * @type boolean
 * @default true
 *
 * @param CO_DefaultOffsetX
 * @parent ---Camera Offset---
 * @text Default Horizontal Offset (Tiles)
 * @desc Default horizontal camera center offset in tiles. Negative shifts player LEFT (to avoid right-side portraits).
 * @type number
 * @decimals 2
 * @min -8
 * @max 8
 * @default 0
 *
 * @param CO_DefaultOffsetY
 * @parent ---Camera Offset---
 * @text Default Vertical Offset (Tiles)
 * @desc Default vertical camera center offset in tiles. Negative shifts player UP (to avoid bottom UI/portraits).
 * @type number
 * @decimals 2
 * @min -6
 * @max 6
 * @default 0
 *
 * @param CO_DefaultOverscroll
 * @parent ---Camera Offset---
 * @text Default Edge Overscroll
 * @desc Allow scrolling past map edges so map borders and small rooms stay clear of standing portraits.
 * @type boolean
 * @on Auto (自動)
 * @off Off (關閉)
 * @default true
 *
 * @param CO_StepSize
 * @parent ---Camera Offset---
 * @text Adjust Step Size (Tiles)
 * @desc Step size in tiles when adjusting camera offset (hold Shift for half step).
 * @type number
 * @decimals 2
 * @min 0.1
 * @max 2
 * @default 0.5
 *
 * @param CO_MaxOffsetX
 * @parent ---Camera Offset---
 * @text Max Horizontal Offset (Tiles)
 * @desc Maximum absolute horizontal offset allowed (tiles).
 * @type number
 * @decimals 2
 * @min 1
 * @max 16
 * @default 8
 *
 * @param CO_MaxOffsetY
 * @parent ---Camera Offset---
 * @text Max Vertical Offset (Tiles)
 * @desc Maximum absolute vertical offset allowed (tiles).
 * @type number
 * @decimals 2
 * @min 1
 * @max 12
 * @default 6
 *
 * @param CO_ShowVerticalOffset
 * @parent ---Camera Offset---
 * @text Show Vertical Offset Controls
 * @desc Show the Vertical Offset (Up/Down) slider in the Camera Offset tab and Live Calibration HUD.
 * @type boolean
 * @default true
 *
 * @param CO_AutoSaveOnExit
 * @parent ---Camera Offset---
 * @text Auto-Save Camera on Close
 * @desc Automatically save unsaved camera offset changes when closing the Toolbox.
 * @type boolean
 * @default true
 *
 * @param ---Save Slots---
 * @default
 *
 * @param EnableSaveSlots
 * @parent ---Save Slots---
 * @text Enable Save Slots
 * @desc Raise manual save slot limit to 200+ with dynamic expansion and MV globalInfo caching.
 * @type boolean
 * @default true
 *
 * @param SS_DefaultMaxSlots
 * @parent ---Save Slots---
 * @text Default Max Save Slots
 * @desc Default maximum number of manual save slots (File 1..N). Default: 200.
 * @type number
 * @min 20
 * @max 9999
 * @default 200
 *
 * @param SS_ExpandStep
 * @parent ---Save Slots---
 * @text Quick Expand Step (Normal)
 * @desc How many save slots to add without holding Shift (default: 10).
 * @type number
 * @min 1
 * @max 1000
 * @default 10
 *
 * @param SS_ShiftExpandStep
 * @parent ---Save Slots---
 * @text Quick Expand Step (Shift Held)
 * @desc How many save slots to add while holding Shift (default: 50).
 * @type number
 * @min 1
 * @max 5000
 * @default 50
 *
 * @param SS_HardMaxSlots
 * @parent ---Save Slots---
 * @text Maximum Allowed Limit
 * @desc Upper safety ceiling for player-expanded save slots (default: 9999).
 * @type number
 * @min 200
 * @max 99999
 * @default 9999
 *
 * @param SS_AllowDecreaseBelowDefault
 * @parent ---Save Slots---
 * @text Allow Decreasing Below Default
 * @desc Allow lowering the limit below DefaultMaxSlots (never lower than 20 or highest existing save).
 * @type boolean
 * @default false
 *
 * @param SS_ShowFileSceneBar
 * @parent ---Save Slots---
 * @text Show Save/Load Screen Controls
 * @desc Show a compact top-right floating bar on the Save/Load screen for quick expand & opening the Save Slots tab.
 * @type boolean
 * @default true
 *
 * @param SS_EnableMVGlobalInfoCache
 * @parent ---Save Slots---
 * @text Optimize MV Save List Performance
 * @desc Cache DataManager.loadGlobalInfo() in RPG Maker MV so 200+ save slots scroll without lag.
 * @type boolean
 * @default true
 *
 * @help
 * UniversalToolbox.js (4-in-1 Universal RPG Maker MV/MZ Toolbox)
 * ============================================================================
 * Place this plugin at the VERY BOTTOM of js/plugins.js (or Plugin Manager)
 * so it discovers all custom keys, captures final dialogue text, and overrides
 * earlier plugins' camera or save slot limits.
 *
 * Controls & Entry Points:
 *   - Press F7 (or Ctrl+Shift+K) anytime in-game to open/close Universal Toolbox.
 *   - Built-in Options Menu: Select "通用工具箱" to open Universal Toolbox.
 *   - Hold Tab (0.35s) anytime in-game to open directly to the BackLog tab
 *     (scroll with W/S, Up/Down, wheel, or scrollbar; Right-Click to close).
 *   - Save / Load Screen: Use the top-right floating bar to quick-expand
 *     (+10 / Shift +50) or click [調整] to open the Save Slots tab & quick-jump.
 *   - Camera Offset Tab: Adjust X/Y sliders directly or click "進入地圖即時預覽調校"
 *     to launch the draggable corner Live Calibration HUD + alignment guides.
 *
 * Persistence:
 *   - All settings are stored in a single per-game file: save/UniversalToolbox.json
 *     (with localStorage fallback in browser builds; never modifies game saves).
 *   - On first run, automatically imports existing legacy config files
 *     (UniversalKeyConfig.json, UniversalCameraOffset.json, UniversalSaveSlots.json)
 *     if present, without deleting the original files.
 *
 * Example plugins.js entry:
 *   ,{"name":"UniversalToolbox","status":true,"description":"4合1通用工具箱 (F7開啟 / 長按Tab對話紀錄)","parameters":{}}
 */

(function () {
    "use strict";

    var PLUGIN_NAME = "UniversalToolbox";
    var CONFIG_FILENAME = "UniversalToolbox.json";
    var STORAGE_PREFIX = "UniversalToolbox_v1::";
    var SYMBOL_OPTIONS_OPEN = "utbOpen";

    var LEGACY_FILES = {
        keyConfig: { file: "UniversalKeyConfig.json", prefix: "UniversalKeyConfig_v1::" },
        cameraOffset: { file: "UniversalCameraOffset.json", prefix: "UniversalCameraOffset_v1::" },
        saveSlots: { file: "UniversalSaveSlots.json", prefix: "UniversalSaveSlots_v1::" }
    };

    var TAB_KEYCODE = 9;
    var ESC_KEYCODE = 27;
    var FF_ACTION_NAME = "FF_Key";

    //=========================================================================
    // 1. Shared Utilities & Parameter Parsing (Strict ES5)
    //=========================================================================
    function clamp(val, min, max) {
        if (val < min) return min;
        if (val > max) return max;
        return val;
    }

    function roundTo(val, decimals) {
        var factor = Math.pow(10, decimals);
        var rounded = Math.round(val * factor) / factor;
        return rounded === 0 ? 0 : rounded;
    }

    function parseNumberParam(raw, fallback, min, max) {
        if (raw === undefined || raw === null || raw === "") return fallback;
        var n = Number(raw);
        if (isNaN(n)) return fallback;
        if (typeof min === "number" && typeof max === "number") {
            return clamp(n, min, max);
        }
        return n;
    }

    function parseIntParam(raw, fallback, min, max) {
        if (raw === undefined || raw === null || raw === "") return fallback;
        var n = Math.floor(Number(raw));
        if (isNaN(n)) return fallback;
        return clamp(n, min, max);
    }

    function parseBoolParam(raw, fallback) {
        if (raw === undefined || raw === null || raw === "") return fallback;
        return String(raw).toLowerCase() !== "false";
    }

    function parseStringParam(raw, fallback) {
        if (raw === undefined || raw === null || String(raw).trim() === "") return fallback;
        return String(raw);
    }

    function isMZ() {
        try {
            if (typeof Utils !== "undefined" && Utils && Utils.RPGMAKER_NAME) {
                return Utils.RPGMAKER_NAME === "MZ";
            }
            if (
                typeof Window_SavefileList !== "undefined" &&
                Window_SavefileList.prototype &&
                typeof Window_SavefileList.prototype.indexToSavefileId === "function"
            ) {
                return true;
            }
        } catch (e) {
            // Fall through
        }
        return false;
    }

    function createEl(tag, className, text) {
        var el = document.createElement(tag);
        if (className) el.className = className;
        if (text !== undefined && text !== null) el.textContent = text;
        return el;
    }

    function playOkSe() {
        try {
            if (typeof SoundManager !== "undefined" && typeof SoundManager.playOk === "function") {
                SoundManager.playOk();
            }
        } catch (e) {}
    }

    function playCursorSe() {
        try {
            if (typeof SoundManager !== "undefined" && typeof SoundManager.playCursor === "function") {
                SoundManager.playCursor();
            }
        } catch (e) {}
    }

    function playSaveSe() {
        try {
            if (typeof SoundManager !== "undefined") {
                if (typeof SoundManager.playSave === "function") {
                    SoundManager.playSave();
                } else if (typeof SoundManager.playOk === "function") {
                    SoundManager.playOk();
                }
            }
        } catch (e) {}
    }

    function playCancelSe() {
        try {
            if (typeof SoundManager !== "undefined" && typeof SoundManager.playCancel === "function") {
                SoundManager.playCancel();
            }
        } catch (e) {}
    }

    function playBuzzerSe() {
        try {
            if (typeof SoundManager !== "undefined" && typeof SoundManager.playBuzzer === "function") {
                SoundManager.playBuzzer();
            }
        } catch (e) {}
    }

    function clearGameInputs() {
        try {
            if (typeof Input !== "undefined" && typeof Input.clear === "function") {
                Input.clear();
            }
        } catch (e) {}
        try {
            if (typeof TouchInput !== "undefined" && typeof TouchInput.clear === "function") {
                TouchInput.clear();
            }
        } catch (e2) {}
    }

    //-------------------------------------------------------------------------
    // Read Parameters
    //-------------------------------------------------------------------------
    var rawParams = {};
    try {
        if (typeof PluginManager !== "undefined" && PluginManager.parameters) {
            rawParams = PluginManager.parameters(PLUGIN_NAME) || {};
        }
    } catch (e) {
        rawParams = {};
    }

    // General
    var TOGGLE_KEYCODE = parseIntParam(rawParams["ToggleKeyCode"], 118, 1, 255); // 118 = F7
    var SHOW_HINT_BADGE = parseBoolParam(rawParams["ShowHintBadge"], true);
    var SHOW_OPTIONS_ENTRY = parseBoolParam(rawParams["ShowOptionsEntry"], true);
    var LABEL_OPTIONS_ENTRY = parseStringParam(rawParams["LabelOptionsEntry"], "通用工具箱");

    // Module toggles
    var ENABLE_KEYCONFIG = parseBoolParam(rawParams["EnableKeyConfig"], true);
    var ENABLE_BACKLOG = parseBoolParam(rawParams["EnableBacklog"], true);
    var ENABLE_CAMERA = parseBoolParam(rawParams["EnableCameraOffset"], true);
    var ENABLE_SAVESLOTS = parseBoolParam(rawParams["EnableSaveSlots"], true);

    // Key Config / Fast-Forward params
    var KC_DEFAULT_FF_KEYCODE = parseIntParam(rawParams["KC_DefaultFFKeyCode"], 0, 0, 255);
    var KC_MAX_FF_SPEED = roundTo(clamp(parseNumberParam(rawParams["KC_MaxFFSpeed"], 10), 2, 20), 2);
    var KC_DEFAULT_FF_SPEED = roundTo(clamp(parseNumberParam(rawParams["KC_DefaultFFSpeed"], 3), 1, KC_MAX_FF_SPEED), 2);
    var KC_FF_SHOW_INDICATOR = parseBoolParam(rawParams["KC_FFShowIndicator"], true);

    // BackLog params
    var BL_HOLD_TAB_ENABLED = parseBoolParam(rawParams["BL_HoldTabEnabled"], true);
    var BL_HOLD_DURATION_MS = parseNumberParam(rawParams["BL_HoldDurationMs"], 350, 50, 5000);
    var BL_MAX_ENTRIES = Math.floor(parseNumberParam(rawParams["BL_MaxEntries"], 300, 10, 5000));
    var BL_SCROLL_SPEED = parseNumberParam(rawParams["BL_ScrollSpeed"], 600, 100, 3000);
    var BL_RIGHT_CLICK_CLOSE = parseBoolParam(rawParams["BL_RightClickClose"], true);
    var BL_STEP_NUDGE_PX = 48;
    var BL_DEDUP_WINDOW_MS = 300;

    // Camera Offset params
    var CO_MAX_OFFSET_X = Math.max(1, parseNumberParam(rawParams["CO_MaxOffsetX"], 8));
    var CO_MAX_OFFSET_Y = Math.max(1, parseNumberParam(rawParams["CO_MaxOffsetY"], 6));
    var CO_STEP_SIZE = clamp(parseNumberParam(rawParams["CO_StepSize"], 0.5), 0.05, 4);
    var CO_SHOW_VERTICAL_OFFSET = parseBoolParam(rawParams["CO_ShowVerticalOffset"], true);
    var CO_AUTO_SAVE_ON_EXIT = parseBoolParam(rawParams["CO_AutoSaveOnExit"], true);
    var CO_DEFAULTS = {
        offsetX: roundTo(clamp(parseNumberParam(rawParams["CO_DefaultOffsetX"], 0), -CO_MAX_OFFSET_X, CO_MAX_OFFSET_X), 2),
        offsetY: roundTo(clamp(parseNumberParam(rawParams["CO_DefaultOffsetY"], 0), -CO_MAX_OFFSET_Y, CO_MAX_OFFSET_Y), 2),
        overscroll: parseBoolParam(rawParams["CO_DefaultOverscroll"], true)
    };

    // Save Slots params
    var SS_HARD_MAX_SLOTS = parseIntParam(rawParams["SS_HardMaxSlots"], 9999, 200, 99999);
    var SS_DEFAULT_MAX_SLOTS = parseIntParam(rawParams["SS_DefaultMaxSlots"], 200, 20, SS_HARD_MAX_SLOTS);
    var SS_EXPAND_STEP = parseIntParam(rawParams["SS_ExpandStep"], 10, 1, 1000);
    var SS_SHIFT_EXPAND_STEP = parseIntParam(rawParams["SS_ShiftExpandStep"], 50, 1, 5000);
    var SS_ALLOW_DECREASE_BELOW_DEFAULT = parseBoolParam(rawParams["SS_AllowDecreaseBelowDefault"], false);
    var SS_SHOW_FILE_SCENE_BAR = parseBoolParam(rawParams["SS_ShowFileSceneBar"], true);
    var SS_ENABLE_MV_GLOBAL_CACHE = parseBoolParam(rawParams["SS_EnableMVGlobalInfoCache"], true);

    var ENABLED_TABS = [];
    if (ENABLE_KEYCONFIG) ENABLED_TABS.push("keyconfig");
    if (ENABLE_BACKLOG) ENABLED_TABS.push("backlog");
    if (ENABLE_CAMERA) ENABLED_TABS.push("camera");
    if (ENABLE_SAVESLOTS) ENABLED_TABS.push("saveslots");

    if (ENABLED_TABS.length === 0) {
        return;
    }

    //=========================================================================
    // 2. KeyCode <-> Name Table
    //=========================================================================
    var KEYCODE_NAMES = {
        8: "Backspace",
        9: "Tab",
        12: "Clear",
        13: "Enter",
        16: "Shift",
        17: "Ctrl",
        18: "Alt",
        19: "Pause",
        20: "CapsLock",
        27: "Escape",
        32: "Space",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        91: "MetaLeft",
        92: "MetaRight",
        93: "ContextMenu",
        106: "Numpad*",
        107: "Numpad+",
        109: "Numpad-",
        110: "Numpad.",
        111: "Numpad/",
        144: "NumLock",
        145: "ScrollLock",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
    };

    var _ki;
    for (_ki = 48; _ki <= 57; _ki++) {
        KEYCODE_NAMES[_ki] = String(_ki - 48);
    }
    for (_ki = 65; _ki <= 90; _ki++) {
        KEYCODE_NAMES[_ki] = String.fromCharCode(_ki);
    }
    for (_ki = 96; _ki <= 105; _ki++) {
        KEYCODE_NAMES[_ki] = "Numpad" + String(_ki - 96);
    }
    for (_ki = 112; _ki <= 123; _ki++) {
        KEYCODE_NAMES[_ki] = "F" + String(_ki - 111);
    }

    function keyName(code) {
        var n = Number(code);
        return KEYCODE_NAMES[n] || ("Key#" + n);
    }

    //=========================================================================
    // 3. Unified Persistence (save/UniversalToolbox.json + Legacy Migration)
    //=========================================================================
    function getNodeModules() {
        var isNw = false;
        try {
            if (typeof Utils !== "undefined" && typeof Utils.isNwjs === "function") {
                isNw = !!Utils.isNwjs();
            } else if (typeof process === "object" && process && process.versions && process.versions.nw) {
                isNw = true;
            }
        } catch (e) {
            isNw = false;
        }
        if (!isNw || typeof require !== "function") return null;
        try {
            var fs = require("fs");
            var path = require("path");
            if (fs && path && typeof fs.readFileSync === "function" && typeof fs.writeFileSync === "function") {
                return { fs: fs, path: path };
            }
        } catch (e2) {
            // Fall back to localStorage
        }
        return null;
    }

    function ensureDirExists(fs, path, dirPath) {
        if (!dirPath || fs.existsSync(dirPath)) return;
        var parent = path.dirname(dirPath);
        if (parent && parent !== dirPath && !fs.existsSync(parent)) {
            ensureDirExists(fs, path, parent);
        }
        fs.mkdirSync(dirPath);
    }

    function getSaveDirectoryPath() {
        var mods = getNodeModules();
        if (!mods) return null;
        var path = mods.path;
        var saveDir = "";

        try {
            if (typeof StorageManager !== "undefined") {
                if (typeof StorageManager.fileDirectoryPath === "function") {
                    saveDir = StorageManager.fileDirectoryPath();
                } else if (typeof StorageManager.localFileDirectoryPath === "function") {
                    saveDir = StorageManager.localFileDirectoryPath();
                }
            }
        } catch (e) {
            saveDir = "";
        }

        if (!saveDir) {
            try {
                if (typeof process === "object" && process) {
                    if (process.mainModule && process.mainModule.filename) {
                        saveDir = path.join(path.dirname(process.mainModule.filename), "save");
                    } else if (typeof nw !== "undefined" && nw && nw.App && nw.App.startPath) {
                        saveDir = path.join(nw.App.startPath, "save");
                    } else if (typeof process.cwd === "function") {
                        saveDir = path.join(process.cwd(), "save");
                    }
                }
            } catch (e2) {
                saveDir = "";
            }
        }

        return saveDir || null;
    }

    function getFilePathFor(filename) {
        var mods = getNodeModules();
        var saveDir = getSaveDirectoryPath();
        if (!mods || !saveDir) return null;
        return mods.path.join(saveDir, filename);
    }

    function getConfigFilePath() {
        return getFilePathFor(CONFIG_FILENAME);
    }

    function getStorageKeyFor(prefix) {
        var pathPart = "";
        try {
            if (typeof window !== "undefined" && window.location) {
                pathPart = decodeURIComponent(window.location.pathname || "");
            }
        } catch (e) {
            pathPart = (typeof window !== "undefined" && window.location) ? String(window.location.pathname || "") : "";
        }
        var titlePart = (typeof document !== "undefined" && document && document.title) ? String(document.title) : "";
        return prefix + pathPart + (titlePart ? "::" + titlePart : "");
    }

    function readRawJsonStore(filename, storagePrefix) {
        try {
            var raw = null;
            var filePath = getFilePathFor(filename);
            if (filePath) {
                var mods = getNodeModules();
                if (!mods.fs.existsSync(filePath)) return null;
                raw = mods.fs.readFileSync(filePath, "utf8");
            } else if (typeof window !== "undefined" && window.localStorage) {
                raw = window.localStorage.getItem(getStorageKeyFor(storagePrefix));
            }
            if (!raw) return null;
            if (raw.charCodeAt(0) === 0xFEFF) {
                raw = raw.slice(1);
            }
            var parsed = JSON.parse(raw);
            return (parsed && typeof parsed === "object") ? parsed : null;
        } catch (e) {
            return null;
        }
    }

    var unifiedStore = {
        version: 1,
        keyConfig: null,
        fastForward: null,
        cameraOffset: null,
        saveSlots: null
    };
    var storeMigratedFromLegacy = false;

    function writeUnifiedStore() {
        try {
            var hasAny = !!(unifiedStore.keyConfig || unifiedStore.fastForward || unifiedStore.cameraOffset || unifiedStore.saveSlots);
            var filePath = getConfigFilePath();
            if (!hasAny) {
                if (filePath) {
                    var modsDel = getNodeModules();
                    if (modsDel.fs.existsSync(filePath)) {
                        modsDel.fs.unlinkSync(filePath);
                    }
                } else if (typeof window !== "undefined" && window.localStorage) {
                    window.localStorage.removeItem(getStorageKeyFor(STORAGE_PREFIX));
                }
                return true;
            }

            var payload = { version: 1 };
            if (unifiedStore.keyConfig) payload.keyConfig = unifiedStore.keyConfig;
            if (unifiedStore.fastForward) payload.fastForward = unifiedStore.fastForward;
            if (unifiedStore.cameraOffset) payload.cameraOffset = unifiedStore.cameraOffset;
            if (unifiedStore.saveSlots) payload.saveSlots = unifiedStore.saveSlots;

            var json = JSON.stringify(payload, null, 2);
            if (filePath) {
                var mods = getNodeModules();
                ensureDirExists(mods.fs, mods.path, mods.path.dirname(filePath));
                mods.fs.writeFileSync(filePath, json, "utf8");
            } else if (typeof window !== "undefined" && window.localStorage) {
                window.localStorage.setItem(getStorageKeyFor(STORAGE_PREFIX), json);
            }
            return true;
        } catch (e) {
            if (typeof console !== "undefined" && console.warn) {
                console.warn("[UniversalToolbox] Failed to save unified config:", e);
            }
            return false;
        }
    }

    function initUnifiedStore() {
        var existing = readRawJsonStore(CONFIG_FILENAME, STORAGE_PREFIX);
        if (existing) {
            unifiedStore.keyConfig = (existing.keyConfig && typeof existing.keyConfig === "object") ? existing.keyConfig : null;
            unifiedStore.fastForward = (existing.fastForward && typeof existing.fastForward === "object") ? existing.fastForward : null;
            unifiedStore.cameraOffset = (existing.cameraOffset && typeof existing.cameraOffset === "object") ? existing.cameraOffset : null;
            unifiedStore.saveSlots = (existing.saveSlots && typeof existing.saveSlots === "object") ? existing.saveSlots : null;
            return true;
        }

        // Automatic one-time migration from legacy individual plugin config files
        var migrated = false;
        var legacyKc = readRawJsonStore(LEGACY_FILES.keyConfig.file, LEGACY_FILES.keyConfig.prefix);
        if (legacyKc) {
            unifiedStore.keyConfig = {
                keyMapper: legacyKc.keyMapper || null,
                extraActions: Array.isArray(legacyKc.extraActions) ? legacyKc.extraActions : [],
                rawKeyRemaps: legacyKc.rawKeyRemaps || {}
            };
            migrated = true;
        }

        var legacyCo = readRawJsonStore(LEGACY_FILES.cameraOffset.file, LEGACY_FILES.cameraOffset.prefix);
        if (legacyCo) {
            unifiedStore.cameraOffset = {
                offsetX: legacyCo.offsetX,
                offsetY: legacyCo.offsetY,
                overscroll: legacyCo.overscroll
            };
            migrated = true;
        }

        var legacySs = readRawJsonStore(LEGACY_FILES.saveSlots.file, LEGACY_FILES.saveSlots.prefix);
        if (legacySs && typeof legacySs.maxSlots === "number" && !isNaN(legacySs.maxSlots)) {
            unifiedStore.saveSlots = {
                maxSlots: Math.floor(legacySs.maxSlots)
            };
            migrated = true;
        }

        if (migrated) {
            storeMigratedFromLegacy = true;
            writeUnifiedStore();
            return true;
        }
        return false;
    }

    function saveStoreSection(sectionKey, dataObj) {
        unifiedStore[sectionKey] = dataObj;
        return writeUnifiedStore();
    }

    function clearStoreSection(sectionKey) {
        unifiedStore[sectionKey] = null;
        return writeUnifiedStore();
    }

    //=========================================================================
    // 4. Shared UI Shell State & Coordinator Declarations
    //=========================================================================
    var stylesInjected = false;
    var overlayEl = null;
    var toastEl = null;
    var toastTimer = null;
    var tabButtons = {};
    var tabPanes = {};

    var isToolboxOpen = false;
    var activeTab = ENABLED_TABS[0];
    var swallowMouseUntil = 0;
    var shiftKeyDown = false;

    // Cross-module DOM element references for pointer isolation
    var ssBarEl = null;
    var coHudEl = null;

    function isShiftPressed() {
        if (shiftKeyDown) return true;
        try {
            if (typeof Input !== "undefined" && typeof Input.isPressed === "function") {
                return !!Input.isPressed("shift");
            }
        } catch (e) {}
        return false;
    }

    function isEventInsidePluginUi(e) {
        if (!e || !e.target) return false;
        var node = e.target;
        while (node && node !== document && node !== window) {
            if (node === overlayEl || node === ssBarEl || node === coHudEl) return true;
            node = node.parentNode;
        }
        return false;
    }

    function isTypingInField(e) {
        var target = e && e.target;
        var tag = target && target.tagName ? String(target.tagName).toUpperCase() : "";
        return tag === "INPUT" || tag === "TEXTAREA" || !!(target && target.isContentEditable);
    }

    function showToast(msg, durationMs, isWarn) {
        if (!toastEl) return;
        toastEl.textContent = msg;
        toastEl.className = isWarn ? "show warn" : "show";
        if (toastTimer) clearTimeout(toastTimer);
        toastTimer = setTimeout(function () {
            if (toastEl) toastEl.className = "";
            toastTimer = null;
        }, durationMs || 3000);
    }

    function resolveTab(requestedTab) {
        if (requestedTab && ENABLED_TABS.indexOf(requestedTab) !== -1) {
            return requestedTab;
        }
        if (activeTab && ENABLED_TABS.indexOf(activeTab) !== -1) {
            return activeTab;
        }
        return ENABLED_TABS[0];
    }

    //=========================================================================
    // 5. Module 1: Key Config
    //=========================================================================
    var KC_BUILTIN_ORDER = [
        "up", "down", "left", "right",
        "ok", "escape", "cancel", "shift",
        "control", "tab", "pageup", "pagedown",
        "menu", "debug"
    ];

    var KC_ACTION_LABELS = {
        up: "Move Up (上)",
        down: "Move Down (下)",
        left: "Move Left (左)",
        right: "Move Right (右)",
        ok: "Confirm / Interact (確定)",
        escape: "Cancel / Menu (取消/選單)",
        cancel: "Cancel (取消)",
        shift: "Dash / Shift (跑步)",
        control: "Ctrl / Fast-Forward (快進)",
        tab: "Tab (切換/隱藏對話框)",
        pageup: "Page Up / Prev (上一頁)",
        pagedown: "Page Down / Next (下一頁)",
        menu: "Menu (選單)",
        debug: "Debug (除錯)",
        FF_Key: "Fast-Forward Key (自訂快進鍵 — 長按無視事件/轉場條件加速)"
    };

    var kcDefaultKeyMapper = {};
    var kcAppliedSavedMapper = null;
    var kcKnownActions = [];
    var kcRawKeyRemaps = {};
    var kcHasCustomSave = false;
    var kcSubTab = "actions"; // "actions" | "raw"
    var kcCaptureState = null; // { mode: "addActionKey", action } | { mode: "rawFrom" } | { mode: "rawTo", fromCode }
    var kcSyntheticDepth = 0;

    // Fast-Forward (FF_Key) state
    var ffSpeed = KC_DEFAULT_FF_SPEED;
    var ffShowIndicator = KC_FF_SHOW_INDICATOR;
    var ffAccumulator = 0;
    var ffInTick = false;
    var ffActive = false;
    var ffBadgeEl = null;
    var ffBadgeShown = false;
    var ffBadgeLastText = "";

    function ffFormatSpeed(val) {
        var r = roundTo(val, 2);
        return String(r) + "x";
    }

    function ffSaveConfig() {
        return saveStoreSection("fastForward", {
            speed: ffSpeed,
            showIndicator: !!ffShowIndicator
        });
    }

    function ffLoadFromStore() {
        var data = unifiedStore.fastForward;
        if (!data || typeof data !== "object") return false;
        if (typeof data.speed === "number" && !isNaN(data.speed)) {
            ffSpeed = roundTo(clamp(data.speed, 1, KC_MAX_FF_SPEED), 2);
        }
        if (typeof data.showIndicator === "boolean") {
            ffShowIndicator = data.showIndicator;
        }
        return true;
    }

    function ffResetConfig() {
        ffSpeed = KC_DEFAULT_FF_SPEED;
        ffShowIndicator = KC_FF_SHOW_INDICATOR;
        clearStoreSection("fastForward");
        if (ffSpeed <= 1) {
            ffStopImmediate();
        } else if (ffActive) {
            ffUpdateBadge(true);
        }
    }

    function ffSetSpeed(newVal, silent) {
        var num = Number(newVal);
        if (isNaN(num)) return { changed: false, value: ffSpeed };
        var clamped = roundTo(clamp(num, 1, KC_MAX_FF_SPEED), 2);
        var changed = clamped !== ffSpeed;
        ffSpeed = clamped;
        if (ffSpeed <= 1) {
            ffStopImmediate();
        } else if (ffActive) {
            ffUpdateBadge(true);
        }
        ffSaveConfig();
        if (!silent && isToolboxOpen && activeTab === "keyconfig") {
            kcRenderPane();
        }
        return { changed: changed, value: ffSpeed };
    }

    function ffSetShowIndicator(enabled) {
        ffShowIndicator = !!enabled;
        if (!ffShowIndicator) {
            ffUpdateBadge(false);
        } else if (ffActive) {
            ffUpdateBadge(true);
        }
        ffSaveConfig();
    }

    function ffEnsureBadgeEl() {
        if (ffBadgeEl) return ffBadgeEl;
        if (typeof document === "undefined" || !document.body) return null;
        injectStyles();
        ffBadgeEl = createEl("div", "", "");
        ffBadgeEl.id = "utb-ff-badge";
        document.body.appendChild(ffBadgeEl);
        return ffBadgeEl;
    }

    function ffUpdateBadge(show) {
        var wantShow = !!(show && ffShowIndicator && ffSpeed > 1);
        if (!wantShow) {
            if (ffBadgeShown && ffBadgeEl) {
                ffBadgeEl.className = "";
            }
            ffBadgeShown = false;
            return;
        }
        var el = ffEnsureBadgeEl();
        if (!el) return;
        var text = "\u23E9 " + ffFormatSpeed(ffSpeed);
        if (ffBadgeLastText !== text) {
            el.textContent = text;
            ffBadgeLastText = text;
        }
        if (!ffBadgeShown) {
            el.className = "visible";
            ffBadgeShown = true;
        }
    }

    function ffStopImmediate() {
        ffAccumulator = 0;
        if (ffActive || ffBadgeShown) {
            ffActive = false;
            ffUpdateBadge(false);
        }
    }

    function ffShouldAccelerate() {
        if (!ENABLE_KEYCONFIG) return false;
        if (ffSpeed <= 1) return false;
        if (isToolboxOpen || coCalibrationActive) return false;
        if (typeof Input === "undefined" || typeof Input.isPressed !== "function") return false;
        if (!Input.isPressed(FF_ACTION_NAME)) return false;
        if (typeof SceneManager === "undefined" || !SceneManager._scene) return false;
        if (SceneManager._exiting) return false;
        if (typeof Scene_Boot !== "undefined" && SceneManager._scene instanceof Scene_Boot) return false;
        return true;
    }

    function kcEnsureFFAction(applyDefaultBinding) {
        kcAddKnownAction(FF_ACTION_NAME);
        if (applyDefaultBinding && KC_DEFAULT_FF_KEYCODE > 0) {
            var codeStr = String(KC_DEFAULT_FF_KEYCODE);
            if (!(codeStr in kcDefaultKeyMapper)) {
                kcDefaultKeyMapper[codeStr] = FF_ACTION_NAME;
                if (typeof Input !== "undefined" && Input.keyMapper && !Input.keyMapper[KC_DEFAULT_FF_KEYCODE]) {
                    Input.keyMapper[KC_DEFAULT_FF_KEYCODE] = FF_ACTION_NAME;
                }
            }
        }
    }

    function kcCloneMapper(src) {
        var out = {};
        if (!src) return out;
        var keys = Object.keys(src);
        for (var k = 0; k < keys.length; k++) {
            var code = keys[k];
            var val = src[code];
            if (val !== undefined && val !== null && val !== "") {
                out[String(code)] = String(val);
            }
        }
        return out;
    }

    function kcAddKnownAction(action) {
        if (!action || typeof action !== "string") return;
        if (kcKnownActions.indexOf(action) === -1) {
            kcKnownActions.push(action);
        }
    }

    function kcSortKnownActions() {
        kcKnownActions.sort(function (a, b) {
            var ia = KC_BUILTIN_ORDER.indexOf(a);
            var ib = KC_BUILTIN_ORDER.indexOf(b);
            if (ia !== -1 && ib !== -1) return ia - ib;
            if (ia !== -1) return -1;
            if (ib !== -1) return 1;
            return a < b ? -1 : (a > b ? 1 : 0);
        });
    }

    function kcSnapshotCurrentMapperAsDefaults(mergeOnly) {
        if (typeof Input !== "undefined" && Input.keyMapper) {
            var keys = Object.keys(Input.keyMapper);
            for (var k = 0; k < keys.length; k++) {
                var code = String(keys[k]);
                var action = Input.keyMapper[code];
                if (action !== undefined && action !== null && action !== "") {
                    if (!mergeOnly || !(code in kcDefaultKeyMapper)) {
                        kcDefaultKeyMapper[code] = String(action);
                    }
                    kcAddKnownAction(String(action));
                }
            }
        }
        kcEnsureFFAction(true);
        kcSortKnownActions();
    }

    function kcApplyKeyMapper(mapObj) {
        if (typeof Input === "undefined" || !Input.keyMapper) return;
        var existing = Object.keys(Input.keyMapper);
        for (var k = 0; k < existing.length; k++) {
            delete Input.keyMapper[existing[k]];
        }
        var newKeys = Object.keys(mapObj);
        for (var j = 0; j < newKeys.length; j++) {
            var code = newKeys[j];
            var action = mapObj[code];
            if (action !== undefined && action !== null && action !== "") {
                Input.keyMapper[Number(code)] = String(action);
                kcAddKnownAction(String(action));
            }
        }
        kcSortKnownActions();
        if (typeof Input.clear === "function") {
            Input.clear();
        }
    }

    function kcSaveConfig() {
        var data = {
            keyMapper: kcCloneMapper(typeof Input !== "undefined" ? Input.keyMapper : {}),
            extraActions: kcKnownActions.slice(),
            rawKeyRemaps: kcRawKeyRemaps
        };
        kcHasCustomSave = true;
        kcAppliedSavedMapper = kcCloneMapper(data.keyMapper);
        return saveStoreSection("keyConfig", data);
    }

    function kcLoadFromStore() {
        var data = unifiedStore.keyConfig;
        if (!data || typeof data !== "object") return false;
        if (Array.isArray(data.extraActions)) {
            for (var idx = 0; idx < data.extraActions.length; idx++) {
                kcAddKnownAction(data.extraActions[idx]);
            }
        }
        if (data.keyMapper && typeof data.keyMapper === "object") {
            kcApplyKeyMapper(data.keyMapper);
            kcAppliedSavedMapper = kcCloneMapper(data.keyMapper);
            kcHasCustomSave = true;
        }
        if (data.rawKeyRemaps && typeof data.rawKeyRemaps === "object") {
            kcRawKeyRemaps = {};
            var rKeys = Object.keys(data.rawKeyRemaps);
            for (var r = 0; r < rKeys.length; r++) {
                var fk = Number(rKeys[r]);
                var tk = Number(data.rawKeyRemaps[rKeys[r]]);
                if (fk > 0 && tk > 0) {
                    kcRawKeyRemaps[String(fk)] = tk;
                }
            }
            if (Object.keys(kcRawKeyRemaps).length > 0) {
                kcHasCustomSave = true;
            }
        }
        kcEnsureFFAction(false);
        kcSortKnownActions();
        return true;
    }

    function kcClearSavedConfig() {
        clearStoreSection("keyConfig");
        kcHasCustomSave = false;
        kcAppliedSavedMapper = null;
        kcRawKeyRemaps = {};
        kcApplyKeyMapper(kcDefaultKeyMapper);
        kcEnsureFFAction(false);
        kcSortKnownActions();
    }

    function kcGetActionDescription(action) {
        if (KC_ACTION_LABELS[action]) {
            return KC_ACTION_LABELS[action];
        }
        if (action.indexOf("commonKey") === 0) {
            try {
                var tmParams = PluginManager.parameters("TMCommonEventKey");
                if (tmParams && tmParams[action]) {
                    var ceId = Number(tmParams[action]);
                    if (ceId > 0) {
                        var ceName = "";
                        if (typeof $dataCommonEvents !== "undefined" && $dataCommonEvents && $dataCommonEvents[ceId]) {
                            ceName = $dataCommonEvents[ceId].name || "";
                        }
                        return "CommonEvent #" + ceId + (ceName ? ": " + ceName : "");
                    }
                }
            } catch (e) {}
        }
        return "Custom Plugin Action";
    }

    function kcGetKeysForAction(action) {
        var result = [];
        if (typeof Input === "undefined" || !Input.keyMapper) return result;
        var keys = Object.keys(Input.keyMapper);
        for (var k = 0; k < keys.length; k++) {
            if (Input.keyMapper[keys[k]] === action) {
                result.push(Number(keys[k]));
            }
        }
        result.sort(function (a, b) { return a - b; });
        return result;
    }

    function kcIsBuiltinAction(action) {
        return KC_BUILTIN_ORDER.indexOf(action) !== -1;
    }

    function kcApplyWasdPreset() {
        if (typeof Input === "undefined" || !Input.keyMapper) return;
        var targetMap = {
            87: "up",    // W
            65: "left",  // A
            83: "down",  // S
            68: "right"  // D
        };
        var fallbackPool = [
            73, 74, 75, 85, 79, 80, // I, J, K, U, O, P
            72, 78, 77, 86, 66,     // H, N, M, V, B
            49, 50, 51, 52, 53, 54  // 1-6
        ];

        var displaced = [];
        var wasdCodes = [87, 65, 83, 68];
        for (var w = 0; w < wasdCodes.length; w++) {
            var code = wasdCodes[w];
            var curAction = Input.keyMapper[code];
            if (curAction && curAction !== targetMap[code]) {
                var otherKeys = kcGetKeysForAction(curAction).filter(function (c) {
                    return wasdCodes.indexOf(c) === -1;
                });
                if (otherKeys.length === 0) {
                    displaced.push({ action: curAction, oldCode: code });
                }
            }
        }

        for (var w2 = 0; w2 < wasdCodes.length; w2++) {
            var c2 = wasdCodes[w2];
            Input.keyMapper[c2] = targetMap[c2];
        }

        var movedMsgs = [];
        for (var d = 0; d < displaced.length; d++) {
            var item = displaced[d];
            var placed = false;
            for (var p = 0; p < fallbackPool.length; p++) {
                var candidate = fallbackPool[p];
                if (!Input.keyMapper[candidate]) {
                    Input.keyMapper[candidate] = item.action;
                    movedMsgs.push(item.action + ": " + keyName(item.oldCode) + " -> " + keyName(candidate));
                    placed = true;
                    break;
                }
            }
            if (!placed) {
                movedMsgs.push(item.action + ": 未綁定（無空閒備用鍵）");
            }
        }

        kcSaveConfig();
        kcRenderPane();
        playOkSe();
        if (movedMsgs.length > 0) {
            showToast("已套用 WASD！自動遷移衝突鍵：" + movedMsgs.join(" | "), 6000);
        } else {
            showToast("已套用 WASD 移動預設！", 3000);
        }
    }

    function kcDispatchRemappedKeyEvent(origEvent, newKeyCode) {
        var mappedName = keyName(newKeyCode);
        var synthetic;
        try {
            synthetic = new KeyboardEvent(origEvent.type, {
                bubbles: true,
                cancelable: true,
                key: mappedName.length === 1 ? mappedName.toLowerCase() : mappedName,
                code: (newKeyCode >= 65 && newKeyCode <= 90) ? ("Key" + mappedName) : mappedName,
                ctrlKey: origEvent.ctrlKey,
                shiftKey: origEvent.shiftKey,
                altKey: origEvent.altKey,
                metaKey: origEvent.metaKey,
                repeat: origEvent.repeat
            });
        } catch (e) {
            synthetic = document.createEvent("Event");
            synthetic.initEvent(origEvent.type, true, true);
        }

        try {
            Object.defineProperty(synthetic, "keyCode", { get: function () { return newKeyCode; } });
            Object.defineProperty(synthetic, "which", { get: function () { return newKeyCode; } });
        } catch (e2) {}

        kcSyntheticDepth++;
        try {
            (origEvent.target || document).dispatchEvent(synthetic);
        } finally {
            kcSyntheticDepth--;
        }
    }

    function kcHandleCapturedKey(code) {
        if (!kcCaptureState || !code) return;
        var st = kcCaptureState;

        if (st.mode === "addActionKey") {
            kcCaptureState = null;
            if (typeof Input !== "undefined" && Input.keyMapper) {
                var prevAction = Input.keyMapper[code];
                Input.keyMapper[code] = st.action;
                kcSaveConfig();
                kcRenderPane();
                playOkSe();
                if (prevAction && prevAction !== st.action) {
                    showToast("已綁定 [" + keyName(code) + "] 至 " + st.action + "（原屬 " + prevAction + "）", 4000);
                } else {
                    showToast("已綁定 [" + keyName(code) + "] 至 " + st.action, 2500);
                }
            }
            return;
        }

        if (st.mode === "rawFrom") {
            kcCaptureState = { mode: "rawTo", fromCode: code };
            kcRenderPane();
            return;
        }

        if (st.mode === "rawTo") {
            var fromCode = st.fromCode;
            kcCaptureState = null;
            if (fromCode === code) {
                delete kcRawKeyRemaps[String(fromCode)];
                showToast("按下相同按鍵，已取消底層替換。", 2500, true);
            } else {
                kcRawKeyRemaps[String(fromCode)] = code;
                kcSaveConfig();
                playOkSe();
                showToast("已新增底層按鍵替換：[" + keyName(fromCode) + "] -> [" + keyName(code) + "]", 3500);
            }
            kcRenderPane();
        }
    }

    function kcSyncLateActions() {
        if (!kcHasCustomSave) {
            kcSnapshotCurrentMapperAsDefaults(true);
        } else if (typeof Input !== "undefined" && Input.keyMapper) {
            var curKeys = Object.keys(Input.keyMapper);
            for (var k = 0; k < curKeys.length; k++) {
                kcAddKnownAction(Input.keyMapper[curKeys[k]]);
            }
            kcEnsureFFAction(false);
            kcSortKnownActions();
        }
    }

    function kcRenderActionRow(action, isCustom) {
        var row = createEl("div", "utb-kc-row" + (isCustom ? " custom-row" : ""));
        var info = createEl("div", "utb-kc-action-info");
        info.appendChild(createEl("div", "utb-kc-action-name", action));
        info.appendChild(createEl("div", "utb-kc-action-desc", kcGetActionDescription(action)));
        row.appendChild(info);

        var keysWrap = createEl("div", "utb-kc-keys-wrap");
        var boundCodes = kcGetKeysForAction(action);

        if (boundCodes.length === 0) {
            keysWrap.appendChild(createEl("span", "utb-kc-action-desc", "(未綁定) "));
        } else {
            for (var b = 0; b < boundCodes.length; b++) {
                (function (code) {
                    var chip = createEl("span", "utb-kc-chip");
                    chip.appendChild(document.createTextNode(keyName(code)));
                    var del = createEl("span", "utb-kc-chip-del", "×");
                    del.title = "解除綁定 " + keyName(code);
                    del.addEventListener("click", function () {
                        if (typeof Input !== "undefined" && Input.keyMapper) {
                            delete Input.keyMapper[code];
                        }
                        kcSaveConfig();
                        kcRenderPane();
                        playCursorSe();
                        showToast("已從 " + action + " 解除綁定 [" + keyName(code) + "]", 2200);
                    });
                    chip.appendChild(del);
                    keysWrap.appendChild(chip);
                })(boundCodes[b]);
            }
        }

        var addBtn = createEl("button", "utb-btn utb-btn-add", "+ 按鍵");
        addBtn.type = "button";
        addBtn.addEventListener("click", function () {
            kcCaptureState = { mode: "addActionKey", action: action };
            kcRenderPane();
        });
        keysWrap.appendChild(addBtn);

        row.appendChild(keysWrap);
        return row;
    }

    function kcRenderPane() {
        var pane = tabPanes["keyconfig"];
        if (!pane) return;
        pane.innerHTML = "";

        // Sub-tabs + toolbar
        var toolbar = createEl("div", "utb-subtoolbar");
        var subTabsWrap = createEl("div", "utb-subtabs");

        var btnActions = createEl("button", "utb-pill" + (kcSubTab === "actions" ? " active" : ""), "遊戲動作 (Input Actions)");
        btnActions.type = "button";
        btnActions.addEventListener("click", function () {
            kcSubTab = "actions";
            kcCaptureState = null;
            kcRenderPane();
        });

        var rawCount = Object.keys(kcRawKeyRemaps).length;
        var btnRaw = createEl("button", "utb-pill" + (kcSubTab === "raw" ? " active" : ""), "底層按鍵替換 (Raw DOM)" + (rawCount ? " (" + rawCount + ")" : ""));
        btnRaw.type = "button";
        btnRaw.addEventListener("click", function () {
            kcSubTab = "raw";
            kcCaptureState = null;
            kcRenderPane();
        });

        subTabsWrap.appendChild(btnActions);
        subTabsWrap.appendChild(btnRaw);
        toolbar.appendChild(subTabsWrap);

        var toolsRight = createEl("div", "utb-btn-group");
        var wasdBtn = createEl("button", "utb-btn utb-btn-primary", "套用 WASD (自動避開衝突)");
        wasdBtn.type = "button";
        wasdBtn.addEventListener("click", kcApplyWasdPreset);

        var exportBtn = createEl("button", "utb-btn", "匯出 JSON");
        exportBtn.type = "button";
        exportBtn.addEventListener("click", function () {
            var jsonStr = JSON.stringify({
                keyMapper: kcCloneMapper(typeof Input !== "undefined" ? Input.keyMapper : {}),
                rawKeyRemaps: kcRawKeyRemaps,
                fastForward: {
                    speed: ffSpeed,
                    showIndicator: !!ffShowIndicator
                }
            }, null, 2);
            if (typeof window !== "undefined" && typeof window.prompt === "function") {
                window.prompt("複製您的按鍵設定 JSON：", jsonStr);
            }
        });

        var importBtn = createEl("button", "utb-btn", "匯入 JSON");
        importBtn.type = "button";
        importBtn.addEventListener("click", function () {
            if (typeof window === "undefined" || typeof window.prompt !== "function") return;
            var inputStr = window.prompt("貼上匯出的按鍵設定 JSON：");
            if (!inputStr) return;
            try {
                var parsed = JSON.parse(inputStr);
                if (parsed.keyMapper && typeof parsed.keyMapper === "object") {
                    kcApplyKeyMapper(parsed.keyMapper);
                }
                if (parsed.rawKeyRemaps && typeof parsed.rawKeyRemaps === "object") {
                    kcRawKeyRemaps = {};
                    var rk = Object.keys(parsed.rawKeyRemaps);
                    for (var ri = 0; ri < rk.length; ri++) {
                        var fk = Number(rk[ri]);
                        var tk = Number(parsed.rawKeyRemaps[rk[ri]]);
                        if (fk > 0 && tk > 0) kcRawKeyRemaps[String(fk)] = tk;
                    }
                }
                if (parsed.fastForward && typeof parsed.fastForward === "object") {
                    if (typeof parsed.fastForward.speed === "number" && !isNaN(parsed.fastForward.speed)) {
                        ffSpeed = roundTo(clamp(parsed.fastForward.speed, 1, KC_MAX_FF_SPEED), 2);
                    }
                    if (typeof parsed.fastForward.showIndicator === "boolean") {
                        ffShowIndicator = parsed.fastForward.showIndicator;
                    }
                    ffSaveConfig();
                }
                kcEnsureFFAction(false);
                kcSaveConfig();
                kcRenderPane();
                playOkSe();
                showToast("已成功匯入按鍵設定！", 3000);
            } catch (e) {
                playBuzzerSe();
                showToast("JSON 格式錯誤，無法匯入。", 3000, true);
            }
        });

        var resetBtn = createEl("button", "utb-btn utb-btn-danger", "重置按鍵預設");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", function () {
            kcClearSavedConfig();
            kcRenderPane();
            playOkSe();
            showToast("已還原遊戲預設按鍵（不影響鏡頭與存檔設定）。", 3000);
        });

        toolsRight.appendChild(wasdBtn);
        toolsRight.appendChild(exportBtn);
        toolsRight.appendChild(importBtn);
        toolsRight.appendChild(resetBtn);
        toolbar.appendChild(toolsRight);
        pane.appendChild(toolbar);

        // Scrollable body
        var body = createEl("div", "utb-scroll-body");

        if (kcCaptureState) {
            var banner = createEl("div", "utb-kc-capture-banner");
            var msg = "";
            if (kcCaptureState.mode === "addActionKey") {
                msg = "請按下任意鍵以綁定至「" + kcCaptureState.action + "」...";
            } else if (kcCaptureState.mode === "rawFrom") {
                msg = "步驟 1/2：請按下您想實際按下的「實體按鍵」...";
            } else if (kcCaptureState.mode === "rawTo") {
                msg = "步驟 2/2：請按下 [" + keyName(kcCaptureState.fromCode) + "] 要模擬成的「目標按鍵」...";
            }
            banner.appendChild(createEl("span", "", msg));
            var cancelCap = createEl("button", "utb-btn", "取消");
            cancelCap.type = "button";
            cancelCap.addEventListener("click", function () {
                kcCaptureState = null;
                kcRenderPane();
            });
            banner.appendChild(cancelCap);
            body.appendChild(banner);
        }

        if (kcSubTab === "actions") {
            // Dedicated Fast-Forward Key (FF_Key) Card
            var ffCard = createEl("div", "utb-card utb-ff-card");
            var ffHeader = createEl("div", "utb-ff-header");
            ffHeader.appendChild(createEl("div", "utb-section-title", "\u26A1 自訂快進鍵 (FF_Key) — 長按全域加速"));
            var ffSpeedValEl = createEl(
                "span",
                "utb-ff-speed-val",
                ffSpeed <= 1 ? "1x（原速）" : ffFormatSpeed(ffSpeed)
            );
            ffHeader.appendChild(ffSpeedValEl);
            ffCard.appendChild(ffHeader);

            var ffNote = createEl(
                "div",
                "utb-muted-note",
                "按住 FF_Key 立即加速遊戲（無視事件是否執行或場景切換中，自由走動、事件、轉場與戰鬥皆適用），放開立即恢復 1x。"
            );
            ffNote.style.marginBottom = "8px";
            ffCard.appendChild(ffNote);

            ffCard.appendChild(kcRenderActionRow(FF_ACTION_NAME, true));

            // Speed presets + slider + numeric input
            var ffSpeedBlock = createEl("div", "utb-ff-speed-block");
            var ffPresetsRow = createEl("div", "utb-ff-presets");
            ffPresetsRow.appendChild(createEl("span", "utb-ff-label", "加速倍率："));

            var basePresets = [1.5, 2, 3, 4, 5, 8];
            var ffPresets = [];
            for (var fp = 0; fp < basePresets.length; fp++) {
                if (basePresets[fp] <= KC_MAX_FF_SPEED) {
                    ffPresets.push(basePresets[fp]);
                }
            }
            if (KC_DEFAULT_FF_SPEED > 1 && ffPresets.indexOf(KC_DEFAULT_FF_SPEED) === -1) {
                ffPresets.push(KC_DEFAULT_FF_SPEED);
                ffPresets.sort(function (a, b) { return a - b; });
            }

            var ffSlider = createEl("input", "utb-slider");
            ffSlider.type = "range";
            ffSlider.min = "1";
            ffSlider.max = String(KC_MAX_FF_SPEED);
            ffSlider.step = "0.5";
            ffSlider.value = String(ffSpeed);

            var ffNumInput = createEl("input", "utb-input utb-ff-num");
            ffNumInput.type = "number";
            ffNumInput.min = "1";
            ffNumInput.max = String(KC_MAX_FF_SPEED);
            ffNumInput.step = "0.25";
            ffNumInput.value = String(ffSpeed);

            var ffPresetBtns = [];
            function syncFfSpeedControls() {
                ffSpeedValEl.textContent = ffSpeed <= 1 ? "1x（原速）" : ffFormatSpeed(ffSpeed);
                ffSlider.value = String(ffSpeed);
                if (typeof document === "undefined" || document.activeElement !== ffNumInput) {
                    ffNumInput.value = String(ffSpeed);
                }
                for (var bi = 0; bi < ffPresetBtns.length; bi++) {
                    var item = ffPresetBtns[bi];
                    item.btn.className = "utb-btn utb-btn-mini" + (item.val === ffSpeed ? " utb-btn-primary" : "");
                }
            }

            for (var pi = 0; pi < ffPresets.length; pi++) {
                (function (presetVal) {
                    var pBtn = createEl(
                        "button",
                        "utb-btn utb-btn-mini" + (presetVal === ffSpeed ? " utb-btn-primary" : ""),
                        ffFormatSpeed(presetVal)
                    );
                    pBtn.type = "button";
                    pBtn.addEventListener("click", function () {
                        ffSetSpeed(presetVal, true);
                        syncFfSpeedControls();
                        playCursorSe();
                        showToast("已將快進倍率設為 " + ffFormatSpeed(ffSpeed) + " 並自動保存。", 2200);
                    });
                    ffPresetBtns.push({ val: presetVal, btn: pBtn });
                    ffPresetsRow.appendChild(pBtn);
                })(ffPresets[pi]);
            }
            ffSpeedBlock.appendChild(ffPresetsRow);

            var ffSliderRow = createEl("div", "utb-co-slider-wrap");
            ffSliderRow.style.marginTop = "8px";
            ffSlider.addEventListener("input", function () {
                ffSetSpeed(Number(ffSlider.value), true);
                syncFfSpeedControls();
            });
            ffSliderRow.appendChild(ffSlider);
            ffSliderRow.appendChild(ffNumInput);

            function applyFfNumInput() {
                var raw = String(ffNumInput.value || "").trim();
                var parsed = Number(raw);
                if (!raw || isNaN(parsed)) {
                    playBuzzerSe();
                    ffNumInput.value = String(ffSpeed);
                    showToast("請輸入有效的加速倍率（1 ～ " + KC_MAX_FF_SPEED + "）。", 2500, true);
                    return;
                }
                ffSetSpeed(parsed, true);
                ffNumInput.value = String(ffSpeed);
                syncFfSpeedControls();
                playOkSe();
                showToast("已套用自訂快進倍率：" + ffFormatSpeed(ffSpeed) + "。", 2200);
            }

            ffNumInput.addEventListener("keydown", function (e) {
                var keyC = e.keyCode || e.which || 0;
                if (keyC === 13) {
                    e.preventDefault();
                    e.stopPropagation();
                    applyFfNumInput();
                }
            });

            var ffApplyBtn = createEl("button", "utb-btn utb-btn-primary utb-btn-mini", "套用");
            ffApplyBtn.type = "button";
            ffApplyBtn.addEventListener("click", applyFfNumInput);
            ffSliderRow.appendChild(ffApplyBtn);
            ffSpeedBlock.appendChild(ffSliderRow);

            var ffFooterRow = createEl("div", "utb-co-actions");
            ffFooterRow.style.marginTop = "8px";

            var ffIndBtn = createEl(
                "button",
                "utb-btn utb-btn-mini" + (ffShowIndicator ? " utb-btn-active" : ""),
                "角落顯示 \u23E9 倍率提示：" + (ffShowIndicator ? "開啟" : "關閉")
            );
            ffIndBtn.type = "button";
            ffIndBtn.addEventListener("click", function () {
                ffSetShowIndicator(!ffShowIndicator);
                ffIndBtn.textContent = "角落顯示 \u23E9 倍率提示：" + (ffShowIndicator ? "開啟" : "關閉");
                ffIndBtn.className = "utb-btn utb-btn-mini" + (ffShowIndicator ? " utb-btn-active" : "");
                playCursorSe();
            });

            var ffResetBtn = createEl("button", "utb-btn utb-btn-mini", "重置倍率 (預設 " + ffFormatSpeed(KC_DEFAULT_FF_SPEED) + ")");
            ffResetBtn.type = "button";
            ffResetBtn.addEventListener("click", function () {
                ffResetConfig();
                syncFfSpeedControls();
                ffIndBtn.textContent = "角落顯示 \u23E9 倍率提示：" + (ffShowIndicator ? "開啟" : "關閉");
                ffIndBtn.className = "utb-btn utb-btn-mini" + (ffShowIndicator ? " utb-btn-active" : "");
                playOkSe();
                showToast("已還原快進倍率為預設 " + ffFormatSpeed(ffSpeed) + "。", 2200);
            });

            var ffBoundCodes = kcGetKeysForAction(FF_ACTION_NAME);
            var ffBindHintText = ffBoundCodes.length > 0
                ? ("已綁定：" + ffBoundCodes.map(function (c) { return "[" + keyName(c) + "]"; }).join(" / "))
                : "尚未綁定按鍵，請點擊上方「+ 按鍵」設定";
            var ffBindHintEl = createEl("span", "utb-bl-hint", ffBindHintText);
            ffBindHintEl.style.marginLeft = "auto";

            ffFooterRow.appendChild(ffIndBtn);
            ffFooterRow.appendChild(ffResetBtn);
            ffFooterRow.appendChild(ffBindHintEl);
            ffSpeedBlock.appendChild(ffFooterRow);
            ffCard.appendChild(ffSpeedBlock);
            body.appendChild(ffCard);

            var customList = [];
            var builtinList = [];
            for (var idx = 0; idx < kcKnownActions.length; idx++) {
                var act = kcKnownActions[idx];
                if (act === FF_ACTION_NAME) continue;
                if (kcIsBuiltinAction(act)) {
                    builtinList.push(act);
                } else {
                    customList.push(act);
                }
            }

            if (customList.length > 0) {
                body.appendChild(createEl("div", "utb-section-label", "遊戲 / 插件自訂快捷鍵 (" + customList.length + ")"));
                for (var c = 0; c < customList.length; c++) {
                    body.appendChild(kcRenderActionRow(customList[c], true));
                }
            }

            body.appendChild(createEl("div", "utb-section-label", "標準 RPG Maker 動作 (" + builtinList.length + ")"));
            for (var b = 0; b < builtinList.length; b++) {
                body.appendChild(kcRenderActionRow(builtinList[b], false));
            }

            var addBar = createEl("div", "utb-kc-add-bar");
            var input = createEl("input", "utb-input");
            input.type = "text";
            input.placeholder = "手動新增動作名稱（例如 dodge, sprint, commonKeyE）...";
            var addActBtn = createEl("button", "utb-btn", "+ 新增動作");
            addActBtn.type = "button";
            addActBtn.addEventListener("click", function () {
                var name = (input.value || "").trim();
                if (!name) return;
                kcAddKnownAction(name);
                kcSortKnownActions();
                kcSaveConfig();
                kcRenderPane();
                showToast("已新增動作「" + name + "」，請點擊「+ 按鍵」進行綁定。", 3000);
            });
            addBar.appendChild(input);
            addBar.appendChild(addActBtn);
            body.appendChild(addBar);
        } else {
            var note = createEl(
                "div",
                "utb-muted-note",
                "進階底層替換：在插件收到事件前直接攔截實體鍵盤事件。僅建議用於繞過 Input.keyMapper、直接監聽 keydown 的特殊插件。"
            );
            body.appendChild(note);

            var addRawBtn = createEl("button", "utb-btn utb-btn-primary", "+ 新增實體按鍵替換");
            addRawBtn.type = "button";
            addRawBtn.style.marginBottom = "10px";
            addRawBtn.addEventListener("click", function () {
                kcCaptureState = { mode: "rawFrom" };
                kcRenderPane();
            });
            body.appendChild(addRawBtn);

            var rKeys = Object.keys(kcRawKeyRemaps);
            if (rKeys.length === 0) {
                body.appendChild(createEl("div", "utb-muted-note", "目前尚未設定任何底層按鍵替換。"));
            } else {
                for (var i2 = 0; i2 < rKeys.length; i2++) {
                    (function (fk) {
                        var tk = kcRawKeyRemaps[fk];
                        var row = createEl("div", "utb-kc-row custom-row");
                        row.appendChild(createEl(
                            "div",
                            "utb-kc-action-name",
                            "[" + keyName(fk) + "] (" + fk + ")  -->  [" + keyName(tk) + "] (" + tk + ")"
                        ));
                        var delBtn = createEl("button", "utb-btn utb-btn-danger", "移除");
                        delBtn.type = "button";
                        delBtn.addEventListener("click", function () {
                            delete kcRawKeyRemaps[fk];
                            kcSaveConfig();
                            kcRenderPane();
                            showToast("已移除 [" + keyName(fk) + "] 的底層替換。", 2200);
                        });
                        row.appendChild(delBtn);
                        body.appendChild(row);
                    })(rKeys[i2]);
                }
            }
        }

        pane.appendChild(body);
    }

    //=========================================================================
    // 6. Module 2: BackLog
    //=========================================================================
    var blEntries = []; // [{ speaker, text, time }]
    var blListEl = null;
    var blEmptyEl = null;
    var blCountHintEl = null;

    var blTabHoldTimer = null;
    var blTabHoldTriggered = false;
    var blHeldUp = false;
    var blHeldDown = false;
    var blScrollRafId = null;
    var blOpenScrollRafId = null;
    var blLastScrollTime = 0;

    function blGetActorName(n) {
        try {
            if (typeof $gameActors !== "undefined" && $gameActors && typeof $gameActors.actor === "function") {
                var actor = n >= 1 ? $gameActors.actor(n) : null;
                if (actor && typeof actor.name === "function") {
                    return String(actor.name() || "");
                }
            }
        } catch (e) {}
        return "";
    }

    function blGetPartyMemberName(n) {
        try {
            if (typeof $gameParty !== "undefined" && $gameParty && typeof $gameParty.members === "function") {
                var members = $gameParty.members();
                var actor = n >= 1 && members ? members[n - 1] : null;
                if (actor && typeof actor.name === "function") {
                    return String(actor.name() || "");
                }
            }
        } catch (e) {}
        return "";
    }

    function blGetVariableValue(n) {
        try {
            if (typeof $gameVariables !== "undefined" && $gameVariables && typeof $gameVariables.value === "function") {
                var v = $gameVariables.value(n);
                return v === undefined || v === null ? "" : String(v);
            }
        } catch (e) {}
        return "";
    }

    function blGetCurrencyUnit() {
        try {
            if (typeof TextManager !== "undefined" && TextManager && TextManager.currencyUnit) {
                return String(TextManager.currencyUnit);
            }
        } catch (e) {}
        return "";
    }

    function blResolveBasicEscapes(text) {
        if (!text) return "";
        text = text.replace(/\x1bV\[(\d+)\]/gi, function (_, p1) {
            return blGetVariableValue(parseInt(p1, 10));
        });
        text = text.replace(/\x1bV\[(\d+)\]/gi, function (_, p1) {
            return blGetVariableValue(parseInt(p1, 10));
        });
        text = text.replace(/\x1bN\[(\d+)\]/gi, function (_, p1) {
            return blGetActorName(parseInt(p1, 10));
        });
        text = text.replace(/\x1bP\[(\d+)\]/gi, function (_, p1) {
            return blGetPartyMemberName(parseInt(p1, 10));
        });
        text = text.replace(/\x1bG/gi, function () {
            return blGetCurrencyUnit();
        });
        return text;
    }

    function blExtractSpeakerTag(rawText) {
        if (!rawText) return "";
        var m = rawText.match(/(?:\\|\x1b)(?:n|nc|nr|nd|ndc|ndr|name)<([^>]+)>/i);
        if (m && m[1]) return m[1];
        var m2 = rawText.match(/(?:\\|\x1b)name\[([^\]]+)\]/i);
        if (m2 && m2[1]) return m2[1];
        return "";
    }

    function blCleanText(raw, alreadyConverted) {
        if (raw === undefined || raw === null) return "";
        var text = String(raw).replace(/\r\n/g, "\n").replace(/\r/g, "\n");
        var hasLiteralPlaceholder = false;

        if (!alreadyConverted) {
            text = text.replace(/\\/g, "\x1b");
            text = text.replace(/\x1b\x1b/g, "\u0000");
            hasLiteralPlaceholder = true;
        }

        text = blResolveBasicEscapes(text);
        text = text.replace(/\x1b(?:rb|r)\[([^,\]]+),[^\]]*\]/gi, "$1");
        text = text.replace(/\x1b(?:n|nc|nr|nd|ndc|ndr|name)<[^>]*>/gi, "");
        text = text.replace(/\x1bname\[[^\]]*\]/gi, "");
        text = text.replace(/\x1b[A-Za-z_]+(?:\[[^\]]*\]|<[^>]*>)?/g, "");
        text = text.replace(/\x1b[$.|!><^{}\\]/g, "");
        text = text.replace(/\x1b/g, "");

        if (hasLiteralPlaceholder) {
            text = text.replace(/\u0000/g, "\\");
        }

        var lines = text.split("\n");
        for (var i = 0; i < lines.length; i++) {
            lines[i] = lines[i].replace(/[ \t]+$/g, "");
        }
        while (lines.length > 0 && lines[0].trim() === "") lines.shift();
        while (lines.length > 0 && lines[lines.length - 1].trim() === "") lines.pop();

        return lines.join("\n");
    }

    function blDetectSpeaker(msgWindow, rawSpeaker, rawText, prevNameWinText) {
        var candidate = "";
        var alreadyConverted = false;

        if (rawSpeaker && String(rawSpeaker).trim() !== "") {
            candidate = String(rawSpeaker);
        } else if (rawText) {
            candidate = blExtractSpeakerTag(rawText);
        }

        if (!candidate && msgWindow) {
            if (
                msgWindow._nameBoxWindow &&
                msgWindow._nameBoxWindow.visible !== false &&
                typeof msgWindow._nameBoxWindow._name === "string" &&
                msgWindow._nameBoxWindow._name.trim() !== ""
            ) {
                candidate = msgWindow._nameBoxWindow._name;
            } else if (
                msgWindow._nameWindow &&
                msgWindow._nameWindow.visible !== false &&
                !msgWindow._nameWindow._closing &&
                typeof msgWindow._nameWindow._text === "string" &&
                msgWindow._nameWindow._text.trim() !== ""
            ) {
                var isActiveNameWin = !!(
                    msgWindow._nameWindow._opening ||
                    (typeof msgWindow._nameWindow.isOpen === "function" && msgWindow._nameWindow.isOpen()) ||
                    msgWindow._nameWindow._text !== prevNameWinText
                );
                if (isActiveNameWin) {
                    candidate = msgWindow._nameWindow._text;
                    alreadyConverted = candidate.indexOf("\x1b") !== -1;
                }
            }
        }

        if (!candidate) return "";
        return blCleanText(candidate, alreadyConverted).replace(/\n+/g, " ").trim();
    }

    function blCreateEntryEl(entry) {
        var row = createEl("div", "utb-bl-entry");
        if (entry.speaker) {
            row.appendChild(createEl("div", "utb-bl-speaker", entry.speaker));
        }
        row.appendChild(createEl("div", "utb-bl-text", entry.text));
        return row;
    }

    function blUpdateTabBadge() {
        var btn = tabButtons["backlog"];
        if (btn) {
            btn.textContent = "對話紀錄 (" + blEntries.length + ")";
        }
        if (blCountHintEl) {
            blCountHintEl.textContent = "共 " + blEntries.length + " 筆" +
                (BL_RIGHT_CLICK_CLOSE ? " • 右鍵關閉" : "") +
                " • W/S / ↑↓ / 滾輪 / 右側捲軸";
        }
    }

    function blSyncEmptyState() {
        if (!blListEl) return;
        if (blEntries.length === 0) {
            if (!blEmptyEl) {
                blEmptyEl = createEl("div", "utb-bl-empty", "尚無對話紀錄");
                blListEl.appendChild(blEmptyEl);
            }
        } else if (blEmptyEl && blEmptyEl.parentNode === blListEl) {
            blListEl.removeChild(blEmptyEl);
            blEmptyEl = null;
        }
    }

    function blScrollToBottom() {
        if (!blListEl) return;
        blListEl.scrollTop = blListEl.scrollHeight;
    }

    function blCancelOpenScrollRaf() {
        if (blOpenScrollRafId !== null && typeof cancelAnimationFrame === "function") {
            cancelAnimationFrame(blOpenScrollRafId);
        }
        blOpenScrollRafId = null;
    }

    function blNudgeScroll(deltaPx) {
        if (!blListEl) return;
        blCancelOpenScrollRaf();
        var maxScroll = Math.max(0, blListEl.scrollHeight - blListEl.clientHeight);
        blListEl.scrollTop = clamp(blListEl.scrollTop + deltaPx, 0, maxScroll);
    }

    function blGetPageStep() {
        if (!blListEl) return 240;
        return Math.max(120, Math.floor(blListEl.clientHeight * 0.8));
    }

    function blStopScrollLoop() {
        if (blScrollRafId !== null && typeof cancelAnimationFrame === "function") {
            cancelAnimationFrame(blScrollRafId);
        }
        blScrollRafId = null;
        blLastScrollTime = 0;
    }

    function blResetHeldScrollKeys() {
        blHeldUp = false;
        blHeldDown = false;
        blStopScrollLoop();
    }

    function blStepScrollLoop(now) {
        blScrollRafId = null;
        if (!isToolboxOpen || activeTab !== "backlog" || (!blHeldUp && !blHeldDown)) {
            blLastScrollTime = 0;
            return;
        }
        var dt = blLastScrollTime > 0 ? Math.min(0.1, (now - blLastScrollTime) / 1000) : (1 / 60);
        blLastScrollTime = now;

        var dir = 0;
        if (blHeldUp) dir -= 1;
        if (blHeldDown) dir += 1;
        if (dir !== 0) {
            blNudgeScroll(dir * BL_SCROLL_SPEED * dt);
        }
        if (typeof requestAnimationFrame === "function") {
            blScrollRafId = requestAnimationFrame(blStepScrollLoop);
        }
    }

    function blEnsureScrollLoop() {
        if (blScrollRafId !== null || typeof requestAnimationFrame !== "function") return;
        blLastScrollTime = 0;
        blScrollRafId = requestAnimationFrame(blStepScrollLoop);
    }

    function blCheckStopScrollLoop() {
        if (!blHeldUp && !blHeldDown) {
            blStopScrollLoop();
        }
    }

    function blCancelTabHold() {
        if (blTabHoldTimer !== null) {
            clearTimeout(blTabHoldTimer);
            blTabHoldTimer = null;
        }
        blTabHoldTriggered = false;
    }

    function blAddEntry(speaker, text) {
        if (!text) return;
        var now = Date.now();
        if (blEntries.length > 0) {
            var last = blEntries[blEntries.length - 1];
            if (last.speaker === speaker && last.text === text && (now - last.time) < BL_DEDUP_WINDOW_MS) {
                return;
            }
        }

        var entry = {
            speaker: speaker || "",
            text: text,
            time: now
        };
        blEntries.push(entry);

        var trimmed = false;
        while (blEntries.length > BL_MAX_ENTRIES) {
            blEntries.shift();
            trimmed = true;
        }

        if (blListEl) {
            blSyncEmptyState();
            if (trimmed) {
                while (blListEl.children.length >= BL_MAX_ENTRIES && blListEl.firstChild) {
                    blListEl.removeChild(blListEl.firstChild);
                }
            }
            var wasNearBottom = isToolboxOpen && activeTab === "backlog" &&
                (blListEl.scrollHeight - blListEl.scrollTop - blListEl.clientHeight) < 40;
            blListEl.appendChild(blCreateEntryEl(entry));
            blUpdateTabBadge();
            if (wasNearBottom) {
                blScrollToBottom();
            }
        } else {
            blUpdateTabBadge();
        }
    }

    function blClearEntries() {
        blEntries = [];
        if (blListEl) {
            blListEl.innerHTML = "";
            blEmptyEl = null;
            blSyncEmptyState();
        }
        blUpdateTabBadge();
    }

    function blBuildPane(pane) {
        var toolbar = createEl("div", "utb-subtoolbar");
        blCountHintEl = createEl("span", "utb-bl-hint", "");
        toolbar.appendChild(blCountHintEl);

        var btnGroup = createEl("div", "utb-btn-group");
        var bottomBtn = createEl("button", "utb-btn", "捲至最新");
        bottomBtn.type = "button";
        bottomBtn.addEventListener("click", function () {
            blScrollToBottom();
        });
        var clearBtn = createEl("button", "utb-btn utb-btn-danger", "清除紀錄");
        clearBtn.type = "button";
        clearBtn.addEventListener("click", function () {
            blClearEntries();
            playCursorSe();
            showToast("已清除目前記憶體中的對話紀錄。", 2200);
        });
        btnGroup.appendChild(bottomBtn);
        btnGroup.appendChild(clearBtn);
        toolbar.appendChild(btnGroup);
        pane.appendChild(toolbar);

        blListEl = createEl("div", "utb-bl-list");
        blListEl.id = "utb-bl-list";
        blListEl.addEventListener("wheel", blCancelOpenScrollRaf, false);
        blListEl.addEventListener("mousedown", blCancelOpenScrollRaf, false);
        pane.appendChild(blListEl);

        for (var i = 0; i < blEntries.length; i++) {
            blListEl.appendChild(blCreateEntryEl(blEntries[i]));
        }
        blSyncEmptyState();
        blUpdateTabBadge();
    }

    function blOnTabActivated() {
        blSyncEmptyState();
        blUpdateTabBadge();
        blScrollToBottom();
        blCancelOpenScrollRaf();
        if (typeof requestAnimationFrame === "function") {
            blOpenScrollRafId = requestAnimationFrame(function () {
                blOpenScrollRafId = null;
                if (isToolboxOpen && activeTab === "backlog") {
                    blScrollToBottom();
                }
            });
        }
    }

    //=========================================================================
    // 7. Module 3: Camera Offset + Live Map Calibration HUD
    //=========================================================================
    var coState = {
        offsetX: CO_DEFAULTS.offsetX,
        offsetY: CO_DEFAULTS.offsetY,
        overscroll: CO_DEFAULTS.overscroll
    };
    var coIsDirty = false;
    var coHasCustomSave = false;
    var coNeedsRecenter = false;

    var coCalibrationPending = false;
    var coCalibrationActive = false;
    var coCalibrationSnapshot = null;
    var coTestWalkMode = false;
    var coShowGuides = true;
    var coHudCorner = "tl";
    var coHudCustomPos = null;

    var coGuideEl = null;
    var coHudRefs = null;
    var coHudDragCleanup = null;
    var coPaneRefs = null;

    function coIsAtDefaults() {
        return (
            coState.offsetX === CO_DEFAULTS.offsetX &&
            coState.offsetY === CO_DEFAULTS.offsetY &&
            coState.overscroll === CO_DEFAULTS.overscroll
        );
    }

    function coIsEffectivelyInactive() {
        return coState.offsetX === 0 && coState.offsetY === 0;
    }

    function coIsOnMapScene() {
        try {
            return (
                typeof SceneManager !== "undefined" &&
                typeof Scene_Map !== "undefined" &&
                SceneManager._scene instanceof Scene_Map
            );
        } catch (e) {
            return false;
        }
    }

    function coCanLiveCalibrate() {
        try {
            return (
                typeof $gameMap !== "undefined" && $gameMap &&
                typeof $gameMap.mapId === "function" && $gameMap.mapId() > 0 &&
                typeof $gamePlayer !== "undefined" && $gamePlayer &&
                typeof $dataMap !== "undefined" && !!$dataMap &&
                typeof Scene_Map !== "undefined" &&
                typeof SceneManager !== "undefined" &&
                typeof SceneManager.goto === "function"
            );
        } catch (e) {
            return false;
        }
    }

    function coGetAxisPadding(offset, screenTiles) {
        if (!coState.overscroll || offset === 0) {
            return { before: 0, after: 0 };
        }
        var maxTotalPad = Math.max(0, screenTiles - 1);
        var pad = Math.min(Math.abs(offset) * 2, maxTotalPad);
        if (offset < 0) {
            return { before: 0, after: pad };
        }
        return { before: pad, after: 0 };
    }

    function coGetAxisBounds(mapSize, screenTiles, offset) {
        var pad = coGetAxisPadding(offset, screenTiles);
        var minPos = -pad.before;
        var maxPos = mapSize - screenTiles + pad.after;
        if (maxPos <= minPos) {
            return { min: minPos, max: maxPos, fixed: (minPos + maxPos) / 2 };
        }
        return { min: minPos, max: maxPos, fixed: null };
    }

    function coRecenterIfOnMap() {
        try {
            if (
                coIsOnMapScene() &&
                typeof $gamePlayer !== "undefined" && $gamePlayer &&
                typeof $gameMap !== "undefined" && $gameMap &&
                typeof $dataMap !== "undefined" && $dataMap
            ) {
                $gamePlayer.center($gamePlayer._realX, $gamePlayer._realY);
                coNeedsRecenter = false;
                return true;
            }
        } catch (e) {}
        return false;
    }

    function coGetActiveStep() {
        return isShiftPressed() ? roundTo(Math.max(0.05, CO_STEP_SIZE / 2), 2) : CO_STEP_SIZE;
    }

    function coFormatOffsetText(val, negLabel, posLabel) {
        if (val === 0) return "預設 (0)";
        var absText = Math.abs(val).toFixed(Math.abs(val * 100) % 10 === 0 ? 1 : 2);
        return (val < 0 ? negLabel : posLabel) + " " + absText + " 格";
    }

    function coSaveConfig() {
        var ok = saveStoreSection("cameraOffset", {
            offsetX: coState.offsetX,
            offsetY: coState.offsetY,
            overscroll: !!coState.overscroll
        });
        if (ok) {
            coHasCustomSave = true;
            coIsDirty = false;
            coUpdateTabBadge();
            coSyncPaneValues();
        }
        return ok;
    }

    function coLoadFromStore() {
        var data = unifiedStore.cameraOffset;
        if (!data || typeof data !== "object") return false;
        if (typeof data.offsetX === "number" && !isNaN(data.offsetX)) {
            coState.offsetX = roundTo(clamp(data.offsetX, -CO_MAX_OFFSET_X, CO_MAX_OFFSET_X), 2);
        }
        if (typeof data.offsetY === "number" && !isNaN(data.offsetY)) {
            coState.offsetY = roundTo(clamp(data.offsetY, -CO_MAX_OFFSET_Y, CO_MAX_OFFSET_Y), 2);
        }
        if (typeof data.overscroll === "boolean") {
            coState.overscroll = data.overscroll;
        }
        coHasCustomSave = true;
        coIsDirty = false;
        return true;
    }

    function coResetConfig() {
        clearStoreSection("cameraOffset");
        coState.offsetX = CO_DEFAULTS.offsetX;
        coState.offsetY = CO_DEFAULTS.offsetY;
        coState.overscroll = CO_DEFAULTS.overscroll;
        coHasCustomSave = false;
        coIsDirty = false;
        coNeedsRecenter = true;
        coRecenterIfOnMap();
        coUpdateTabBadge();
        coSyncPaneValues();
    }

    function coApplyOffsetChange(axis, newVal) {
        var limit = axis === "x" ? CO_MAX_OFFSET_X : CO_MAX_OFFSET_Y;
        var clamped = roundTo(clamp(newVal, -limit, limit), 2);
        var key = axis === "x" ? "offsetX" : "offsetY";
        if (coState[key] === clamped) return false;
        coState[key] = clamped;
        coIsDirty = true;
        coNeedsRecenter = true;
        coUpdateTabBadge();
        return true;
    }

    function coApplyOverscrollChange(newVal) {
        var boolVal = !!newVal;
        if (coState.overscroll === boolVal) return false;
        coState.overscroll = boolVal;
        coIsDirty = true;
        coNeedsRecenter = true;
        coUpdateTabBadge();
        return true;
    }

    function coUpdateTabBadge() {
        var btn = tabButtons["camera"];
        if (btn) {
            btn.textContent = coIsDirty ? "鏡頭偏移 *" : "鏡頭偏移";
        }
    }

    function coSyncPaneValues() {
        if (!coPaneRefs) return;
        var tw = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.tileWidth === "function") ? $gameMap.tileWidth() : 48;
        var th = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.tileHeight === "function") ? $gameMap.tileHeight() : 48;

        coPaneRefs.valX.textContent = coFormatOffsetText(coState.offsetX, "左", "右") + " (" + Math.round(coState.offsetX * tw) + "px)";
        coPaneRefs.sliderX.value = String(coState.offsetX);

        if (coPaneRefs.valY && coPaneRefs.sliderY) {
            coPaneRefs.valY.textContent = coFormatOffsetText(coState.offsetY, "上", "下") + " (" + Math.round(coState.offsetY * th) + "px)";
            coPaneRefs.sliderY.value = String(coState.offsetY);
        }

        coPaneRefs.overscrollBtn.textContent = "鏡頭邊緣延伸：" + (coState.overscroll ? "自動（避免邊界遮擋）" : "關閉");
        coPaneRefs.overscrollBtn.className = "utb-btn" + (coState.overscroll ? " utb-btn-active" : "");

        var canCal = coCanLiveCalibrate();
        coPaneRefs.liveBtn.disabled = !canCal;
        coPaneRefs.liveBtn.textContent = canCal ? "進入地圖即時預覽調校" : "進入地圖即時預覽調校（限地圖中）";

        var statusText = coIsDirty ? "狀態：有未保存變更*" : (coHasCustomSave ? "狀態：已保存" : "狀態：預設值");
        if (coIsOnMapScene()) {
            statusText += " • 目前在地圖中，拖曳滑桿會即時預覽";
        } else if (canCal) {
            statusText += " • 點擊「即時預覽調校」可跳轉回地圖調整";
        } else {
            statusText += " • 進入地圖後即自動套用";
        }
        coPaneRefs.statusEl.textContent = statusText;
    }

    function coBuildPane(pane) {
        var body = createEl("div", "utb-scroll-body");

        var intro = createEl(
            "div",
            "utb-muted-note",
            "調整地圖鏡頭中心點（例如負值將主角往左/上移，避開右側或下方立繪/UI）。開啟「邊緣延伸」可在地圖邊緣與小房間維持偏移。"
        );
        body.appendChild(intro);

        var card = createEl("div", "utb-card");

        function buildAxisRow(axis, labelText, maxVal) {
            var row = createEl("div", "utb-co-row");
            var head = createEl("div", "utb-co-row-head");
            head.appendChild(createEl("span", "utb-co-label", labelText));
            var valEl = createEl("span", "utb-co-val", "");
            head.appendChild(valEl);
            row.appendChild(head);

            var wrap = createEl("div", "utb-co-slider-wrap");
            var minusBtn = createEl("button", "utb-btn utb-btn-mini", "-");
            minusBtn.type = "button";
            var slider = createEl("input", "utb-slider");
            slider.type = "range";
            slider.min = String(-maxVal);
            slider.max = String(maxVal);
            slider.step = "0.25";
            var plusBtn = createEl("button", "utb-btn utb-btn-mini", "+");
            plusBtn.type = "button";

            minusBtn.addEventListener("click", function () {
                var cur = axis === "x" ? coState.offsetX : coState.offsetY;
                if (coApplyOffsetChange(axis, cur - coGetActiveStep())) {
                    coRecenterIfOnMap();
                    coSyncPaneValues();
                    playCursorSe();
                }
            });
            plusBtn.addEventListener("click", function () {
                var cur = axis === "x" ? coState.offsetX : coState.offsetY;
                if (coApplyOffsetChange(axis, cur + coGetActiveStep())) {
                    coRecenterIfOnMap();
                    coSyncPaneValues();
                    playCursorSe();
                }
            });
            slider.addEventListener("input", function () {
                if (coApplyOffsetChange(axis, Number(slider.value))) {
                    coRecenterIfOnMap();
                    coSyncPaneValues();
                }
            });

            wrap.appendChild(minusBtn);
            wrap.appendChild(slider);
            wrap.appendChild(plusBtn);
            row.appendChild(wrap);
            card.appendChild(row);
            return { valEl: valEl, slider: slider };
        }

        var rowX = buildAxisRow("x", "水平偏移 (負 = 主角左移，正 = 主角右移)", CO_MAX_OFFSET_X);
        var rowY = CO_SHOW_VERTICAL_OFFSET
            ? buildAxisRow("y", "垂直偏移 (負 = 主角上移，正 = 主角下移)", CO_MAX_OFFSET_Y)
            : { valEl: null, slider: null };

        var overscrollRow = createEl("div", "utb-co-actions");
        var overscrollBtn = createEl("button", "utb-btn", "");
        overscrollBtn.type = "button";
        overscrollBtn.addEventListener("click", function () {
            coApplyOverscrollChange(!coState.overscroll);
            coRecenterIfOnMap();
            coSyncPaneValues();
            playCursorSe();
        });
        overscrollRow.appendChild(overscrollBtn);
        card.appendChild(overscrollRow);
        body.appendChild(card);

        // Live preview + Save + Reset actions
        var actionBar = createEl("div", "utb-co-actions");

        var liveBtn = createEl("button", "utb-btn utb-btn-primary utb-btn-lg", "進入地圖即時預覽調校");
        liveBtn.type = "button";
        liveBtn.addEventListener("click", function () {
            if (!coStartLiveCalibration()) {
                playBuzzerSe();
                showToast("目前不在遊戲地圖中，無法啟動即時預覽調校。", 2600, true);
            }
        });

        var saveBtn = createEl("button", "utb-btn", "立即保存鏡頭設置");
        saveBtn.type = "button";
        saveBtn.addEventListener("click", function () {
            coSaveConfig();
            playSaveSe();
            showToast("鏡頭偏移設定已保存至統一設定檔。", 2400);
        });

        var resetBtn = createEl("button", "utb-btn utb-btn-danger", "重置鏡頭 (0, 0)");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", function () {
            coResetConfig();
            playOkSe();
            showToast("已重置鏡頭偏移設定（不影響按鍵與存檔設定）。", 2600);
        });

        actionBar.appendChild(liveBtn);
        actionBar.appendChild(saveBtn);
        actionBar.appendChild(resetBtn);
        body.appendChild(actionBar);

        var statusEl = createEl("div", "utb-muted-note", "");
        statusEl.style.marginTop = "10px";
        body.appendChild(statusEl);

        pane.appendChild(body);

        coPaneRefs = {
            valX: rowX.valEl,
            sliderX: rowX.slider,
            valY: rowY.valEl,
            sliderY: rowY.slider,
            overscrollBtn: overscrollBtn,
            liveBtn: liveBtn,
            statusEl: statusEl
        };
        coSyncPaneValues();
    }

    //-------------------------------------------------------------------------
    // Live Map Calibration Mode (Draggable Corner HUD + Alignment Guides)
    //-------------------------------------------------------------------------
    function coStartLiveCalibration() {
        if (!coCanLiveCalibrate()) return false;

        coCalibrationSnapshot = {
            offsetX: coState.offsetX,
            offsetY: coState.offsetY,
            overscroll: coState.overscroll,
            isDirty: coIsDirty,
            hasCustomSave: coHasCustomSave
        };
        coTestWalkMode = false;
        coNeedsRecenter = true;

        closeToolbox({ skipCameraAutoSave: true });
        playOkSe();

        // Already on Scene_Map -> activate immediately with zero scene reload/flicker
        if (coIsOnMapScene()) {
            coActivateCalibrationOnMap();
            return true;
        }

        coCalibrationPending = true;
        if (typeof SceneManager.clearStack === "function") {
            SceneManager.clearStack();
        }
        SceneManager.goto(Scene_Map);
        return true;
    }

    function coActivateCalibrationOnMap() {
        coCalibrationPending = false;
        coCalibrationActive = true;
        coTestWalkMode = false;
        coRecenterIfOnMap();
        clearGameInputs();
        coCreateCalibrationUi();
        coSyncHudValues();
        coUpdateGuideOverlay();
    }

    function coCommitAndExitCalibration() {
        if (!coCalibrationActive) return;
        if (coIsAtDefaults()) {
            coResetConfig();
        } else {
            coSaveConfig();
        }
        coCalibrationSnapshot = null;
        coCalibrationActive = false;
        coTestWalkMode = false;
        coTeardownCalibrationUi();
        clearGameInputs();
        playSaveSe();
    }

    function coCancelAndExitCalibration() {
        if (!coCalibrationActive) return;
        if (coCalibrationSnapshot) {
            coState.offsetX = coCalibrationSnapshot.offsetX;
            coState.offsetY = coCalibrationSnapshot.offsetY;
            coState.overscroll = coCalibrationSnapshot.overscroll;
            coIsDirty = coCalibrationSnapshot.isDirty;
            coHasCustomSave = coCalibrationSnapshot.hasCustomSave;
            coCalibrationSnapshot = null;
        }
        coCalibrationActive = false;
        coTestWalkMode = false;
        coTeardownCalibrationUi();
        coRecenterIfOnMap();
        coUpdateTabBadge();
        coSyncPaneValues();
        clearGameInputs();
        playCancelSe();
    }

    function coResetPreviewValuesOnly() {
        coState.offsetX = CO_DEFAULTS.offsetX;
        coState.offsetY = CO_DEFAULTS.offsetY;
        coState.overscroll = CO_DEFAULTS.overscroll;
        coIsDirty = true;
        coNeedsRecenter = true;
        coRecenterIfOnMap();
        coUpdateTabBadge();
        coSyncHudValues();
        coUpdateGuideOverlay();
        playOkSe();
    }

    function coToggleTestWalkMode() {
        if (!coCalibrationActive) return;
        coTestWalkMode = !coTestWalkMode;
        clearGameInputs();
        coSyncHudValues();
        playCursorSe();
    }

    function coIsSliderFocusedInHud() {
        try {
            if (!coHudEl || typeof document === "undefined" || !document.activeElement) return false;
            var el = document.activeElement;
            if (!coHudEl.contains(el)) return false;
            var tag = el.tagName ? el.tagName.toUpperCase() : "";
            return tag === "INPUT";
        } catch (e) {
            return false;
        }
    }

    function coUpdateCalibrationInput() {
        if (!coCalibrationActive || typeof Input === "undefined") return;

        if (coTestWalkMode) {
            if (typeof Input.isTriggered === "function" && Input.isTriggered("cancel")) {
                coToggleTestWalkMode();
            }
            return;
        }

        if (coIsSliderFocusedInHud()) return;

        var step = coGetActiveStep();
        var changed = false;

        if (typeof Input.isRepeated === "function") {
            if (Input.isRepeated("left")) {
                changed = coApplyOffsetChange("x", coState.offsetX - step) || changed;
            }
            if (Input.isRepeated("right")) {
                changed = coApplyOffsetChange("x", coState.offsetX + step) || changed;
            }
            if (CO_SHOW_VERTICAL_OFFSET && Input.isRepeated("up")) {
                changed = coApplyOffsetChange("y", coState.offsetY - step) || changed;
            }
            if (CO_SHOW_VERTICAL_OFFSET && Input.isRepeated("down")) {
                changed = coApplyOffsetChange("y", coState.offsetY + step) || changed;
            }
        }

        if (changed) {
            coRecenterIfOnMap();
            coSyncHudValues();
            coUpdateGuideOverlay();
            playCursorSe();
            return;
        }

        if (typeof Input.isTriggered === "function") {
            if (Input.isTriggered("ok")) {
                coCommitAndExitCalibration();
                return;
            }
            if (Input.isTriggered("cancel")) {
                coCancelAndExitCalibration();
            }
        }
    }

    function coApplyHudPosition() {
        if (!coHudEl) return;
        coHudEl.style.top = "";
        coHudEl.style.bottom = "";
        coHudEl.style.left = "";
        coHudEl.style.right = "";

        if (coHudCustomPos) {
            coHudEl.style.left = coHudCustomPos.left + "px";
            coHudEl.style.top = coHudCustomPos.top + "px";
            return;
        }
        if (coHudCorner === "tl") {
            coHudEl.style.top = "12px";
            coHudEl.style.left = "12px";
        } else if (coHudCorner === "bl") {
            coHudEl.style.bottom = "12px";
            coHudEl.style.left = "12px";
        } else if (coHudCorner === "tr") {
            coHudEl.style.top = "12px";
            coHudEl.style.right = "12px";
        } else {
            coHudEl.style.bottom = "12px";
            coHudEl.style.right = "12px";
        }
    }

    function coCycleHudCorner() {
        var order = ["tl", "bl", "tr", "br"];
        var idx = order.indexOf(coHudCorner);
        coHudCorner = order[(idx + 1) % order.length];
        coHudCustomPos = null;
        coApplyHudPosition();
    }

    function coStopHudLeak(e) {
        e.stopPropagation();
        if (e.type === "mousedown" || e.type === "pointerdown" || e.type === "touchstart") {
            try {
                if (typeof TouchInput !== "undefined" && typeof TouchInput.clear === "function") {
                    TouchInput.clear();
                }
            } catch (err) {}
        }
    }

    function coCreateCalibrationUi() {
        if (typeof document === "undefined" || !document.body) return;
        coTeardownCalibrationUi();
        injectStyles();

        coGuideEl = createEl("div");
        coGuideEl.id = "utb-cal-guides";
        var lineV = createEl("div", "utb-guide-line-v");
        var lineH = createEl("div", "utb-guide-line-h");
        var padR = createEl("div", "utb-guide-pad");
        padR.style.borderLeft = "1px dashed rgba(245, 158, 11, 0.85)";
        var padL = createEl("div", "utb-guide-pad");
        padL.style.borderRight = "1px dashed rgba(245, 158, 11, 0.85)";
        var padB = createEl("div", "utb-guide-pad");
        padB.style.borderTop = "1px dashed rgba(245, 158, 11, 0.85)";
        var padT = createEl("div", "utb-guide-pad");
        padT.style.borderBottom = "1px dashed rgba(245, 158, 11, 0.85)";

        coGuideEl.appendChild(padR);
        coGuideEl.appendChild(padL);
        coGuideEl.appendChild(padB);
        coGuideEl.appendChild(padT);
        coGuideEl.appendChild(lineV);
        coGuideEl.appendChild(lineH);
        document.body.appendChild(coGuideEl);

        coHudEl = createEl("div");
        coHudEl.id = "utb-cal-hud";
        var leakEvents = ["mousedown", "mouseup", "pointerdown", "pointerup", "click", "wheel", "touchstart", "contextmenu"];
        for (var i = 0; i < leakEvents.length; i++) {
            coHudEl.addEventListener(leakEvents[i], coStopHudLeak, false);
        }

        var header = createEl("div");
        header.id = "utb-cal-header";
        var title = createEl("div", "", "鏡頭即時預覽調校");
        title.id = "utb-cal-title";
        header.appendChild(title);

        var cornerBtn = createEl("button", "utb-btn utb-btn-mini", "換角");
        cornerBtn.type = "button";
        cornerBtn.title = "切換面板角落位置";
        cornerBtn.addEventListener("click", function () {
            cornerBtn.blur();
            coCycleHudCorner();
        });
        header.appendChild(cornerBtn);
        coHudEl.appendChild(header);

        var dragState = null;
        function onDragMove(ev) {
            if (!dragState || !coHudEl) return;
            var nx = clamp(ev.clientX - dragState.dx, 4, Math.max(4, window.innerWidth - coHudEl.offsetWidth - 4));
            var ny = clamp(ev.clientY - dragState.dy, 4, Math.max(4, window.innerHeight - coHudEl.offsetHeight - 4));
            coHudCustomPos = { left: Math.round(nx), top: Math.round(ny) };
            coApplyHudPosition();
        }
        function onDragEnd() {
            dragState = null;
        }
        header.addEventListener("mousedown", function (ev) {
            if (ev.target === cornerBtn) return;
            var rect = coHudEl.getBoundingClientRect();
            dragState = { dx: ev.clientX - rect.left, dy: ev.clientY - rect.top };
        });
        window.addEventListener("mousemove", onDragMove, false);
        window.addEventListener("mouseup", onDragEnd, false);
        coHudDragCleanup = function () {
            window.removeEventListener("mousemove", onDragMove, false);
            window.removeEventListener("mouseup", onDragEnd, false);
        };

        var body = createEl("div");
        body.id = "utb-cal-body";

        function buildHudAxisRow(axis, labelText, maxVal) {
            var row = createEl("div", "utb-co-row");
            var head = createEl("div", "utb-co-row-head");
            head.appendChild(createEl("span", "utb-co-label", labelText));
            var valEl = createEl("span", "utb-co-val", "");
            head.appendChild(valEl);
            row.appendChild(head);

            var wrap = createEl("div", "utb-co-slider-wrap");
            var minusBtn = createEl("button", "utb-btn utb-btn-mini", "-");
            minusBtn.type = "button";
            var slider = createEl("input", "utb-slider");
            slider.type = "range";
            slider.min = String(-maxVal);
            slider.max = String(maxVal);
            slider.step = "0.25";
            var plusBtn = createEl("button", "utb-btn utb-btn-mini", "+");
            plusBtn.type = "button";

            minusBtn.addEventListener("click", function () {
                minusBtn.blur();
                var cur = axis === "x" ? coState.offsetX : coState.offsetY;
                if (coApplyOffsetChange(axis, cur - coGetActiveStep())) {
                    coRecenterIfOnMap();
                    coSyncHudValues();
                    coUpdateGuideOverlay();
                    playCursorSe();
                }
            });
            plusBtn.addEventListener("click", function () {
                plusBtn.blur();
                var cur = axis === "x" ? coState.offsetX : coState.offsetY;
                if (coApplyOffsetChange(axis, cur + coGetActiveStep())) {
                    coRecenterIfOnMap();
                    coSyncHudValues();
                    coUpdateGuideOverlay();
                    playCursorSe();
                }
            });
            slider.addEventListener("input", function () {
                if (coApplyOffsetChange(axis, Number(slider.value))) {
                    coRecenterIfOnMap();
                    coSyncHudValues();
                    coUpdateGuideOverlay();
                }
            });
            slider.addEventListener("change", function () {
                slider.blur();
            });

            wrap.appendChild(minusBtn);
            wrap.appendChild(slider);
            wrap.appendChild(plusBtn);
            row.appendChild(wrap);
            body.appendChild(row);
            return { valEl: valEl, slider: slider };
        }

        var rowX = buildHudAxisRow("x", "水平偏移 (左 / 右)", CO_MAX_OFFSET_X);
        var rowY = CO_SHOW_VERTICAL_OFFSET
            ? buildHudAxisRow("y", "垂直偏移 (上 / 下)", CO_MAX_OFFSET_Y)
            : { valEl: null, slider: null };

        var toggleRow = createEl("div", "utb-cal-btn-row");

        var overscrollBtn = createEl("button", "utb-btn", "");
        overscrollBtn.type = "button";
        overscrollBtn.addEventListener("click", function () {
            overscrollBtn.blur();
            coApplyOverscrollChange(!coState.overscroll);
            coRecenterIfOnMap();
            coSyncHudValues();
            coUpdateGuideOverlay();
            playCursorSe();
        });

        var guideBtn = createEl("button", "utb-btn", "");
        guideBtn.type = "button";
        guideBtn.addEventListener("click", function () {
            guideBtn.blur();
            coShowGuides = !coShowGuides;
            coSyncHudValues();
            coUpdateGuideOverlay();
            playCursorSe();
        });

        var walkBtn = createEl("button", "utb-btn", "");
        walkBtn.type = "button";
        walkBtn.addEventListener("click", function () {
            walkBtn.blur();
            coToggleTestWalkMode();
        });

        toggleRow.appendChild(overscrollBtn);
        toggleRow.appendChild(guideBtn);
        toggleRow.appendChild(walkBtn);
        body.appendChild(toggleRow);

        var actionRow = createEl("div", "utb-cal-btn-row");

        var saveBtn = createEl("button", "utb-btn utb-btn-primary", "保存並結束");
        saveBtn.type = "button";
        saveBtn.addEventListener("click", function () {
            saveBtn.blur();
            coCommitAndExitCalibration();
        });

        var resetBtn = createEl("button", "utb-btn utb-btn-danger", "重置 (0)");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", function () {
            resetBtn.blur();
            coResetPreviewValuesOnly();
        });

        var cancelBtn = createEl("button", "utb-btn", "取消還原");
        cancelBtn.type = "button";
        cancelBtn.addEventListener("click", function () {
            cancelBtn.blur();
            coCancelAndExitCalibration();
        });

        actionRow.appendChild(saveBtn);
        actionRow.appendChild(resetBtn);
        actionRow.appendChild(cancelBtn);
        body.appendChild(actionRow);

        var hintEl = createEl("div", "utb-cal-hint", "");
        body.appendChild(hintEl);

        coHudEl.appendChild(body);
        document.body.appendChild(coHudEl);
        coApplyHudPosition();

        coHudRefs = {
            valX: rowX.valEl,
            sliderX: rowX.slider,
            valY: rowY.valEl,
            sliderY: rowY.slider,
            overscrollBtn: overscrollBtn,
            guideBtn: guideBtn,
            walkBtn: walkBtn,
            hintEl: hintEl,
            lineV: lineV,
            lineH: lineH,
            padR: padR,
            padL: padL,
            padB: padB,
            padT: padT
        };
    }

    function coSyncHudValues() {
        if (!coHudRefs) return;
        var tw = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.tileWidth === "function") ? $gameMap.tileWidth() : 48;
        var th = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.tileHeight === "function") ? $gameMap.tileHeight() : 48;

        coHudRefs.valX.textContent = coFormatOffsetText(coState.offsetX, "左", "右") + " (" + Math.round(coState.offsetX * tw) + "px)";
        coHudRefs.sliderX.value = String(coState.offsetX);

        if (coHudRefs.valY && coHudRefs.sliderY) {
            coHudRefs.valY.textContent = coFormatOffsetText(coState.offsetY, "上", "下") + " (" + Math.round(coState.offsetY * th) + "px)";
            coHudRefs.sliderY.value = String(coState.offsetY);
        }

        coHudRefs.overscrollBtn.textContent = "邊緣延伸: " + (coState.overscroll ? "自動" : "關閉");
        coHudRefs.overscrollBtn.className = "utb-btn" + (coState.overscroll ? " utb-btn-active" : "");

        coHudRefs.guideBtn.textContent = "輔助線: " + (coShowGuides ? "開" : "關");
        coHudRefs.guideBtn.className = "utb-btn" + (coShowGuides ? " utb-btn-active" : "");

        coHudRefs.walkBtn.textContent = coTestWalkMode ? "結束試走" : "試走測試";
        coHudRefs.walkBtn.className = "utb-btn" + (coTestWalkMode ? " utb-btn-active" : "");

        coHudRefs.hintEl.textContent = coTestWalkMode
            ? "試走中：可自由走動測試地圖邊界與小房間，按 Esc 回到調校。"
            : "方向鍵：即時調校（按住 Shift 微調）• Enter：保存 • Esc：取消";
    }

    function coFindGameCanvas() {
        if (typeof document === "undefined") return null;
        return (
            document.getElementById("GameCanvas") ||
            document.getElementById("gameCanvas") ||
            (typeof document.querySelector === "function" ? document.querySelector("canvas") : null)
        );
    }

    function coUpdateGuideOverlay() {
        if (!coGuideEl || !coHudRefs) return;
        if (!coShowGuides || !coCalibrationActive) {
            coGuideEl.style.display = "none";
            return;
        }
        var canvas = coFindGameCanvas();
        if (!canvas || typeof canvas.getBoundingClientRect !== "function") {
            coGuideEl.style.display = "none";
            return;
        }
        var rect = canvas.getBoundingClientRect();
        if (!rect || rect.width <= 0 || rect.height <= 0) {
            coGuideEl.style.display = "none";
            return;
        }
        if (typeof $gameMap === "undefined" || !$gameMap || typeof $gamePlayer === "undefined" || !$gamePlayer) {
            coGuideEl.style.display = "none";
            return;
        }

        var screenTileX = $gameMap.screenTileX();
        var screenTileY = $gameMap.screenTileY();
        if (screenTileX <= 0 || screenTileY <= 0) {
            coGuideEl.style.display = "none";
            return;
        }

        coGuideEl.style.display = "block";
        coGuideEl.style.left = rect.left + "px";
        coGuideEl.style.top = rect.top + "px";
        coGuideEl.style.width = rect.width + "px";
        coGuideEl.style.height = rect.height + "px";

        var cxRatio = clamp(($gamePlayer.centerX() + 0.5) / screenTileX, 0, 1);
        var cyRatio = clamp(($gamePlayer.centerY() + 0.5) / screenTileY, 0, 1);
        coHudRefs.lineV.style.left = (cxRatio * 100).toFixed(3) + "%";
        coHudRefs.lineH.style.top = (cyRatio * 100).toFixed(3) + "%";

        var padH = coGetAxisPadding(coState.offsetX, screenTileX);
        var padV = coGetAxisPadding(coState.offsetY, screenTileY);

        if (padH.after > 0) {
            coHudRefs.padR.style.display = "block";
            coHudRefs.padR.style.top = "0";
            coHudRefs.padR.style.bottom = "0";
            coHudRefs.padR.style.right = "0";
            coHudRefs.padR.style.width = ((padH.after / screenTileX) * 100).toFixed(3) + "%";
        } else {
            coHudRefs.padR.style.display = "none";
        }

        if (padH.before > 0) {
            coHudRefs.padL.style.display = "block";
            coHudRefs.padL.style.top = "0";
            coHudRefs.padL.style.bottom = "0";
            coHudRefs.padL.style.left = "0";
            coHudRefs.padL.style.width = ((padH.before / screenTileX) * 100).toFixed(3) + "%";
        } else {
            coHudRefs.padL.style.display = "none";
        }

        if (padV.after > 0) {
            coHudRefs.padB.style.display = "block";
            coHudRefs.padB.style.left = "0";
            coHudRefs.padB.style.right = "0";
            coHudRefs.padB.style.bottom = "0";
            coHudRefs.padB.style.height = ((padV.after / screenTileY) * 100).toFixed(3) + "%";
        } else {
            coHudRefs.padB.style.display = "none";
        }

        if (padV.before > 0) {
            coHudRefs.padT.style.display = "block";
            coHudRefs.padT.style.left = "0";
            coHudRefs.padT.style.right = "0";
            coHudRefs.padT.style.top = "0";
            coHudRefs.padT.style.height = ((padV.before / screenTileY) * 100).toFixed(3) + "%";
        } else {
            coHudRefs.padT.style.display = "none";
        }
    }

    function coTeardownCalibrationUi() {
        if (coHudDragCleanup) {
            coHudDragCleanup();
            coHudDragCleanup = null;
        }
        if (coHudEl && coHudEl.parentNode) {
            coHudEl.parentNode.removeChild(coHudEl);
        }
        if (coGuideEl && coGuideEl.parentNode) {
            coGuideEl.parentNode.removeChild(coGuideEl);
        }
        coHudEl = null;
        coGuideEl = null;
        coHudRefs = null;
    }

    //=========================================================================
    // 8. Module 4: Save Slots (200+ Expandable + MV Cache + File Scene Bar)
    //=========================================================================
    var _origMaxSavefiles = (
        typeof DataManager !== "undefined" &&
        typeof DataManager.maxSavefiles === "function"
    ) ? DataManager.maxSavefiles : null;

    function ssGetBaseManualLimit() {
        if (!_origMaxSavefiles) return 20;
        try {
            var raw = Math.floor(Number(_origMaxSavefiles.call(DataManager)));
            if (isNaN(raw) || raw < 1) return 20;
            return isMZ() ? Math.max(1, raw - 1) : raw;
        } catch (e) {
            return 20;
        }
    }

    function ssGetDefaultEffectiveLimit() {
        return clamp(Math.max(SS_DEFAULT_MAX_SLOTS, ssGetBaseManualLimit()), 20, SS_HARD_MAX_SLOTS);
    }

    var ssState = {
        maxSlots: ssGetDefaultEffectiveLimit()
    };
    var ssHasCustomSave = false;
    var ssHighestUsedSlot = 0;
    var ssUsedSlotCount = 0;
    var ssMvGlobalInfoCache = null;

    // Floating bar + pane refs
    var ssBarCountEl = null;
    var ssBarQuickBtnEl = null;
    var ssBarToastEl = null;
    var ssBarToastTimer = null;
    var ssIsBarVisible = false;
    var ssPaneRefs = null;

    function ssGetMinAllowedSlots() {
        var floorLimit = SS_ALLOW_DECREASE_BELOW_DEFAULT ? 20 : ssGetDefaultEffectiveLimit();
        return clamp(Math.max(floorLimit, ssHighestUsedSlot), 20, SS_HARD_MAX_SLOTS);
    }

    function ssGetEffectiveMaxSlots() {
        var minSafe = Math.max(ssGetMinAllowedSlots(), ssHighestUsedSlot);
        return clamp(Math.max(ssState.maxSlots, minSafe), 20, SS_HARD_MAX_SLOTS);
    }

    function ssGetEngineMaxSavefiles() {
        var manual = ssGetEffectiveMaxSlots();
        return isMZ() ? (manual + 1) : manual;
    }

    function ssInvalidateMvCache() {
        ssMvGlobalInfoCache = null;
    }

    function ssScanGlobalInfoArray(globalInfo) {
        if (!globalInfo || typeof globalInfo.length !== "number") return;
        var highest = 0;
        var count = 0;
        for (var i = 1; i < globalInfo.length; i++) {
            if (globalInfo[i]) {
                count++;
                highest = i;
            }
        }
        ssHighestUsedSlot = highest;
        ssUsedSlotCount = count;
        if (ssHighestUsedSlot > ssState.maxSlots) {
            ssState.maxSlots = clamp(ssHighestUsedSlot, 20, SS_HARD_MAX_SLOTS);
        }
    }

    function ssRefreshSaveStats() {
        try {
            if (typeof DataManager === "undefined") return;
            if (isMZ()) {
                if (DataManager._globalInfo) {
                    ssScanGlobalInfoArray(DataManager._globalInfo);
                }
            } else if (typeof DataManager.loadGlobalInfo === "function") {
                var info = DataManager.loadGlobalInfo();
                if (info) {
                    ssScanGlobalInfoArray(info);
                }
            }
        } catch (e) {}
    }

    function ssSaveConfig() {
        var ok = saveStoreSection("saveSlots", {
            maxSlots: ssGetEffectiveMaxSlots()
        });
        if (ok) {
            ssHasCustomSave = true;
        }
        return ok;
    }

    function ssLoadFromStore() {
        var data = unifiedStore.saveSlots;
        if (!data || typeof data !== "object") return false;
        if (typeof data.maxSlots === "number" && !isNaN(data.maxSlots)) {
            var loaded = Math.floor(data.maxSlots);
            ssState.maxSlots = clamp(loaded, ssGetMinAllowedSlots(), SS_HARD_MAX_SLOTS);
            ssHasCustomSave = true;
            return true;
        }
        return false;
    }

    function ssGetActiveSavefileLists() {
        var lists = [];
        try {
            if (typeof SceneManager === "undefined" || !SceneManager._scene) return lists;
            var scene = SceneManager._scene;
            if (scene._listWindow) {
                lists.push(scene._listWindow);
            }
            if (scene._windowLayer && scene._windowLayer.children) {
                var children = scene._windowLayer.children;
                for (var i = 0; i < children.length; i++) {
                    var child = children[i];
                    if (typeof Window_SavefileList !== "undefined" && child instanceof Window_SavefileList) {
                        if (lists.indexOf(child) === -1) {
                            lists.push(child);
                        }
                    }
                }
            }
        } catch (e) {}
        return lists;
    }

    function ssRefreshActiveSavefileLists() {
        var lists = ssGetActiveSavefileLists();
        for (var i = 0; i < lists.length; i++) {
            var win = lists[i];
            try {
                var maxItems = (typeof win.maxItems === "function") ? win.maxItems() : 0;
                if (maxItems > 0 && typeof win.index === "function" && win.index() >= maxItems) {
                    if (typeof win.select === "function") {
                        win.select(maxItems - 1);
                    }
                }
                if (typeof win.topRow === "function" && typeof win.maxTopRow === "function" && typeof win.setTopRow === "function") {
                    var maxTop = win.maxTopRow();
                    if (win.topRow() > maxTop) {
                        win.setTopRow(maxTop);
                    }
                }
                if (typeof win.scrollY === "function" && typeof win.maxScrollY === "function" && typeof win.scrollTo === "function") {
                    var maxScrollY = win.maxScrollY();
                    if (win.scrollY() > maxScrollY) {
                        win.scrollTo(typeof win.scrollX === "function" ? win.scrollX() : 0, maxScrollY);
                    }
                }
                if (typeof win.refresh === "function") win.refresh();
                if (typeof win.ensureCursorVisible === "function") win.ensureCursorVisible(false);
                if (typeof win.updateArrows === "function") win.updateArrows();
            } catch (e) {}
        }
    }

    function ssJumpToSlot(slotId) {
        var maxSlots = ssGetEffectiveMaxSlots();
        var targetSlot = clamp(Math.floor(Number(slotId) || 1), 1, maxSlots);
        var lists = ssGetActiveSavefileLists();
        if (lists.length === 0) return false;

        var jumped = false;
        for (var i = 0; i < lists.length; i++) {
            var win = lists[i];
            try {
                var maxItems = (typeof win.maxItems === "function") ? win.maxItems() : 0;
                if (maxItems <= 0) continue;
                var idx = (typeof win.savefileIdToIndex === "function")
                    ? win.savefileIdToIndex(targetSlot)
                    : (targetSlot - 1);
                idx = clamp(idx, 0, maxItems - 1);
                if (typeof win.select === "function") win.select(idx);
                if (typeof win.setTopRow === "function") {
                    win.setTopRow(Math.max(0, idx - 2));
                } else if (
                    typeof win.scrollTo === "function" &&
                    typeof win.itemHeight === "function" &&
                    typeof win.maxScrollY === "function"
                ) {
                    var targetY = clamp(Math.max(0, idx - 2) * win.itemHeight(), 0, win.maxScrollY());
                    win.scrollTo(typeof win.scrollX === "function" ? win.scrollX() : 0, targetY);
                }
                if (typeof win.ensureCursorVisible === "function") win.ensureCursorVisible(false);
                if (typeof win.refresh === "function") win.refresh();
                if (typeof win.updateArrows === "function") win.updateArrows();
                jumped = true;
            } catch (e) {}
        }
        return jumped;
    }

    function ssSetMaxSlots(newLimit, options) {
        options = options || {};
        ssRefreshSaveStats();

        var parsed = Math.floor(Number(newLimit));
        if (isNaN(parsed)) {
            return { changed: false, value: ssGetEffectiveMaxSlots(), reason: "invalid" };
        }

        var minAllowed = ssGetMinAllowedSlots();
        var clamped = clamp(parsed, minAllowed, SS_HARD_MAX_SLOTS);
        var prev = ssGetEffectiveMaxSlots();
        ssState.maxSlots = clamped;

        if (options.save !== false) {
            ssSaveConfig();
        }
        ssInvalidateMvCache();
        ssRefreshActiveSavefileLists();
        ssUpdateUiValues();

        var reason = "";
        if (parsed < minAllowed) {
            reason = (ssHighestUsedSlot >= minAllowed) ? "clamped_used" : "clamped_min";
        } else if (parsed > SS_HARD_MAX_SLOTS) {
            reason = "clamped_max";
        }

        return {
            changed: clamped !== prev,
            previous: prev,
            value: clamped,
            clamped: clamped !== parsed,
            reason: reason
        };
    }

    function ssIncreaseMaxSlots(delta) {
        var step = (typeof delta === "number" && !isNaN(delta)) ? Math.floor(delta) : SS_EXPAND_STEP;
        return ssSetMaxSlots(ssGetEffectiveMaxSlots() + step);
    }

    function ssResetMaxSlots() {
        ssRefreshSaveStats();
        clearStoreSection("saveSlots");
        ssHasCustomSave = false;
        var prev = ssGetEffectiveMaxSlots();
        var target = clamp(Math.max(ssGetDefaultEffectiveLimit(), ssHighestUsedSlot), 20, SS_HARD_MAX_SLOTS);
        ssState.maxSlots = target;
        ssInvalidateMvCache();
        ssRefreshActiveSavefileLists();
        ssUpdateUiValues();
        return {
            changed: target !== prev,
            previous: prev,
            value: target
        };
    }

    function ssUpdateQuickBtnLabel() {
        if (!ssBarQuickBtnEl) return;
        var step = isShiftPressed() ? SS_SHIFT_EXPAND_STEP : SS_EXPAND_STEP;
        ssBarQuickBtnEl.textContent = "+" + step;
        ssBarQuickBtnEl.title =
            "點擊增加 " + SS_EXPAND_STEP + " 格（按住 Shift 點擊增加 " + SS_SHIFT_EXPAND_STEP + " 格）";
    }

    function ssShowBarToast(msg) {
        if (!ssBarToastEl) return;
        ssBarToastEl.textContent = msg;
        ssBarToastEl.className = "show";
        if (ssBarToastTimer) clearTimeout(ssBarToastTimer);
        ssBarToastTimer = setTimeout(function () {
            if (ssBarToastEl) ssBarToastEl.className = "";
            ssBarToastTimer = null;
        }, 2200);
    }

    function ssUpdateTabBadge() {
        var btn = tabButtons["saveslots"];
        if (btn) {
            btn.textContent = "存檔欄位 (" + ssGetEffectiveMaxSlots() + ")";
        }
    }

    function ssUpdateUiValues() {
        var current = ssGetEffectiveMaxSlots();
        var minAllowed = ssGetMinAllowedSlots();

        ssUpdateTabBadge();

        if (ssBarCountEl) {
            ssBarCountEl.textContent = String(current);
        }

        if (ssPaneRefs) {
            ssPaneRefs.currentEl.textContent = String(current) + " 格";
            ssPaneRefs.usedEl.textContent = String(ssUsedSlotCount) + " 個";
            ssPaneRefs.highestEl.textContent = ssHighestUsedSlot > 0 ? ("#" + String(ssHighestUsedSlot)) : "無";

            ssPaneRefs.limitInput.min = String(minAllowed);
            ssPaneRefs.limitInput.max = String(SS_HARD_MAX_SLOTS);
            if (typeof document === "undefined" || document.activeElement !== ssPaneRefs.limitInput) {
                ssPaneRefs.limitInput.value = String(current);
            }

            ssPaneRefs.rangeHintEl.textContent =
                "可設定範圍：" + minAllowed + " ～ " + SS_HARD_MAX_SLOTS + " 格（自動保護現有存檔" +
                (isMZ() ? "，MZ 自動保留 0 號自動存檔槽" : "") + "）";

            var inFileScene = ssGetActiveSavefileLists().length > 0;
            ssPaneRefs.jumpInput.min = "1";
            ssPaneRefs.jumpInput.max = String(current);
            ssPaneRefs.jumpInput.disabled = !inFileScene;
            ssPaneRefs.jumpBtn.disabled = !inFileScene;
            ssPaneRefs.jumpEndBtn.disabled = !inFileScene;
            ssPaneRefs.jumpHintEl.textContent = inFileScene
                ? "輸入編號可立即捲動存檔清單至該欄位。"
                : "需在「存檔 / 讀檔」畫面中才可使用快速跳轉功能。";
        }
    }

    function ssApplyCustomLimitFromInput() {
        if (!ssPaneRefs) return;
        var raw = String(ssPaneRefs.limitInput.value || "").trim();
        var val = Math.floor(Number(raw));
        if (!raw || isNaN(val)) {
            playBuzzerSe();
            showToast("請輸入有效的存檔上限數字。", 2600, true);
            return;
        }
        var res = ssSetMaxSlots(val);
        ssPaneRefs.limitInput.value = String(res.value);
        if (res.changed) {
            playOkSe();
            if (res.reason === "clamped_used") {
                showToast("已更新為 " + res.value + " 格（不可低於最高存檔 #" + ssHighestUsedSlot + "）。", 3200, true);
            } else if (res.reason === "clamped_min") {
                showToast("已更新為 " + res.value + " 格（已達最低下限）。", 3000, true);
            } else if (res.reason === "clamped_max") {
                showToast("已更新為 " + res.value + " 格（已達最高上限）。", 3000, true);
            } else {
                showToast("存檔上限已更新為 " + res.value + " 格並自動保存。", 2800);
            }
        } else {
            if (res.reason === "clamped_used") {
                playBuzzerSe();
                showToast("無法小於目前最高存檔編號 #" + ssHighestUsedSlot + "。", 3000, true);
            } else if (res.reason === "clamped_min") {
                playBuzzerSe();
                showToast("不可低於下限 " + ssGetMinAllowedSlots() + " 格。", 2800, true);
            } else if (res.reason === "clamped_max") {
                playBuzzerSe();
                showToast("已達最大上限 " + SS_HARD_MAX_SLOTS + " 格。", 2800, true);
            } else {
                playCursorSe();
                showToast("目前存檔上限已經是 " + res.value + " 格。", 2200);
            }
        }
    }

    function ssJumpFromInput() {
        if (!ssPaneRefs) return;
        var raw = String(ssPaneRefs.jumpInput.value || "").trim();
        var val = Math.floor(Number(raw));
        if (!raw || isNaN(val)) {
            playBuzzerSe();
            showToast("請輸入要跳轉的欄位編號。", 2500, true);
            return;
        }
        var target = clamp(val, 1, ssGetEffectiveMaxSlots());
        if (ssJumpToSlot(target)) {
            playCursorSe();
            closeToolbox();
            ssShowBarToast("已跳轉至欄位 #" + target);
        } else {
            playBuzzerSe();
            showToast("目前不在存檔列表畫面。", 2500, true);
        }
    }

    function ssEnsureFileSceneBar() {
        if (typeof document === "undefined" || !document.body) return;
        injectStyles();
        if (ssBarEl) return;

        ssBarEl = createEl("div");
        ssBarEl.id = "utb-ss-bar";
        var events = [
            "mousedown", "mouseup", "mousemove",
            "pointerdown", "pointerup",
            "touchstart", "touchmove", "touchend",
            "click", "contextmenu", "wheel"
        ];
        for (var i = 0; i < events.length; i++) {
            ssBarEl.addEventListener(events[i], function (e) { e.stopPropagation(); }, false);
        }

        var lbl = createEl("span", "", "存檔上限:");
        lbl.id = "utb-ss-bar-label";
        ssBarEl.appendChild(lbl);

        ssBarCountEl = createEl("span", "", "");
        ssBarCountEl.id = "utb-ss-bar-count";
        ssBarEl.appendChild(ssBarCountEl);

        var quickBtn = createEl("button", "utb-btn utb-btn-primary", "");
        quickBtn.type = "button";
        ssBarQuickBtnEl = quickBtn;
        ssUpdateQuickBtnLabel();
        quickBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            swallowMouseUntil = Date.now() + 140;
            clearGameInputs();
            var step = (e.shiftKey || isShiftPressed()) ? SS_SHIFT_EXPAND_STEP : SS_EXPAND_STEP;
            var res = ssIncreaseMaxSlots(step);
            if (res.changed) {
                playOkSe();
                ssShowBarToast("存檔上限已擴充至 " + res.value + " 格 (+" + step + ")");
            } else {
                playBuzzerSe();
                ssShowBarToast("已達最大上限 " + SS_HARD_MAX_SLOTS + " 格");
            }
        });
        ssBarEl.appendChild(quickBtn);

        var cfgBtn = createEl("button", "utb-btn", "調整");
        cfgBtn.type = "button";
        cfgBtn.title = "開啟通用工具箱的存檔欄位設定分頁";
        cfgBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            swallowMouseUntil = Date.now() + 140;
            clearGameInputs();
            openToolbox("saveslots");
        });
        ssBarEl.appendChild(cfgBtn);

        document.body.appendChild(ssBarEl);

        ssBarToastEl = createEl("div");
        ssBarToastEl.id = "utb-ss-bar-toast";
        document.body.appendChild(ssBarToastEl);

        ssUpdateUiValues();
    }

    function ssShowFileSceneBar() {
        if (!SS_SHOW_FILE_SCENE_BAR) return;
        ssRefreshSaveStats();
        ssEnsureFileSceneBar();
        ssUpdateUiValues();
        ssIsBarVisible = true;
        if (ssBarEl) ssBarEl.className = "visible";
    }

    function ssHideFileSceneBar() {
        ssIsBarVisible = false;
        if (ssBarEl) ssBarEl.className = "";
        if (ssBarToastEl) ssBarToastEl.className = "";
    }

    function ssBuildPane(pane) {
        var body = createEl("div", "utb-scroll-body");

        // Stats cards
        var statsRow = createEl("div", "utb-ss-stats");

        var card1 = createEl("div", "utb-ss-stat-card");
        card1.appendChild(createEl("div", "utb-ss-stat-label", "目前上限"));
        var currentEl = createEl("div", "utb-ss-stat-val", "");
        card1.appendChild(currentEl);
        statsRow.appendChild(card1);

        var card2 = createEl("div", "utb-ss-stat-card");
        card2.appendChild(createEl("div", "utb-ss-stat-label", "已有存檔"));
        var usedEl = createEl("div", "utb-ss-stat-val", "");
        card2.appendChild(usedEl);
        statsRow.appendChild(card2);

        var card3 = createEl("div", "utb-ss-stat-card");
        card3.appendChild(createEl("div", "utb-ss-stat-label", "最高編號"));
        var highestEl = createEl("div", "utb-ss-stat-val", "");
        card3.appendChild(highestEl);
        statsRow.appendChild(card3);

        body.appendChild(statsRow);

        // Quick expand
        var secQuick = createEl("div", "utb-card");
        secQuick.appendChild(createEl("div", "utb-section-title", "快速增加存檔上限"));
        var quickRow = createEl("div", "utb-ss-quick-row");
        var presets = [10, 50, 100, 200];
        if (presets.indexOf(SS_SHIFT_EXPAND_STEP) === -1) presets.unshift(SS_SHIFT_EXPAND_STEP);
        if (presets.indexOf(SS_EXPAND_STEP) === -1) presets.unshift(SS_EXPAND_STEP);
        presets.sort(function (a, b) { return a - b; });

        for (var p = 0; p < presets.length; p++) {
            (function (delta) {
                var btn = createEl("button", (delta === SS_EXPAND_STEP || delta === SS_SHIFT_EXPAND_STEP) ? "utb-btn utb-btn-primary" : "utb-btn", "+" + delta);
                btn.type = "button";
                btn.addEventListener("click", function () {
                    var res = ssIncreaseMaxSlots(delta);
                    if (ssPaneRefs) ssPaneRefs.limitInput.value = String(res.value);
                    if (res.changed) {
                        playOkSe();
                        showToast("存檔上限已增加至 " + res.value + " 格並自動保存。", 2600);
                    } else {
                        playBuzzerSe();
                        showToast("已達最大上限 " + SS_HARD_MAX_SLOTS + " 格。", 2600, true);
                    }
                });
                quickRow.appendChild(btn);
            })(presets[p]);
        }
        secQuick.appendChild(quickRow);
        body.appendChild(secQuick);

        // Custom limit input
        var secCustom = createEl("div", "utb-card");
        secCustom.appendChild(createEl("div", "utb-section-title", "自訂存檔上限"));
        var customRow = createEl("div", "utb-input-row");
        var limitInput = createEl("input", "utb-input");
        limitInput.type = "number";
        limitInput.step = "1";
        limitInput.addEventListener("keydown", function (e) {
            var code = e.keyCode || e.which || 0;
            if (code === 13) {
                e.preventDefault();
                e.stopPropagation();
                ssApplyCustomLimitFromInput();
            }
        });
        var applyBtn = createEl("button", "utb-btn utb-btn-primary", "套用上限");
        applyBtn.type = "button";
        applyBtn.addEventListener("click", ssApplyCustomLimitFromInput);
        customRow.appendChild(limitInput);
        customRow.appendChild(applyBtn);
        secCustom.appendChild(customRow);

        var rangeHintEl = createEl("div", "utb-muted-note", "");
        rangeHintEl.style.marginTop = "6px";
        rangeHintEl.style.marginBottom = "0";
        secCustom.appendChild(rangeHintEl);
        body.appendChild(secCustom);

        // Quick jump
        var secJump = createEl("div", "utb-card");
        secJump.appendChild(createEl("div", "utb-section-title", "快速跳轉存檔欄位"));
        var jumpRow = createEl("div", "utb-input-row");
        var jumpInput = createEl("input", "utb-input");
        jumpInput.type = "number";
        jumpInput.step = "1";
        jumpInput.placeholder = "輸入欄位編號 (例如 150)";
        jumpInput.addEventListener("keydown", function (e) {
            var code = e.keyCode || e.which || 0;
            if (code === 13) {
                e.preventDefault();
                e.stopPropagation();
                ssJumpFromInput();
            }
        });
        var jumpBtn = createEl("button", "utb-btn", "跳轉");
        jumpBtn.type = "button";
        jumpBtn.addEventListener("click", ssJumpFromInput);

        var jumpEndBtn = createEl("button", "utb-btn", "最尾格");
        jumpEndBtn.type = "button";
        jumpEndBtn.addEventListener("click", function () {
            var last = ssGetEffectiveMaxSlots();
            if (ssJumpToSlot(last)) {
                playCursorSe();
                closeToolbox();
                ssShowBarToast("已跳轉至欄位 #" + last);
            }
        });

        jumpRow.appendChild(jumpInput);
        jumpRow.appendChild(jumpBtn);
        jumpRow.appendChild(jumpEndBtn);
        secJump.appendChild(jumpRow);

        var jumpHintEl = createEl("div", "utb-muted-note", "");
        jumpHintEl.style.marginTop = "6px";
        jumpHintEl.style.marginBottom = "0";
        secJump.appendChild(jumpHintEl);
        body.appendChild(secJump);

        // Reset button
        var footerRow = createEl("div", "utb-co-actions");
        var resetBtn = createEl("button", "utb-btn utb-btn-danger", "重置存檔上限（預設 " + ssGetDefaultEffectiveLimit() + " 格）");
        resetBtn.type = "button";
        resetBtn.addEventListener("click", function () {
            var res = ssResetMaxSlots();
            limitInput.value = String(res.value);
            playOkSe();
            if (ssHighestUsedSlot > ssGetDefaultEffectiveLimit()) {
                showToast("已重置為 " + res.value + " 格（保留現有最高存檔 #" + ssHighestUsedSlot + "）。", 3200, true);
            } else {
                showToast("已重置存檔上限為預設值 " + res.value + " 格（不影響按鍵與鏡頭設定）。", 2800);
            }
        });
        footerRow.appendChild(resetBtn);
        body.appendChild(footerRow);

        pane.appendChild(body);

        ssPaneRefs = {
            currentEl: currentEl,
            usedEl: usedEl,
            highestEl: highestEl,
            limitInput: limitInput,
            rangeHintEl: rangeHintEl,
            jumpInput: jumpInput,
            jumpBtn: jumpBtn,
            jumpEndBtn: jumpEndBtn,
            jumpHintEl: jumpHintEl
        };
        ssUpdateUiValues();
    }

    //=========================================================================
    // 9. Unified Styles & Persistent Tabbed DOM Shell
    //=========================================================================
    function injectStyles() {
        if (stylesInjected || typeof document === "undefined" || !document.head) return;
        stylesInjected = true;

        var css = [
            "/* UniversalToolbox Unified Overlay */",
            "#utb-overlay {",
            "  position: fixed; top: 0; left: 0; right: 0; bottom: 0;",
            "  background: rgba(8, 11, 18, 0.78);",
            "  z-index: 999995; display: none; align-items: center; justify-content: center;",
            "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', 'Meiryo', sans-serif;",
            "  color: #edf1f8; user-select: none; -webkit-user-select: none;",
            "}",
            "#utb-panel {",
            "  width: 820px; max-width: 94vw; height: 82vh; max-height: 88vh;",
            "  background: #161a24; border: 1px solid #30394d; border-radius: 10px;",
            "  box-shadow: 0 20px 54px rgba(0, 0, 0, 0.72);",
            "  display: flex; flex-direction: column; overflow: hidden;",
            "}",
            "#utb-header {",
            "  padding: 13px 18px; background: #1e2433; border-bottom: 1px solid #2c3548;",
            "  display: flex; align-items: center; justify-content: space-between; flex-shrink: 0;",
            "}",
            "#utb-title { font-size: 16px; font-weight: 700; color: #ffffff; }",
            "#utb-subtitle { font-size: 12px; color: #95a4bf; margin-top: 2px; }",
            "#utb-tabs {",
            "  display: flex; flex-wrap: wrap; background: #131720; border-bottom: 1px solid #2c3548;",
            "  padding: 0 14px; flex-shrink: 0;",
            "}",
            ".utb-tab {",
            "  background: transparent; border: none; border-bottom: 2px solid transparent;",
            "  padding: 10px 14px; font-size: 13px; font-weight: 600; color: #95a4bf;",
            "  cursor: pointer; margin-right: 4px; font-family: inherit; outline: none;",
            "}",
            ".utb-tab:hover { color: #dbe6fa; }",
            ".utb-tab.active { color: #67b2ff; border-bottom-color: #67b2ff; }",
            "#utb-panes { flex: 1; display: flex; flex-direction: column; min-height: 0; overflow: hidden; }",
            ".utb-pane { display: none; flex: 1; flex-direction: column; min-height: 0; overflow: hidden; }",
            ".utb-pane.active { display: flex; }",
            ".utb-subtoolbar {",
            "  padding: 9px 16px; background: #191f2b; border-bottom: 1px solid #262e40;",
            "  display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; flex-shrink: 0;",
            "}",
            ".utb-subtabs { display: flex; align-items: center; gap: 6px; }",
            ".utb-pill {",
            "  background: #232b3d; color: #b7c6e0; border: 1px solid #35425e; border-radius: 14px;",
            "  padding: 4px 11px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit;",
            "}",
            ".utb-pill:hover { background: #2d3850; color: #fff; }",
            ".utb-pill.active { background: #2563eb; border-color: #3b82f6; color: #fff; }",
            ".utb-btn-group { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }",
            ".utb-scroll-body { flex: 1; overflow-y: auto; padding: 14px 16px; min-height: 0; }",
            ".utb-section-label {",
            "  font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.06em;",
            "  color: #7d8da8; margin: 12px 0 6px 0;",
            "}",
            ".utb-section-label:first-child { margin-top: 0; }",
            ".utb-section-title { font-size: 13px; font-weight: 700; color: #dce7fa; margin-bottom: 8px; }",
            ".utb-muted-note { font-size: 12px; color: #95a4bf; line-height: 1.5; margin-bottom: 10px; }",
            ".utb-card {",
            "  background: #1b2130; border: 1px solid #293347; border-radius: 8px;",
            "  padding: 12px 14px; margin-bottom: 12px;",
            "}",
            ".utb-btn {",
            "  background: #2a3448; color: #eaf0fa; border: 1px solid #3f4e6b; border-radius: 5px;",
            "  padding: 5px 10px; font-size: 12px; font-weight: 600; cursor: pointer; font-family: inherit;",
            "  white-space: nowrap;",
            "}",
            ".utb-btn:hover { background: #36435e; }",
            ".utb-btn:disabled { opacity: 0.45; cursor: not-allowed; }",
            ".utb-btn-mini { padding: 3px 8px; font-size: 12px; min-width: 26px; }",
            ".utb-btn-lg { padding: 7px 14px; font-size: 13px; }",
            ".utb-btn-primary { background: #2563eb; border-color: #3b82f6; color: #fff; }",
            ".utb-btn-primary:hover { background: #1d4ed8; }",
            ".utb-btn-active { background: #15803d; border-color: #22c55e; color: #fff; }",
            ".utb-btn-active:hover { background: #166534; }",
            ".utb-btn-danger { background: #7f1d1d; border-color: #b91c1c; color: #fecaca; }",
            ".utb-btn-danger:hover { background: #991b1b; }",
            ".utb-btn-add { background: #1e3a2f; border-color: #2f6b52; color: #86efac; padding: 3px 8px; }",
            ".utb-btn-add:hover { background: #254d3d; }",
            ".utb-input {",
            "  background: #10141d; color: #fff; border: 1px solid #3a465f; border-radius: 5px;",
            "  padding: 6px 10px; font-size: 13px; flex: 1; min-width: 0; outline: none; font-family: inherit;",
            "  user-select: text; -webkit-user-select: text;",
            "}",
            ".utb-input:focus { border-color: #67b2ff; }",
            ".utb-input:disabled { opacity: 0.45; }",
            ".utb-input-row { display: flex; align-items: center; gap: 7px; }",
            "#utb-toast {",
            "  padding: 8px 16px; background: #13281f; border-top: 1px solid #245740;",
            "  color: #86efac; font-size: 12px; font-weight: 600; display: none; flex-shrink: 0;",
            "}",
            "#utb-toast.show { display: block; }",
            "#utb-toast.warn { background: #33270f; border-top-color: #855c17; color: #fde047; }",
            "/* Key Config */",
            ".utb-kc-row {",
            "  display: flex; align-items: center; justify-content: space-between;",
            "  padding: 8px 10px; border-radius: 6px; background: #1d2331;",
            "  border: 1px solid #283144; margin-bottom: 6px;",
            "}",
            ".utb-kc-row.custom-row { border-left: 3px solid #f0a848; }",
            ".utb-kc-action-info { min-width: 210px; max-width: 46%; padding-right: 10px; }",
            ".utb-kc-action-name { font-size: 13px; font-weight: 700; color: #fff; font-family: Consolas, monospace; }",
            ".utb-kc-action-desc { font-size: 12px; color: #9eb0cc; margin-top: 2px; word-break: break-word; }",
            ".utb-kc-keys-wrap { display: flex; flex-wrap: wrap; align-items: center; justify-content: flex-end; flex: 1; gap: 4px; }",
            ".utb-kc-chip {",
            "  display: inline-flex; align-items: center; background: #2a3448; color: #eaf2ff;",
            "  border: 1px solid #3f4e6b; border-radius: 5px; padding: 3px 8px; font-size: 12px; font-weight: 600;",
            "}",
            ".utb-kc-chip-del { margin-left: 6px; color: #ff8080; cursor: pointer; font-weight: 700; padding: 0 2px; }",
            ".utb-kc-chip-del:hover { color: #ff4d4d; }",
            ".utb-kc-capture-banner {",
            "  background: #3b2a10; border: 1px solid #d97706; color: #fde68a;",
            "  padding: 10px 14px; border-radius: 6px; margin-bottom: 10px;",
            "  display: flex; align-items: center; justify-content: space-between; font-size: 13px; font-weight: 600;",
            "}",
            ".utb-kc-add-bar { display: flex; align-items: center; gap: 8px; margin-top: 12px; padding-top: 10px; border-top: 1px solid #262e40; }",
            "/* Fast-Forward Key (FF_Key) */",
            ".utb-ff-card { border-color: #36507d; background: #192133; margin-bottom: 14px; }",
            ".utb-ff-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 4px; }",
            ".utb-ff-header .utb-section-title { margin-bottom: 0; color: #93c5fd; }",
            ".utb-ff-speed-val { font-size: 14px; font-weight: 700; color: #fde047; font-family: Consolas, monospace; }",
            ".utb-ff-speed-block { margin-top: 8px; padding-top: 8px; border-top: 1px solid #29354d; }",
            ".utb-ff-presets { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; }",
            ".utb-ff-label { font-size: 12px; font-weight: 600; color: #c7d5ec; margin-right: 2px; }",
            ".utb-ff-num { flex: 0 0 76px; width: 76px; padding: 4px 7px; font-size: 12px; text-align: center; }",
            "#utb-ff-badge {",
            "  position: fixed; top: 12px; right: 14px; z-index: 999985;",
            "  background: rgba(16, 22, 34, 0.86); color: #fde047; border: 1px solid rgba(250, 204, 21, 0.55);",
            "  border-radius: 6px; padding: 4px 10px; font-size: 13px; font-weight: 700;",
            "  font-family: Consolas, -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', sans-serif;",
            "  pointer-events: none; box-shadow: 0 4px 14px rgba(0, 0, 0, 0.45); display: none;",
            "}",
            "#utb-ff-badge.visible { display: block; }",
            "/* BackLog */",
            ".utb-bl-hint { font-size: 12px; color: #96a5bf; }",
            "#utb-bl-list {",
            "  flex: 1; overflow-y: scroll; overflow-x: hidden; padding: 14px 16px;",
            "  user-select: text; -webkit-user-select: text;",
            "  scrollbar-width: auto; scrollbar-color: #5b6d8f #121620;",
            "}",
            "#utb-bl-list::-webkit-scrollbar { width: 14px; }",
            "#utb-bl-list::-webkit-scrollbar-track { background: #121620; border-left: 1px solid #262e40; }",
            "#utb-bl-list::-webkit-scrollbar-thumb { background: #56688a; border-radius: 7px; border: 3px solid #121620; min-height: 36px; }",
            "#utb-bl-list::-webkit-scrollbar-thumb:hover { background: #6f85ad; }",
            ".utb-bl-entry { padding: 10px 14px; margin-bottom: 10px; background: #1d2331; border: 1px solid #293245; border-radius: 6px; line-height: 1.65; }",
            ".utb-bl-entry:last-child { margin-bottom: 0; }",
            ".utb-bl-speaker { font-size: 13px; font-weight: 700; color: #7cc0ff; margin-bottom: 4px; }",
            ".utb-bl-text { font-size: 15px; color: #edf1f8; white-space: pre-wrap; word-break: break-word; }",
            ".utb-bl-empty { text-align: center; color: #8392ad; font-size: 14px; padding: 48px 16px; }",
            "/* Camera Offset */",
            ".utb-co-row { margin-bottom: 12px; }",
            ".utb-co-row:last-child { margin-bottom: 0; }",
            ".utb-co-row-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }",
            ".utb-co-label { color: #c7d5ec; font-size: 13px; font-weight: 600; }",
            ".utb-co-val { color: #7cc4ff; font-size: 13px; font-weight: 700; font-family: Consolas, monospace; }",
            ".utb-co-slider-wrap { display: flex; align-items: center; gap: 6px; }",
            ".utb-slider { flex: 1; cursor: pointer; }",
            ".utb-co-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-top: 8px; }",
            "/* Live Calibration Corner HUD & Guides */",
            "#utb-cal-hud {",
            "  position: fixed; z-index: 999990; width: 296px;",
            "  background: rgba(18, 22, 32, 0.90); color: #eef2fa;",
            "  border: 1px solid rgba(103, 178, 255, 0.45); border-radius: 8px;",
            "  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55);",
            "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', 'Meiryo', sans-serif;",
            "  font-size: 12px; user-select: none; -webkit-user-select: none; overflow: hidden;",
            "}",
            "#utb-cal-header {",
            "  display: flex; align-items: center; justify-content: space-between;",
            "  padding: 7px 10px; background: rgba(30, 38, 54, 0.96);",
            "  border-bottom: 1px solid rgba(255, 255, 255, 0.08); cursor: move;",
            "}",
            "#utb-cal-title { font-weight: 700; font-size: 12px; color: #fff; }",
            "#utb-cal-body { padding: 9px 10px; }",
            ".utb-cal-btn-row { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 4px; margin-top: 7px; }",
            ".utb-cal-hint { margin-top: 6px; padding-top: 6px; border-top: 1px solid rgba(255, 255, 255, 0.08); color: #93a4bf; font-size: 11px; line-height: 1.4; }",
            "#utb-cal-guides { position: fixed; z-index: 999980; pointer-events: none; overflow: hidden; }",
            ".utb-guide-line-v { position: absolute; top: 0; bottom: 0; width: 0; border-left: 1px dashed rgba(96, 200, 255, 0.85); }",
            ".utb-guide-line-h { position: absolute; left: 0; right: 0; height: 0; border-top: 1px dashed rgba(96, 200, 255, 0.85); }",
            ".utb-guide-pad { position: absolute; background: rgba(245, 158, 11, 0.16); box-sizing: border-box; }",
            "/* Save Slots */",
            ".utb-ss-stats { display: flex; gap: 10px; margin-bottom: 12px; }",
            ".utb-ss-stat-card { flex: 1; background: #1b2130; border: 1px solid #293347; border-radius: 8px; padding: 10px; text-align: center; }",
            ".utb-ss-stat-label { font-size: 12px; color: #9bb0cf; margin-bottom: 4px; }",
            ".utb-ss-stat-val { font-size: 18px; font-weight: 700; color: #7cc4ff; }",
            ".utb-ss-quick-row { display: flex; flex-wrap: wrap; gap: 8px; }",
            ".utb-ss-quick-row .utb-btn { flex: 1; min-width: 72px; padding: 7px 10px; font-size: 13px; }",
            "#utb-ss-bar {",
            "  position: fixed; top: 10px; right: 14px; z-index: 18000;",
            "  display: none; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 10px;",
            "  background: rgba(15, 19, 30, 0.90); border: 1px solid rgba(130, 175, 255, 0.38);",
            "  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45); color: #eef3ff;",
            "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', sans-serif;",
            "  font-size: 13px; line-height: 1.2; user-select: none; -webkit-user-select: none;",
            "}",
            "#utb-ss-bar.visible { display: flex; }",
            "#utb-ss-bar-label { color: #b8c7e0; white-space: nowrap; }",
            "#utb-ss-bar-count { color: #7cc4ff; font-weight: 700; min-width: 28px; text-align: center; }",
            "#utb-ss-bar-toast {",
            "  position: fixed; top: 52px; right: 14px; z-index: 18001; padding: 6px 12px; border-radius: 8px;",
            "  background: rgba(22, 101, 52, 0.94); border: 1px solid rgba(134, 239, 172, 0.55);",
            "  color: #ecfdf5; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', sans-serif;",
            "  font-size: 12px; font-weight: 600; pointer-events: none; box-shadow: 0 6px 18px rgba(0, 0, 0, 0.4);",
            "  opacity: 0; transition: opacity 0.2s ease;",
            "}",
            "#utb-ss-bar-toast.show { opacity: 1; }",
            "/* Unified Startup Hint Badge */",
            "#utb-hint-badge {",
            "  position: fixed; bottom: 14px; right: 14px; z-index: 999994;",
            "  background: rgba(20, 24, 34, 0.90); color: #dce7fa; border: 1px solid #3a4761;",
            "  border-radius: 6px; padding: 7px 12px; font-size: 12px; font-weight: 600;",
            "  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', 'Meiryo', sans-serif;",
            "  pointer-events: none; transition: opacity 0.6s ease;",
            "}"
        ].join("\n");

        var style = document.createElement("style");
        style.id = "utb-styles";
        style.type = "text/css";
        style.appendChild(document.createTextNode(css));
        document.head.appendChild(style);
    }

    function stopEventBubble(e) {
        e.stopPropagation();
    }

    function ensureShell() {
        if (overlayEl) return overlayEl;
        if (typeof document === "undefined" || !document.body) return null;
        injectStyles();

        overlayEl = createEl("div");
        overlayEl.id = "utb-overlay";

        overlayEl.addEventListener("mousedown", function (e) {
            e.stopPropagation();
            if (e.button === 2) {
                e.preventDefault();
            }
        }, false);
        overlayEl.addEventListener("mouseup", stopEventBubble, false);
        overlayEl.addEventListener("pointerdown", stopEventBubble, false);
        overlayEl.addEventListener("pointerup", stopEventBubble, false);
        overlayEl.addEventListener("wheel", stopEventBubble, false);
        overlayEl.addEventListener("touchstart", stopEventBubble, false);
        overlayEl.addEventListener("touchend", stopEventBubble, false);
        overlayEl.addEventListener("click", function (e) {
            e.stopPropagation();
            if (e.target === overlayEl && !kcCaptureState) {
                closeToolbox();
            }
        }, false);
        overlayEl.addEventListener("contextmenu", function (e) {
            e.preventDefault();
            e.stopPropagation();
            if (!isToolboxOpen || kcCaptureState) return;
            if (e.target === overlayEl || (activeTab === "backlog" && BL_RIGHT_CLICK_CLOSE)) {
                closeToolbox();
            }
        }, false);

        var panel = createEl("div");
        panel.id = "utb-panel";

        // Header
        var header = createEl("div");
        header.id = "utb-header";
        var titleWrap = createEl("div");
        var title = createEl("div", "", "Universal Toolbox（通用工具箱）");
        title.id = "utb-title";
        titleWrap.appendChild(title);

        var cfgPath = getConfigFilePath();
        var sub = createEl(
            "div",
            "",
            "快捷鍵: " + keyName(TOGGLE_KEYCODE) + " / Ctrl+Shift+K  •  設定檔: " + (cfgPath ? "save/" + CONFIG_FILENAME : "localStorage")
        );
        sub.id = "utb-subtitle";
        if (cfgPath) sub.title = cfgPath;
        titleWrap.appendChild(sub);
        header.appendChild(titleWrap);

        var closeBtn = createEl("button", "utb-btn", "關閉 (Esc)");
        closeBtn.type = "button";
        closeBtn.addEventListener("click", function () {
            closeToolbox();
        });
        header.appendChild(closeBtn);
        panel.appendChild(header);

        // Tab Bar
        var tabsEl = createEl("div");
        tabsEl.id = "utb-tabs";
        var panesEl = createEl("div");
        panesEl.id = "utb-panes";

        var tabDefs = [
            { id: "keyconfig", enabled: ENABLE_KEYCONFIG, label: "按鍵設定" },
            { id: "backlog", enabled: ENABLE_BACKLOG, label: "對話紀錄 (" + blEntries.length + ")" },
            { id: "camera", enabled: ENABLE_CAMERA, label: "鏡頭偏移" },
            { id: "saveslots", enabled: ENABLE_SAVESLOTS, label: "存檔欄位 (" + ssGetEffectiveMaxSlots() + ")" }
        ];

        for (var t = 0; t < tabDefs.length; t++) {
            (function (def) {
                if (!def.enabled) return;
                var tabBtn = createEl("button", "utb-tab", def.label);
                tabBtn.type = "button";
                tabBtn.addEventListener("click", function () {
                    switchTab(def.id);
                });
                tabsEl.appendChild(tabBtn);
                tabButtons[def.id] = tabBtn;

                var pane = createEl("div", "utb-pane");
                pane.id = "utb-pane-" + def.id;
                panesEl.appendChild(pane);
                tabPanes[def.id] = pane;
            })(tabDefs[t]);
        }

        panel.appendChild(tabsEl);
        panel.appendChild(panesEl);

        // Shared Toast
        toastEl = createEl("div");
        toastEl.id = "utb-toast";
        panel.appendChild(toastEl);

        overlayEl.appendChild(panel);
        document.body.appendChild(overlayEl);

        // Build persistent panes once
        if (ENABLE_KEYCONFIG && tabPanes["keyconfig"]) {
            kcRenderPane();
        }
        if (ENABLE_BACKLOG && tabPanes["backlog"]) {
            blBuildPane(tabPanes["backlog"]);
        }
        if (ENABLE_CAMERA && tabPanes["camera"]) {
            coBuildPane(tabPanes["camera"]);
        }
        if (ENABLE_SAVESLOTS && tabPanes["saveslots"]) {
            ssBuildPane(tabPanes["saveslots"]);
        }

        return overlayEl;
    }

    function switchTab(tabId) {
        var nextTab = resolveTab(tabId);
        activeTab = nextTab;
        kcCaptureState = null;
        blResetHeldScrollKeys();

        for (var i = 0; i < ENABLED_TABS.length; i++) {
            var id = ENABLED_TABS[i];
            if (tabButtons[id]) {
                tabButtons[id].className = "utb-tab" + (id === nextTab ? " active" : "");
            }
            if (tabPanes[id]) {
                tabPanes[id].className = "utb-pane" + (id === nextTab ? " active" : "");
            }
        }

        if (nextTab === "keyconfig" && ENABLE_KEYCONFIG) {
            kcSyncLateActions();
            kcRenderPane();
        } else if (nextTab === "backlog" && ENABLE_BACKLOG) {
            blOnTabActivated();
        } else if (nextTab === "camera" && ENABLE_CAMERA) {
            coSyncPaneValues();
        } else if (nextTab === "saveslots" && ENABLE_SAVESLOTS) {
            ssRefreshSaveStats();
            ssUpdateUiValues();
        }
    }

    function openToolbox(tabName) {
        if (coCalibrationActive) return;
        var el = ensureShell();
        if (!el) return;

        isToolboxOpen = true;
        ffStopImmediate();
        kcCaptureState = null;
        blResetHeldScrollKeys();
        clearGameInputs();

        el.style.display = "flex";
        switchTab(tabName || activeTab);
    }

    function closeToolbox(options) {
        options = options || {};
        if (!isToolboxOpen) return;

        if (ENABLE_CAMERA && CO_AUTO_SAVE_ON_EXIT && coIsDirty && !options.skipCameraAutoSave) {
            coSaveConfig();
        }

        isToolboxOpen = false;
        kcCaptureState = null;
        blCancelOpenScrollRaf();
        blResetHeldScrollKeys();
        swallowMouseUntil = Date.now() + 160;

        if (overlayEl) {
            overlayEl.style.display = "none";
        }
        try {
            if (typeof document !== "undefined" && document.activeElement && overlayEl && overlayEl.contains(document.activeElement)) {
                if (typeof document.activeElement.blur === "function") {
                    document.activeElement.blur();
                }
            }
        } catch (e) {}
        clearGameInputs();
    }

    function toggleToolbox(tabName) {
        if (isToolboxOpen) {
            closeToolbox();
        } else {
            openToolbox(tabName);
        }
    }

    function showStartupBadge() {
        if (!SHOW_HINT_BADGE || typeof document === "undefined" || !document.body) return;
        injectStyles();

        var parts = [keyName(TOGGLE_KEYCODE) + " 通用工具箱"];
        if (ENABLE_BACKLOG && BL_HOLD_TAB_ENABLED) {
            parts.push("長按 Tab 對話紀錄");
        }

        var badge = createEl("div", "", "Universal Toolbox Ready: " + parts.join(" • "));
        badge.id = "utb-hint-badge";
        document.body.appendChild(badge);
        setTimeout(function () {
            badge.style.opacity = "0";
            setTimeout(function () {
                if (badge.parentNode) badge.parentNode.removeChild(badge);
            }, 700);
        }, 4500);
    }

    //=========================================================================
    // 10. Centralized Capture-Phase Event Listeners & Input/TouchInput Guards
    //=========================================================================
    function isToggleCombo(e) {
        var code = e.keyCode || e.which || 0;
        if (code === TOGGLE_KEYCODE && !e.ctrlKey && !e.altKey && !e.shiftKey && !e.metaKey) {
            return true;
        }
        if (e.ctrlKey && e.shiftKey && !e.altKey && code === 75) { // Ctrl+Shift+K
            return true;
        }
        return false;
    }

    function onGlobalKeyEvent(e) {
        if (kcSyntheticDepth > 0) return;

        var code = e.keyCode || e.which || 0;

        // Track Shift state for Save Slots floating bar (+10 / +50) & Camera step
        if (e.type === "keydown" && (e.shiftKey || code === 16)) {
            if (!shiftKeyDown) {
                shiftKeyDown = true;
                ssUpdateQuickBtnLabel();
            }
        } else if (e.type === "keyup" && (code === 16 || !e.shiftKey)) {
            if (shiftKeyDown) {
                shiftKeyDown = false;
                ssUpdateQuickBtnLabel();
            }
        }

        // Toggle hotkey (only when not capturing a key and not in live camera calibration)
        if (e.type === "keydown" && !kcCaptureState && !coCalibrationActive && isToggleCombo(e)) {
            e.preventDefault();
            e.stopImmediatePropagation();
            toggleToolbox();
            return;
        }

        // Case A: Toolbox overlay is open -> complete keyboard isolation from RPG Maker
        if (isToolboxOpen) {
            var inField = isTypingInField(e);

            if (ENABLE_KEYCONFIG && kcCaptureState) {
                e.preventDefault();
                e.stopImmediatePropagation();
                if (e.type === "keydown") {
                    kcHandleCapturedKey(code);
                }
                return;
            }

            if (e.type === "keydown") {
                if (code === ESC_KEYCODE) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    closeToolbox();
                    return;
                }

                // Ctrl+1..4 quick tab switching
                if (e.ctrlKey && !e.altKey && !e.metaKey && !inField && code >= 49 && code <= 52) {
                    var tabIdx = code - 49;
                    if (tabIdx < ENABLED_TABS.length) {
                        e.preventDefault();
                        e.stopImmediatePropagation();
                        switchTab(ENABLED_TABS[tabIdx]);
                        return;
                    }
                }

                // BackLog keyboard scrolling
                if (activeTab === "backlog" && !inField) {
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    if (code === 87 || code === 38) { // W or ArrowUp
                        if (!blHeldUp) {
                            blHeldUp = true;
                            blNudgeScroll(-BL_STEP_NUDGE_PX);
                            blEnsureScrollLoop();
                        } else if (typeof requestAnimationFrame !== "function") {
                            blNudgeScroll(-BL_STEP_NUDGE_PX);
                        }
                        return;
                    }
                    if (code === 83 || code === 40) { // S or ArrowDown
                        if (!blHeldDown) {
                            blHeldDown = true;
                            blNudgeScroll(BL_STEP_NUDGE_PX);
                            blEnsureScrollLoop();
                        } else if (typeof requestAnimationFrame !== "function") {
                            blNudgeScroll(BL_STEP_NUDGE_PX);
                        }
                        return;
                    }
                    if (code === 33) { blNudgeScroll(-blGetPageStep()); return; } // PageUp
                    if (code === 34) { blNudgeScroll(blGetPageStep()); return; }  // PageDown
                    if (code === 36) { blCancelOpenScrollRaf(); if (blListEl) blListEl.scrollTop = 0; return; } // Home
                    if (code === 35) { blCancelOpenScrollRaf(); blScrollToBottom(); return; } // End
                    return;
                }
            } else if (e.type === "keyup") {
                if (code === TAB_KEYCODE) {
                    blCancelTabHold();
                }
                if (activeTab === "backlog") {
                    if (code === 87 || code === 38) {
                        blHeldUp = false;
                        blCheckStopScrollLoop();
                    } else if (code === 83 || code === 40) {
                        blHeldDown = false;
                        blCheckStopScrollLoop();
                    }
                }
            }

            if (!inField) {
                e.preventDefault();
            }
            e.stopImmediatePropagation();
            return;
        }

        // Case B: Live Camera Calibration active -> let RPG Maker Input work directly
        if (coCalibrationActive) {
            return;
        }

        // Case C: Normal gameplay (all Toolbox modals closed)
        if (ENABLE_BACKLOG && BL_HOLD_TAB_ENABLED && code === TAB_KEYCODE) {
            if (e.type === "keydown" && !e.ctrlKey && !e.altKey && !e.metaKey && !isTypingInField(e)) {
                if (!e.repeat && blTabHoldTimer === null && !blTabHoldTriggered) {
                    blTabHoldTimer = setTimeout(function () {
                        blTabHoldTimer = null;
                        blTabHoldTriggered = true;
                        openToolbox("backlog");
                    }, BL_HOLD_DURATION_MS);
                }
            } else if (e.type === "keyup") {
                if (blTabHoldTimer !== null) {
                    clearTimeout(blTabHoldTimer);
                    blTabHoldTimer = null;
                }
                if (blTabHoldTriggered) {
                    blTabHoldTriggered = false;
                    e.preventDefault();
                    e.stopImmediatePropagation();
                    return;
                }
            }
        }

        // Optional DOM Raw Key-to-Key Remap
        if (ENABLE_KEYCONFIG) {
            var mapped = kcRawKeyRemaps[String(code)];
            if (mapped && mapped !== code) {
                e.preventDefault();
                e.stopImmediatePropagation();
                kcDispatchRemappedKeyEvent(e, mapped);
            }
        }
    }

    function onGlobalMouseGrace(e) {
        if (!isToolboxOpen && Date.now() < swallowMouseUntil && !isEventInsidePluginUi(e)) {
            e.preventDefault();
            e.stopImmediatePropagation();
        }
    }

    function onWindowBlur() {
        ffStopImmediate();
        blCancelTabHold();
        blResetHeldScrollKeys();
        if (shiftKeyDown) {
            shiftKeyDown = false;
            ssUpdateQuickBtnLabel();
        }
    }

    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
        window.addEventListener("keydown", onGlobalKeyEvent, true);
        window.addEventListener("keyup", onGlobalKeyEvent, true);
        window.addEventListener("keypress", onGlobalKeyEvent, true);
        window.addEventListener("blur", onWindowBlur, false);

        window.addEventListener("mousedown", onGlobalMouseGrace, true);
        window.addEventListener("mouseup", onGlobalMouseGrace, true);
        window.addEventListener("pointerdown", onGlobalMouseGrace, true);
        window.addEventListener("pointerup", onGlobalMouseGrace, true);
        window.addEventListener("click", onGlobalMouseGrace, true);
        window.addEventListener("contextmenu", onGlobalMouseGrace, true);
    }

    // Single Input & TouchInput guard
    if (typeof Input !== "undefined") {
        if (typeof Input._onKeyDown === "function") {
            var _utb_inputKeyDown = Input._onKeyDown;
            Input._onKeyDown = function () {
                if (isToolboxOpen) return;
                _utb_inputKeyDown.apply(this, arguments);
            };
        }
        if (typeof Input._onKeyUp === "function") {
            var _utb_inputKeyUp = Input._onKeyUp;
            Input._onKeyUp = function () {
                if (isToolboxOpen) return;
                _utb_inputKeyUp.apply(this, arguments);
            };
        }
    }

    if (typeof TouchInput !== "undefined") {
        var touchHandlers = [
            "_onMouseDown", "_onMouseMove", "_onMouseUp",
            "_onWheel", "_onTouchStart", "_onTouchMove", "_onTouchEnd",
            "_onPointerDown"
        ];
        for (var ti = 0; ti < touchHandlers.length; ti++) {
            (function (fnName) {
                if (typeof TouchInput[fnName] === "function") {
                    var origFn = TouchInput[fnName];
                    TouchInput[fnName] = function (event) {
                        if (isToolboxOpen || Date.now() < swallowMouseUntil || isEventInsidePluginUi(event)) {
                            return;
                        }
                        origFn.apply(this, arguments);
                    };
                }
            })(touchHandlers[ti]);
        }
    }

    //=========================================================================
    // 11. RPG Maker Engine Hooks (MV & MZ Compatible)
    //=========================================================================

    // --- Key Config: Custom Fast-Forward Key (FF_Key) ---
    if (ENABLE_KEYCONFIG) {
        if (typeof SceneManager !== "undefined" && typeof SceneManager.updateScene === "function") {
            var _utb_smUpdateScene = SceneManager.updateScene;
            SceneManager.updateScene = function () {
                if (!ffInTick && !ffShouldAccelerate()) {
                    ffStopImmediate();
                }
                _utb_smUpdateScene.call(this);
                if (ffInTick) return;

                if (!ffShouldAccelerate()) {
                    ffStopImmediate();
                    return;
                }

                ffActive = true;
                ffUpdateBadge(true);

                ffAccumulator += Math.max(0, ffSpeed - 1);
                var extraSteps = Math.floor(ffAccumulator);
                ffAccumulator -= extraSteps;
                if (extraSteps <= 0) return;

                ffInTick = true;
                var startMs = Date.now();
                try {
                    for (var step = 0; step < extraSteps; step++) {
                        if (!this._scene || this._exiting) break;
                        if (typeof this._scene.isReady === "function" && !this._scene.isReady()) break;
                        if (!ffShouldAccelerate()) {
                            ffStopImmediate();
                            break;
                        }
                        if (typeof this.updateFrameCount === "function") {
                            this.updateFrameCount();
                        }
                        if (typeof this.updateInputData === "function") {
                            this.updateInputData();
                        }
                        if (typeof this.updateEffekseer === "function") {
                            try {
                                this.updateEffekseer();
                            } catch (effErr) {}
                        }
                        if (typeof this.changeScene === "function") {
                            this.changeScene();
                        }
                        if (!this._scene || this._exiting) break;
                        _utb_smUpdateScene.call(this);
                        if (Date.now() - startMs > 14) {
                            ffAccumulator = 0;
                            break;
                        }
                    }
                } finally {
                    ffInTick = false;
                }
            };
        }

        if (typeof Scene_Map !== "undefined" && Scene_Map.prototype && typeof Scene_Map.prototype.isFastForward === "function") {
            var _utb_sceneMapIsFastForward = Scene_Map.prototype.isFastForward;
            Scene_Map.prototype.isFastForward = function () {
                if (ffShouldAccelerate()) {
                    return false;
                }
                return _utb_sceneMapIsFastForward.call(this);
            };
        }
    }

    // --- BackLog: Window_Message.startMessage ---
    if (ENABLE_BACKLOG && typeof Window_Message !== "undefined" && Window_Message.prototype && Window_Message.prototype.startMessage) {
        var _utb_startMessage = Window_Message.prototype.startMessage;
        Window_Message.prototype.startMessage = function () {
            var rawText = "";
            var rawSpeaker = "";
            var prevNameWinText = null;
            try {
                if (typeof $gameMessage !== "undefined" && $gameMessage) {
                    if (typeof $gameMessage.allText === "function") {
                        rawText = String($gameMessage.allText() || "");
                    }
                    if (typeof $gameMessage.speakerName === "function") {
                        rawSpeaker = String($gameMessage.speakerName() || "");
                    }
                }
                if (this._nameWindow && typeof this._nameWindow._text === "string") {
                    prevNameWinText = this._nameWindow._text;
                }
            } catch (e) {
                rawText = "";
                rawSpeaker = "";
            }

            _utb_startMessage.apply(this, arguments);

            try {
                var convertedText = (this._textState && typeof this._textState.text === "string")
                    ? this._textState.text
                    : "";
                var speaker = blDetectSpeaker(this, rawSpeaker, rawText, prevNameWinText);
                var cleanedBody = convertedText
                    ? blCleanText(convertedText, true)
                    : blCleanText(rawText, false);

                if (cleanedBody) {
                    blAddEntry(speaker, cleanedBody);
                }
            } catch (e2) {
                if (typeof console !== "undefined" && console.warn) {
                    console.warn("[UniversalToolbox] Failed to capture message:", e2);
                }
            }
        };
    }

    // --- Camera Offset: Game_Player, Game_Map, DataManager, Scene_Map ---
    if (ENABLE_CAMERA) {
        if (typeof Game_Player !== "undefined" && Game_Player.prototype) {
            var _utb_centerX = Game_Player.prototype.centerX;
            Game_Player.prototype.centerX = function () {
                var base = _utb_centerX.call(this);
                if (coState.offsetX === 0) return base;
                var maxTiles = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.screenTileX === "function")
                    ? $gameMap.screenTileX()
                    : (base * 2 + 1);
                return clamp(base + coState.offsetX, 0.5, Math.max(0.5, maxTiles - 1.5));
            };

            var _utb_centerY = Game_Player.prototype.centerY;
            Game_Player.prototype.centerY = function () {
                var base = _utb_centerY.call(this);
                if (coState.offsetY === 0) return base;
                var maxTiles = (typeof $gameMap !== "undefined" && $gameMap && typeof $gameMap.screenTileY === "function")
                    ? $gameMap.screenTileY()
                    : (base * 2 + 1);
                return clamp(base + coState.offsetY, 0.5, Math.max(0.5, maxTiles - 1.5));
            };

            if (typeof Game_Player.prototype.canMove === "function") {
                var _utb_canMove = Game_Player.prototype.canMove;
                Game_Player.prototype.canMove = function () {
                    if (isToolboxOpen || (coCalibrationActive && !coTestWalkMode)) {
                        return false;
                    }
                    return _utb_canMove.call(this);
                };
            }
        }

        if (typeof Game_Map !== "undefined" && Game_Map.prototype) {
            var _utb_setDisplayPos = Game_Map.prototype.setDisplayPos;
            Game_Map.prototype.setDisplayPos = function (x, y) {
                if (!coState.overscroll || coIsEffectivelyInactive()) {
                    _utb_setDisplayPos.call(this, x, y);
                    return;
                }

                if (this.isLoopHorizontal()) {
                    var w = this.width();
                    this._displayX = ((x % w) + w) % w;
                    this._parallaxX = x;
                } else {
                    var hBounds = coGetAxisBounds(this.width(), this.screenTileX(), coState.offsetX);
                    this._displayX = hBounds.fixed !== null ? hBounds.fixed : clamp(x, hBounds.min, hBounds.max);
                    this._parallaxX = this._displayX;
                }

                if (this.isLoopVertical()) {
                    var h = this.height();
                    this._displayY = ((y % h) + h) % h;
                    this._parallaxY = y;
                } else {
                    var vBounds = coGetAxisBounds(this.height(), this.screenTileY(), coState.offsetY);
                    this._displayY = vBounds.fixed !== null ? vBounds.fixed : clamp(y, vBounds.min, vBounds.max);
                    this._parallaxY = this._displayY;
                }
            };

            var _utb_scrollLeft = Game_Map.prototype.scrollLeft;
            Game_Map.prototype.scrollLeft = function (distance) {
                if (!coState.overscroll || coState.offsetX === 0 || this.isLoopHorizontal()) {
                    _utb_scrollLeft.call(this, distance);
                    return;
                }
                var bounds = coGetAxisBounds(this.width(), this.screenTileX(), coState.offsetX);
                if (bounds.fixed === null) {
                    var lastX = this._displayX;
                    this._displayX = Math.max(this._displayX - distance, bounds.min);
                    this._parallaxX += this._displayX - lastX;
                }
            };

            var _utb_scrollRight = Game_Map.prototype.scrollRight;
            Game_Map.prototype.scrollRight = function (distance) {
                if (!coState.overscroll || coState.offsetX === 0 || this.isLoopHorizontal()) {
                    _utb_scrollRight.call(this, distance);
                    return;
                }
                var bounds = coGetAxisBounds(this.width(), this.screenTileX(), coState.offsetX);
                if (bounds.fixed === null) {
                    var lastX = this._displayX;
                    this._displayX = Math.min(this._displayX + distance, bounds.max);
                    this._parallaxX += this._displayX - lastX;
                }
            };

            var _utb_scrollUp = Game_Map.prototype.scrollUp;
            Game_Map.prototype.scrollUp = function (distance) {
                if (!coState.overscroll || coState.offsetY === 0 || this.isLoopVertical()) {
                    _utb_scrollUp.call(this, distance);
                    return;
                }
                var bounds = coGetAxisBounds(this.height(), this.screenTileY(), coState.offsetY);
                if (bounds.fixed === null) {
                    var lastY = this._displayY;
                    this._displayY = Math.max(this._displayY - distance, bounds.min);
                    this._parallaxY += this._displayY - lastY;
                }
            };

            var _utb_scrollDown = Game_Map.prototype.scrollDown;
            Game_Map.prototype.scrollDown = function (distance) {
                if (!coState.overscroll || coState.offsetY === 0 || this.isLoopVertical()) {
                    _utb_scrollDown.call(this, distance);
                    return;
                }
                var bounds = coGetAxisBounds(this.height(), this.screenTileY(), coState.offsetY);
                if (bounds.fixed === null) {
                    var lastY = this._displayY;
                    this._displayY = Math.min(this._displayY + distance, bounds.max);
                    this._parallaxY += this._displayY - lastY;
                }
            };
        }

        if (typeof DataManager !== "undefined" && typeof DataManager.extractSaveContents === "function") {
            var _utb_extractSaveContents = DataManager.extractSaveContents;
            DataManager.extractSaveContents = function () {
                _utb_extractSaveContents.apply(this, arguments);
                if (!coIsEffectivelyInactive()) {
                    coNeedsRecenter = true;
                }
            };
        }

        if (typeof Scene_Map !== "undefined" && Scene_Map.prototype) {
            if (typeof Scene_Map.prototype.start === "function") {
                var _utb_sceneMapStart = Scene_Map.prototype.start;
                Scene_Map.prototype.start = function () {
                    _utb_sceneMapStart.apply(this, arguments);
                    if (coCalibrationPending) {
                        coActivateCalibrationOnMap();
                    } else if (coNeedsRecenter) {
                        coRecenterIfOnMap();
                    }
                };
            }

            if (typeof Scene_Map.prototype.update === "function") {
                var _utb_sceneMapUpdate = Scene_Map.prototype.update;
                Scene_Map.prototype.update = function () {
                    _utb_sceneMapUpdate.apply(this, arguments);
                    if (coCalibrationActive) {
                        coUpdateCalibrationInput();
                        coUpdateGuideOverlay();
                    }
                };
            }

            if (typeof Scene_Map.prototype.isMenuEnabled === "function") {
                var _utb_isMenuEnabled = Scene_Map.prototype.isMenuEnabled;
                Scene_Map.prototype.isMenuEnabled = function () {
                    if (coCalibrationActive || isToolboxOpen) {
                        return false;
                    }
                    return _utb_isMenuEnabled.call(this);
                };
            }

            if (typeof Scene_Map.prototype.processMapTouch === "function") {
                var _utb_processMapTouch = Scene_Map.prototype.processMapTouch;
                Scene_Map.prototype.processMapTouch = function () {
                    if (isToolboxOpen || (coCalibrationActive && !coTestWalkMode)) {
                        return;
                    }
                    _utb_processMapTouch.call(this);
                };
            }

            if (typeof Scene_Map.prototype.terminate === "function") {
                var _utb_sceneMapTerminate = Scene_Map.prototype.terminate;
                Scene_Map.prototype.terminate = function () {
                    if (coCalibrationActive) {
                        coCalibrationActive = false;
                        coTestWalkMode = false;
                        coTeardownCalibrationUi();
                    }
                    _utb_sceneMapTerminate.apply(this, arguments);
                };
            }
        }
    }

    // --- Save Slots: DataManager, StorageManager, Scene_Title, Scene_File ---
    if (ENABLE_SAVESLOTS) {
        if (typeof DataManager !== "undefined") {
            DataManager.maxSavefiles = function () {
                return ssGetEngineMaxSavefiles();
            };

            if (isMZ()) {
                if (typeof DataManager.loadGlobalInfo === "function") {
                    var _utb_mzLoadGlobalInfo = DataManager.loadGlobalInfo;
                    DataManager.loadGlobalInfo = function () {
                        var result = _utb_mzLoadGlobalInfo.apply(this, arguments);
                        if (result && typeof result.then === "function") {
                            return result.then(function (val) {
                                ssScanGlobalInfoArray(DataManager._globalInfo);
                                return val;
                            });
                        }
                        ssScanGlobalInfoArray(DataManager._globalInfo);
                        return result;
                    };
                }

                if (typeof DataManager.saveGlobalInfo === "function") {
                    var _utb_mzSaveGlobalInfo = DataManager.saveGlobalInfo;
                    DataManager.saveGlobalInfo = function () {
                        ssScanGlobalInfoArray(DataManager._globalInfo);
                        return _utb_mzSaveGlobalInfo.apply(this, arguments);
                    };
                }
            } else {
                if (typeof DataManager.loadGlobalInfo === "function") {
                    var _utb_mvLoadGlobalInfo = DataManager.loadGlobalInfo;
                    var origSrc = "";
                    try { origSrc = String(_utb_mvLoadGlobalInfo); } catch (e) { origSrc = ""; }
                    var isStandardMvLoader =
                        origSrc.indexOf("StorageManager.load(0)") >= 0 &&
                        origSrc.indexOf("JSON.parse") >= 0;

                    DataManager.loadGlobalInfo = function () {
                        if (SS_ENABLE_MV_GLOBAL_CACHE && ssMvGlobalInfoCache !== null) {
                            return ssMvGlobalInfoCache;
                        }

                        var globalInfo = null;
                        if (SS_ENABLE_MV_GLOBAL_CACHE && isStandardMvLoader && typeof StorageManager !== "undefined") {
                            var json;
                            try {
                                json = StorageManager.load(0);
                            } catch (e) {
                                if (typeof console !== "undefined" && console.error) {
                                    console.error(e);
                                }
                                globalInfo = [];
                            }
                            if (globalInfo === null) {
                                if (json) {
                                    try {
                                        globalInfo = JSON.parse(json);
                                    } catch (e2) {
                                        globalInfo = [];
                                    }
                                    if (globalInfo && typeof globalInfo.length === "number") {
                                        for (var i = 1; i < globalInfo.length; i++) {
                                            if (globalInfo[i] && !StorageManager.exists(i)) {
                                                delete globalInfo[i];
                                            }
                                        }
                                    } else {
                                        globalInfo = [];
                                    }
                                } else {
                                    globalInfo = [];
                                }
                            }
                        } else {
                            globalInfo = _utb_mvLoadGlobalInfo.apply(this, arguments);
                        }

                        if (globalInfo) {
                            ssScanGlobalInfoArray(globalInfo);
                        }
                        if (SS_ENABLE_MV_GLOBAL_CACHE) {
                            ssMvGlobalInfoCache = globalInfo;
                        }
                        return globalInfo;
                    };
                }

                if (typeof DataManager.saveGlobalInfo === "function") {
                    var _utb_mvSaveGlobalInfo = DataManager.saveGlobalInfo;
                    DataManager.saveGlobalInfo = function (info) {
                        ssInvalidateMvCache();
                        var res = _utb_mvSaveGlobalInfo.apply(this, arguments);
                        if (info) ssScanGlobalInfoArray(info);
                        return res;
                    };
                }

                if (typeof DataManager.saveGameWithoutRescue === "function") {
                    var _utb_mvSaveGame = DataManager.saveGameWithoutRescue;
                    DataManager.saveGameWithoutRescue = function () {
                        ssInvalidateMvCache();
                        var res = _utb_mvSaveGame.apply(this, arguments);
                        ssInvalidateMvCache();
                        return res;
                    };
                }
            }
        }

        if (typeof StorageManager !== "undefined" && !isMZ()) {
            if (typeof StorageManager.save === "function") {
                var _utb_storageSave = StorageManager.save;
                StorageManager.save = function () {
                    ssInvalidateMvCache();
                    return _utb_storageSave.apply(this, arguments);
                };
            }
            if (typeof StorageManager.remove === "function") {
                var _utb_storageRemove = StorageManager.remove;
                StorageManager.remove = function () {
                    ssInvalidateMvCache();
                    return _utb_storageRemove.apply(this, arguments);
                };
            }
        }

        if (typeof Scene_Title !== "undefined" && Scene_Title.prototype && typeof Scene_Title.prototype.create === "function") {
            var _utb_titleCreate = Scene_Title.prototype.create;
            Scene_Title.prototype.create = function () {
                ssInvalidateMvCache();
                _utb_titleCreate.apply(this, arguments);
                ssRefreshSaveStats();
            };
        }

        if (typeof Scene_File !== "undefined" && Scene_File.prototype) {
            if (typeof Scene_File.prototype.create === "function") {
                var _utb_fileCreate = Scene_File.prototype.create;
                Scene_File.prototype.create = function () {
                    ssInvalidateMvCache();
                    ssRefreshSaveStats();
                    _utb_fileCreate.apply(this, arguments);
                };
            }
            if (typeof Scene_File.prototype.start === "function") {
                var _utb_fileStart = Scene_File.prototype.start;
                Scene_File.prototype.start = function () {
                    _utb_fileStart.apply(this, arguments);
                    ssShowFileSceneBar();
                };
            }
            if (typeof Scene_File.prototype.stop === "function") {
                var _utb_fileStop = Scene_File.prototype.stop;
                Scene_File.prototype.stop = function () {
                    ssHideFileSceneBar();
                    _utb_fileStop.apply(this, arguments);
                };
            }
            if (typeof Scene_File.prototype.terminate === "function") {
                var _utb_fileTerminate = Scene_File.prototype.terminate;
                Scene_File.prototype.terminate = function () {
                    ssHideFileSceneBar();
                    _utb_fileTerminate.apply(this, arguments);
                };
            }
        }
    }

    // --- Built-in Options Menu: Single Clean Entry ---
    if (SHOW_OPTIONS_ENTRY && typeof Window_Options !== "undefined" && Window_Options.prototype) {
        var _utb_makeCommandList = Window_Options.prototype.makeCommandList;
        Window_Options.prototype.makeCommandList = function () {
            _utb_makeCommandList.call(this);
            this.addCommand(LABEL_OPTIONS_ENTRY, SYMBOL_OPTIONS_OPEN);
        };

        var _utb_getConfigValue = Window_Options.prototype.getConfigValue;
        Window_Options.prototype.getConfigValue = function (symbol) {
            if (symbol === SYMBOL_OPTIONS_OPEN) return true;
            return _utb_getConfigValue.call(this, symbol);
        };

        var _utb_setConfigValue = Window_Options.prototype.setConfigValue;
        Window_Options.prototype.setConfigValue = function (symbol, value) {
            if (symbol === SYMBOL_OPTIONS_OPEN) return;
            _utb_setConfigValue.call(this, symbol, value);
        };

        var _utb_statusText = Window_Options.prototype.statusText;
        Window_Options.prototype.statusText = function (index) {
            var symbol = this.commandSymbol(index);
            if (symbol === SYMBOL_OPTIONS_OPEN) {
                return keyName(TOGGLE_KEYCODE) + " 開啟";
            }
            return _utb_statusText.call(this, index);
        };

        var _utb_processOk = Window_Options.prototype.processOk;
        Window_Options.prototype.processOk = function () {
            var index = this.index();
            var symbol = this.commandSymbol(index);
            if (symbol !== SYMBOL_OPTIONS_OPEN) {
                _utb_processOk.call(this);
                return;
            }
            playOkSe();
            openToolbox();
        };

        var _utb_cursorRight = Window_Options.prototype.cursorRight;
        Window_Options.prototype.cursorRight = function () {
            var symbol = this.commandSymbol(this.index());
            if (symbol === SYMBOL_OPTIONS_OPEN) return;
            _utb_cursorRight.apply(this, arguments);
        };

        var _utb_cursorLeft = Window_Options.prototype.cursorLeft;
        Window_Options.prototype.cursorLeft = function () {
            var symbol = this.commandSymbol(this.index());
            if (symbol === SYMBOL_OPTIONS_OPEN) return;
            _utb_cursorLeft.apply(this, arguments);
        };
    }

    if (SHOW_OPTIONS_ENTRY && typeof Scene_Options !== "undefined" && Scene_Options.prototype) {
        if (typeof Scene_Options.prototype.maxCommands === "function") {
            var _utb_maxCommands = Scene_Options.prototype.maxCommands;
            Scene_Options.prototype.maxCommands = function () {
                return _utb_maxCommands.call(this) + 1;
            };
        }
    }

    // --- Single Unified Scene_Boot Hook ---
    if (typeof Scene_Boot !== "undefined" && Scene_Boot.prototype && Scene_Boot.prototype.start) {
        var _utb_bootStart = Scene_Boot.prototype.start;
        var bootedOnce = false;
        Scene_Boot.prototype.start = function () {
            _utb_bootStart.apply(this, arguments);
            if (!bootedOnce) {
                bootedOnce = true;
                if (ENABLE_KEYCONFIG) {
                    if (!kcHasCustomSave) {
                        kcSnapshotCurrentMapperAsDefaults(true);
                    } else if (typeof Input !== "undefined" && Input.keyMapper) {
                        var curKeys = Object.keys(Input.keyMapper);
                        for (var k = 0; k < curKeys.length; k++) {
                            var code = String(curKeys[k]);
                            var act = Input.keyMapper[code];
                            if (act && (!kcAppliedSavedMapper || kcAppliedSavedMapper[code] !== act)) {
                                kcDefaultKeyMapper[code] = String(act);
                                kcAddKnownAction(String(act));
                            }
                        }
                        kcSortKnownActions();
                        kcLoadFromStore();
                    }
                }
                if (ENABLE_BACKLOG) {
                    ensureShell();
                }
                showStartupBadge();
            }
        };
    }

    //=========================================================================
    // 12. Initialization & Public / Legacy-Compatible APIs
    //=========================================================================
    if (ENABLE_KEYCONFIG) {
        kcSnapshotCurrentMapperAsDefaults(false);
    }

    initUnifiedStore();

    if (ENABLE_KEYCONFIG) {
        kcLoadFromStore();
        ffLoadFromStore();
    }
    if (ENABLE_CAMERA) coLoadFromStore();
    if (ENABLE_SAVESLOTS) ssLoadFromStore();

    if (typeof window !== "undefined") {
        var fastForwardApi = {
            getActionName: function () { return FF_ACTION_NAME; },
            getSpeed: function () { return ffSpeed; },
            setSpeed: function (val) { return ffSetSpeed(val); },
            resetSpeed: ffResetConfig,
            isActive: function () { return ffActive; },
            getShowIndicator: function () { return ffShowIndicator; },
            setShowIndicator: ffSetShowIndicator
        };

        var keyConfigApi = {
            open: function () { openToolbox("keyconfig"); },
            close: closeToolbox,
            toggle: function () { toggleToolbox("keyconfig"); },
            reset: kcClearSavedConfig,
            applyWasdPreset: kcApplyWasdPreset,
            getDefaults: function () { return kcCloneMapper(kcDefaultKeyMapper); },
            getConfigPath: getConfigFilePath,
            fastForward: fastForwardApi
        };

        var backlogApi = {
            open: function () { openToolbox("backlog"); },
            close: closeToolbox,
            toggle: function () { toggleToolbox("backlog"); },
            clear: blClearEntries,
            getEntries: function () { return blEntries.slice(); },
            isOpen: function () { return isToolboxOpen && activeTab === "backlog"; }
        };

        var cameraOffsetApi = {
            getState: function () {
                return {
                    offsetX: coState.offsetX,
                    offsetY: coState.offsetY,
                    overscroll: coState.overscroll,
                    isDirty: coIsDirty,
                    hasCustomSave: coHasCustomSave,
                    calibrationActive: coCalibrationActive,
                    testWalkMode: coTestWalkMode
                };
            },
            setOffset: function (x, y) {
                if (typeof x === "number" && !isNaN(x)) coApplyOffsetChange("x", x);
                if (typeof y === "number" && !isNaN(y)) coApplyOffsetChange("y", y);
                coRecenterIfOnMap();
                coSyncPaneValues();
                if (coCalibrationActive) {
                    coSyncHudValues();
                    coUpdateGuideOverlay();
                }
            },
            setOverscroll: function (enabled) {
                coApplyOverscrollChange(enabled);
                coRecenterIfOnMap();
                coSyncPaneValues();
                if (coCalibrationActive) {
                    coSyncHudValues();
                    coUpdateGuideOverlay();
                }
            },
            startLiveCalibration: coStartLiveCalibration,
            toggleTestWalk: coToggleTestWalkMode,
            save: coSaveConfig,
            reset: coResetConfig,
            recenter: coRecenterIfOnMap,
            getConfigPath: getConfigFilePath
        };

        var saveSlotsApi = {
            getMaxSlots: ssGetEffectiveMaxSlots,
            getEngineMaxSavefiles: ssGetEngineMaxSavefiles,
            setMaxSlots: ssSetMaxSlots,
            increaseMaxSlots: ssIncreaseMaxSlots,
            resetMaxSlots: ssResetMaxSlots,
            jumpToSlot: ssJumpToSlot,
            openModal: function () { openToolbox("saveslots"); },
            closeModal: closeToolbox,
            getConfigPath: getConfigFilePath,
            getStats: function () {
                ssRefreshSaveStats();
                return {
                    engine: isMZ() ? "MZ" : "MV",
                    maxSlots: ssGetEffectiveMaxSlots(),
                    engineMaxSavefiles: ssGetEngineMaxSavefiles(),
                    defaultSlots: ssGetDefaultEffectiveLimit(),
                    minAllowedSlots: ssGetMinAllowedSlots(),
                    hardMaxSlots: SS_HARD_MAX_SLOTS,
                    usedSlotCount: ssUsedSlotCount,
                    highestUsedSlot: ssHighestUsedSlot,
                    hasCustomSave: ssHasCustomSave
                };
            }
        };

        window.UniversalToolbox = {
            version: "1.0.0",
            open: openToolbox,
            close: closeToolbox,
            toggle: toggleToolbox,
            switchTab: switchTab,
            isOpen: function () { return isToolboxOpen; },
            getActiveTab: function () { return activeTab; },
            getEnabledTabs: function () { return ENABLED_TABS.slice(); },
            getConfigPath: getConfigFilePath,
            wasMigratedFromLegacy: function () { return storeMigratedFromLegacy; },
            keyConfig: keyConfigApi,
            fastForward: fastForwardApi,
            backlog: backlogApi,
            cameraOffset: cameraOffsetApi,
            saveSlots: saveSlotsApi
        };

        // Backward-compatible global aliases (only if not already defined)
        if (ENABLE_KEYCONFIG && !window.UniversalKeyConfig) {
            window.UniversalKeyConfig = keyConfigApi;
        }
        if (ENABLE_BACKLOG && !window.UniversalBacklog) {
            window.UniversalBacklog = backlogApi;
        }
        if (ENABLE_CAMERA && !window.UniversalCameraOffset) {
            window.UniversalCameraOffset = cameraOffsetApi;
        }
        if (ENABLE_SAVESLOTS && !window.UniversalSaveSlots) {
            window.UniversalSaveSlots = saveSlotsApi;
        }
    }
})();
