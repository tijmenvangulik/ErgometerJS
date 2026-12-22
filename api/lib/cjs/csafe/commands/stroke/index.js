"use strict";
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
__exportStar(require("./getCadence.js"), exports);
__exportStar(require("./getDragFactor.js"), exports);
__exportStar(require("./getFlywheelSpeed.js"), exports);
__exportStar(require("./getPace.js"), exports);
__exportStar(require("./getPower.js"), exports);
__exportStar(require("./getPowerCurve.js"), exports);
__exportStar(require("./getStroke500mPace.js"), exports);
__exportStar(require("./getStrokeCaloricBurnRate.js"), exports);
__exportStar(require("./getStrokePower.js"), exports);
__exportStar(require("./getStrokeRate.js"), exports);
__exportStar(require("./getStrokeRateState.js"), exports);
__exportStar(require("./getStrokeState.js"), exports);
__exportStar(require("./getStrokeStats.js"), exports);
