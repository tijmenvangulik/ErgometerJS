/**
 * Created by tijmen on 19-01-16.
 *
 * Extensible frame work so you can add your own csafe commands to the buffer
 *
 * this is the core, you do not have to change this code.
 *
 */
import * as utils from "../utils.js";
export var SlaveState =
/* @__PURE__ */ (function (SlaveState) {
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
return SlaveState; })({});
export var PrevFrameState =
/* @__PURE__ */ (function (PrevFrameState) {
    PrevFrameState[PrevFrameState["OK"] = 0] = "OK";
    PrevFrameState[PrevFrameState["REJECT"] = 1] = "REJECT";
    PrevFrameState[PrevFrameState["BAD"] = 2] = "BAD";
    PrevFrameState[PrevFrameState["NOT_READY"] = 3] = "NOT_READY";
return PrevFrameState; })({});
export class CommandManagager {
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
export var commandManager = new CommandManagager();
export function registerStandardSet(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardSetConfig(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardGetConfig(functionName, detailCommand, converter) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardShortGet(functionName, command, converter) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardProprietarySetConfig(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardProprietarySetData(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardProprietarySetConfigResponse(functionName, command, setParams, converter) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardProprietaryGetConfig(functionName, detailCommand, converter, getParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardProprietaryGetData(functionName, detailCommand, converter, getParams) {
    commandManager.register((buffer, monitor) => {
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
export function registerStandardShortCommand(functionName, command) {
    commandManager.register((buffer, monitor) => {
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
export function readAscii(data, offset, length) {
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
export function asciiToBytes(value, length) {
    var result = [];
    for (var i = 0; i < length; i++)
        result.push(value && i < value.length ? (value.charCodeAt(i) & 0xFF) : 0);
    return result;
}
/** a 4 byte value as an array of bytes, most significant byte first */
export function uint32ToBytesMSB(value) {
    return [utils.getByte(value, 3), utils.getByte(value, 2), utils.getByte(value, 1), utils.getByte(value, 0)];
}
/** a 2 byte value as an array of bytes, most significant byte first */
export function uint16ToBytesMSB(value) {
    return [utils.getByte(value, 1), utils.getByte(value, 0)];
}
//# sourceMappingURL=command_core.js.map