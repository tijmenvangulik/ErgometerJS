"use strict";
/**
 * Created by tijmen on 19-01-16.
 *
 * Extensible frame work so you can add your own csafe commands to the buffer
 *
 * this is the core, you do not have to change this code.
 *
 */
Object.defineProperty(exports, "__esModule", { value: true });
exports.commandManager = exports.CommandManagager = exports.PrevFrameState = exports.SlaveState = void 0;
exports.registerStandardSet = registerStandardSet;
exports.registerStandardSetConfig = registerStandardSetConfig;
exports.registerStandardGetConfig = registerStandardGetConfig;
exports.registerStandardShortGet = registerStandardShortGet;
exports.registerStandardProprietarySetConfig = registerStandardProprietarySetConfig;
exports.registerStandardProprietarySetData = registerStandardProprietarySetData;
exports.registerStandardProprietarySetConfigResponse = registerStandardProprietarySetConfigResponse;
exports.registerStandardProprietaryGetConfig = registerStandardProprietaryGetConfig;
exports.registerStandardProprietaryGetData = registerStandardProprietaryGetData;
exports.registerStandardShortCommand = registerStandardShortCommand;
exports.readAscii = readAscii;
exports.asciiToBytes = asciiToBytes;
exports.uint32ToBytesMSB = uint32ToBytesMSB;
exports.uint16ToBytesMSB = uint16ToBytesMSB;
const utils = require("../utils.js");
var SlaveState;
(function (SlaveState) {
    SlaveState[SlaveState["ERROR"] = 0] = "ERROR";
    SlaveState[SlaveState["READY"] = 1] = "READY";
    SlaveState[SlaveState["IDLE"] = 2] = "IDLE";
    SlaveState[SlaveState["HAVEID"] = 3] = "HAVEID";
    SlaveState[SlaveState["INUSE"] = 5] = "INUSE";
    SlaveState[SlaveState["PAUZED"] = 6] = "PAUZED";
    SlaveState[SlaveState["FINISHED"] = 7] = "FINISHED";
    SlaveState[SlaveState["MANUAL"] = 8] = "MANUAL";
    SlaveState[SlaveState["OFFLINE"] = 9] = "OFFLINE";
    //CTRL_CMD_SHORT_MIN
})(SlaveState || (exports.SlaveState = SlaveState = {}));
var PrevFrameState;
(function (PrevFrameState) {
    PrevFrameState[PrevFrameState["OK"] = 0] = "OK";
    PrevFrameState[PrevFrameState["REJECT"] = 1] = "REJECT";
    PrevFrameState[PrevFrameState["BAD"] = 2] = "BAD";
    PrevFrameState[PrevFrameState["NOT_READY"] = 3] = "NOT_READY";
})(PrevFrameState || (exports.PrevFrameState = PrevFrameState = {}));
class CommandManagager {
    constructor() {
        this._commands = [];
    }
    register(createCommand) {
        this._commands.push(createCommand);
    }
    apply(buffer, monitor) {
        this._commands.forEach((command) => {
            command(buffer, monitor);
        });
    }
}
exports.CommandManagager = CommandManagager;
exports.commandManager = new CommandManagager();
function registerStandardSet(functionName, command, setParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: false,
                command: command,
                data: setParams(params),
                onError: params.onError
            });
            return buffer;
        };
    });
}
function registerStandardSetConfig(functionName, command, setParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: false,
                command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
                detailCommand: command,
                data: setParams(params),
                onError: params.onError
            });
            return buffer;
        };
    });
}
function registerStandardGetConfig(functionName, detailCommand, converter) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: true,
                command: 26 /* defs.LONG_CFG_CMDS.SETUSERCFG1_CMD */,
                detailCommand: detailCommand,
                onDataReceived: (data) => { params.onDataReceived(converter(data)); },
                onError: params.onError
            });
            return buffer;
        };
    });
}
function registerStandardShortGet(functionName, command, converter) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: true,
                command: command,
                onDataReceived: (data) => { params.onDataReceived(converter(data)); },
                onError: params.onError
            });
            return buffer;
        };
    });
}
//
//Proprietary Short Set Configuration Commands 
//C2 Proprietary Long Set Configuration Commands
function registerStandardProprietarySetConfig(functionName, command, setParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: false,
                command: 118 /* defs.LONG_PMPROPRIETARY_CMDS.SETPMCFG_CMD */,
                detailCommand: command,
                data: setParams(params),
                onError: params.onError
            });
            return buffer;
        };
    });
}
//Proprietary Short Set Data Commands 
//C2 Proprietary Long Set Data Commands
function registerStandardProprietarySetData(functionName, command, setParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: false,
                command: 119 /* defs.LONG_PMPROPRIETARY_CMDS.SETPMDATA_CMD */,
                detailCommand: command,
                data: setParams(params),
                onError: params.onError
            });
            return buffer;
        };
    });
}
//Proprietary Long Set Configuration Command which also reads the response (result) byte
//needed for commands like the usb authentication which return a result
function registerStandardProprietarySetConfigResponse(functionName, command, setParams, converter) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: true,
                command: 118 /* defs.LONG_PMPROPRIETARY_CMDS.SETPMCFG_CMD */,
                detailCommand: command,
                data: setParams(params),
                onDataReceived: (data) => { if (params.onDataReceived)
                    params.onDataReceived(converter(data)); },
                onError: params.onError
            });
            return buffer;
        };
    });
}
//hoofdstuk C2 Proprietary Short Get Configuration (GETPMCFG wrapper)
//Values are returned in the raw PM units, the same units as used by the set commands.
//getParams is optional, only needed for the long get commands which send data (like the user number)
function registerStandardProprietaryGetConfig(functionName, detailCommand, converter, getParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: true,
                command: 126 /* defs.PROPRIETARY_GET_CMDS.GETPMCFG_CMD */,
                detailCommand: detailCommand,
                data: getParams ? getParams(params) : undefined,
                onDataReceived: (data) => { if (params.onDataReceived)
                    params.onDataReceived(converter(data)); },
                onError: params.onError
            });
            return buffer;
        };
    });
}
//C2 Proprietary Short Get Data Commands (GETPMDATA wrapper)
//All values are returned in raw PM units, most significant byte first.
//Times are in 0.01 seconds and distances in meters (checked on a PM5: split distance 52 at 52.8 m rowed).
//getParams is optional, only needed for the long get commands which send data (like the block length)
function registerStandardProprietaryGetData(functionName, detailCommand, converter, getParams) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: true,
                command: 127 /* defs.PROPRIETARY_GET_CMDS.GETPMDATA_CMD */,
                detailCommand: detailCommand,
                data: getParams ? getParams(params) : undefined,
                onDataReceived: (data) => { if (params.onDataReceived)
                    params.onDataReceived(converter(data)); },
                onError: params.onError
            });
            return buffer;
        };
    });
}
//Short command without response data, only the status byte is returned (like goReady, goIdle)
function registerStandardShortCommand(functionName, command) {
    exports.commandManager.register((buffer, monitor) => {
        buffer[functionName] = function (params) {
            buffer.addRawCommand({
                waitForResponse: false,
                command: command,
                onError: params ? params.onError : undefined
            });
            return buffer;
        };
    });
}
//----------------  conversion helpers for the response data ----------
/** read a fixed length ascii string, trailing zero bytes and spaces are removed */
function readAscii(data, offset, length) {
    var result = "";
    var end = Math.min(offset + length, data.byteLength);
    for (var i = offset; i < end; i++) {
        var c = data.getUint8(i);
        if (c === 0)
            break;
        result += String.fromCharCode(c);
    }
    return result.trim();
}
/** convert a string to a fixed length ascii byte array, padded with zeros */
function asciiToBytes(value, length) {
    var result = [];
    for (var i = 0; i < length; i++)
        result.push(value && i < value.length ? (value.charCodeAt(i) & 0xFF) : 0);
    return result;
}
/** a 4 byte value as an array of bytes, most significant byte first */
function uint32ToBytesMSB(value) {
    return [utils.getByte(value, 3), utils.getByte(value, 2), utils.getByte(value, 1), utils.getByte(value, 0)];
}
/** a 2 byte value as an array of bytes, most significant byte first */
function uint16ToBytesMSB(value) {
    return [utils.getByte(value, 1), utils.getByte(value, 0)];
}
