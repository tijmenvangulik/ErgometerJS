"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const command_core_js_1 = require("../../command_core.js");
(0, command_core_js_1.registerStandardProprietaryGetConfig)("getExtendedHeartRateMonitor", 234 /* defs.PM_SHORT_PULL_CFG_CMDS.PM_GET_EXTENDED_HRM */, (data) => { return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint32(3, false) }; });
