"use strict";
/**
 * Created by tijmen on 25-12-15.
 */
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getByte = getByte;
exports.copyArrayBuffer = copyArrayBuffer;
exports.getUint24 = getUint24;
exports.bufferToString = bufferToString;
exports.valueToNullValue = valueToNullValue;
exports.isDefined = isDefined;
exports.toHexString = toHexString;
exports.typedArrayToHexString = typedArrayToHexString;
exports.hexStringToTypedArray = hexStringToTypedArray;
exports.getTime = getTime;
exports.promiseAllSync = promiseAllSync;
/** @internal */
function getByte(value, byteIndex) {
    return (value >> (byteIndex * 8)) & 255;
}
/** @internal */
function copyArrayBuffer(src) {
    var dst = new ArrayBuffer(src.byteLength);
    new Uint8Array(dst).set(new Uint8Array(src));
    return dst;
}
/**
* Interpret byte buffer as unsigned little endian 32 bit integer.
* Returns converted number.
* @param {ArrayBuffer} data - Input buffer.
* @param {number} offset - Start of data.
* @return Converted number.
* @public
*/
/** @internal */
function getUint24(data, offset) {
    return (data.getUint8(offset + 2) << 16) +
        (data.getUint8(offset + 1) << 8) +
        (data.getUint8(offset));
}
/** @internal */
function bufferToString(buf) {
    return String.fromCharCode.apply(null, new Uint8Array(buf));
}
/** @internal */
function valueToNullValue(value, nullValue) {
    if (value == nullValue)
        return null;
    else
        return value;
}
/** @internal */
function isDefined(variable) {
    return typeof variable !== 'undefined';
}
/**
 * Takes a ArrayBuffer or TypedArray and returns its hexadecimal representation.
 * No spaces or linebreaks.
 * @param data
 * @public
 */
/**
 * Returns the integer i in hexadecimal string form,
 * with leading zeroes, such that
 * the resulting string is at least byteCount*2 characters long.
 * @param {int} i
 * @param {int} byteCount
 * @public
 */
/** @internal */
function toHexString(i, byteCount) {
    var string = (new Number(i)).toString(16);
    while (string.length < byteCount * 2) {
        string = '0' + string;
    }
    return string;
}
/**
 * Takes a ArrayBuffer or TypedArray and returns its hexadecimal representation.
 * No spaces or linebreaks.
 * @param data
 * @public
 **/
/** @internal */
function typedArrayToHexString(data, addComma = false) {
    // view data as a Uint8Array, unless it already is one.
    if (data.buffer) {
        if (!(data instanceof Uint8Array))
            data = new Uint8Array(data.buffer);
    }
    else if (data instanceof ArrayBuffer) {
        data = new Uint8Array(data);
    }
    else {
        throw "not an ArrayBuffer or TypedArray.";
    }
    var str = '';
    for (var i = 0; i < data.length; i++) {
        if (addComma && str)
            str += ',';
        str += toHexString(data[i], 1);
    }
    return str;
}
/** @internal */
function hexStringToTypedArray(hexData) {
    if (hexData.length % 2 != 0)
        throw "Wrong hexData string: " + hexData;
    var length = hexData.length / 2;
    var result = new Uint8Array(length);
    for (var i = 0; i < length; i++) {
        result[i] = parseInt(hexData.substring(i * 2, i * 2 + 2), 16);
    }
    return result;
}
/** @internal */
function getTime() {
    return new Date().getTime();
}
/** @internal */
function promiseAllSync(promisses) {
    var first = promisses.shift();
    if (typeof first == "undefined" || !first)
        return Promise.resolve();
    return first.then(() => {
        return promiseAllSync(promisses);
    }, e => console.error(e));
}
__exportStar(require("./functionQueue.js"), exports);
