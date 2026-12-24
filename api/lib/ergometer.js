/*!
 * ErgometerJS, https://github.com/tijmenvangulik/ErgometerJS
 * Copyright Tijmen van Gulik, licensed under the Apache License, Version 2.0
 * http://www.apache.org/licenses/LICENSE-2.0
 */
var ergometer = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __name = (target, value) => __defProp(target, "name", { value, configurable: true });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // api/lib/esm/index.js
  var index_exports = {};
  __export(index_exports, {
    CSAFE_TIME_OUT_ERROR: () => CSAFE_TIME_OUT_ERROR,
    HeartRateMonitorBle: () => HeartRateMonitorBle,
    LogLevel: () => LogLevel,
    MonitorBase: () => MonitorBase,
    MonitorConnectionState: () => MonitorConnectionState,
    PerformanceMonitorBase: () => PerformanceMonitorBase,
    PerformanceMonitorBle: () => PerformanceMonitorBle,
    PerformanceMonitorUsb: () => PerformanceMonitorUsb,
    StrokeData: () => StrokeData,
    TrainingData: () => TrainingData,
    UsbDevice: () => UsbDevice,
    WaitResponseBuffer: () => WaitResponseBuffer,
    ble: () => ble_exports,
    bleCentral: () => DriverBleCentral_exports,
    csafe: () => csafe_exports,
    pubSub: () => pubsub_exports,
    usb: () => usb_exports,
    utils: () => utils_exports
  });

  // api/lib/esm/pubsub.js
  var pubsub_exports = {};
  __export(pubsub_exports, {
    Event: () => Event,
    PubSub: () => PubSub
  });
  var _PubSub = class _PubSub {
    constructor() {
      this.registry = {};
    }
    pub(name, ...args) {
      if (!this.registry[name])
        return;
      this.registry[name].forEach((x) => {
        try {
          x.func.apply(x.object, args);
        } catch (e) {
          console.log(e);
        }
      });
    }
    pubASync(name, ...args) {
      if (!this.registry[name])
        return;
      this.registry[name].forEach((x) => {
        setTimeout(function() {
          x.func.apply(x.object, args);
        }, 0);
      });
    }
    sub(applyObject, name, fn) {
      var evnt = this.registry[name];
      var newItem = { object: applyObject, func: fn };
      if (!evnt) {
        this.registry[name] = [newItem];
      } else {
        var funcExists = false;
        evnt.forEach(function(item) {
          if (item.func == fn)
            funcExists = true;
        });
        if (!funcExists)
          evnt.push(newItem);
      }
      this.pub("subscribed", name, this.subscribeCount(name));
    }
    unsub(name, fn) {
      var evnt = this.registry[name];
      if (evnt) {
        for (var i = evnt.length - 1; i >= 0; i--) {
          if (evnt[i].func == fn)
            evnt.splice(i, 1);
        }
      }
      this.pub("unsubscribed", name, this.subscribeCount(name));
    }
    subscribeCount(name) {
      var evnt = this.registry[name];
      if (evnt)
        return evnt.length;
      else
        return 0;
    }
  };
  __name(_PubSub, "PubSub");
  var PubSub = _PubSub;
  var _Event = class _Event {
    constructor() {
      this._subscribed = [];
    }
    doChangedEvent() {
      if (this._subScriptionChangedEvent) {
        this._subScriptionChangedEvent(this, this.count);
      }
    }
    findSubscription(applyObject, event) {
      for (let item of this._subscribed) {
        if (item.func == event && item.object == applyObject)
          return item;
      }
      return null;
    }
    sub(applyObject, event) {
      var newItem = this.findSubscription(applyObject, event);
      if (!newItem) {
        newItem = { object: applyObject, func: event };
        this._subscribed.push(newItem);
        this.doChangedEvent();
      }
    }
    unsub(event) {
      for (var i = this._subscribed.length - 1; i >= 0; i--) {
        if (this._subscribed[i].func == event)
          this._subscribed.splice(i, 1);
      }
      this.doChangedEvent();
    }
    doPub(args) {
      this._subscribed.forEach((item) => {
        try {
          item.func.apply(item.object, args);
        } catch (e) {
          console.error(e);
        }
      });
    }
    get pub() {
      var pubsub = this;
      var func = /* @__PURE__ */ __name((...args) => {
        pubsub.doPub(args);
      }, "func");
      return func;
    }
    get pubAsync() {
      var pubsub = this;
      var func = /* @__PURE__ */ __name((...args) => {
        setTimeout(() => {
          pubsub.doPub(args);
        });
      }, "func");
      return func;
    }
    get count() {
      return this._subscribed.length;
    }
    registerChangedEvent(func) {
      this._subScriptionChangedEvent = func;
    }
  };
  __name(_Event, "Event");
  var Event = _Event;

  // api/lib/esm/monitorBase.js
  var LogLevel;
  (function(LogLevel2) {
    LogLevel2[LogLevel2["error"] = 0] = "error";
    LogLevel2[LogLevel2["info"] = 1] = "info";
    LogLevel2[LogLevel2["debug"] = 2] = "debug";
    LogLevel2[LogLevel2["trace"] = 3] = "trace";
  })(LogLevel || (LogLevel = {}));
  var MonitorConnectionState;
  (function(MonitorConnectionState2) {
    MonitorConnectionState2[MonitorConnectionState2["inactive"] = 0] = "inactive";
    MonitorConnectionState2[MonitorConnectionState2["deviceReady"] = 1] = "deviceReady";
    MonitorConnectionState2[MonitorConnectionState2["scanning"] = 2] = "scanning";
    MonitorConnectionState2[MonitorConnectionState2["connecting"] = 3] = "connecting";
    MonitorConnectionState2[MonitorConnectionState2["connected"] = 4] = "connected";
    MonitorConnectionState2[MonitorConnectionState2["servicesFound"] = 5] = "servicesFound";
    MonitorConnectionState2[MonitorConnectionState2["readyForCommunication"] = 6] = "readyForCommunication";
  })(MonitorConnectionState || (MonitorConnectionState = {}));
  var _MonitorBase = class _MonitorBase {
    /**
    * By default it the logEvent will return errors if you want more debug change the log level
    * @returns {LogLevel}
    */
    get logEvent() {
      return this._logEvent;
    }
    constructor() {
      this._logEvent = new Event();
      this._logLevel = LogLevel.error;
      this._connectionStateChangedEvent = new Event();
      this._connectionState = MonitorConnectionState.inactive;
      this.initialize();
    }
    initialize() {
    }
    get logLevel() {
      return this._logLevel;
    }
    /**
     * By default it the logEvent will return errors if you want more debug change the log level
     * @param value
     */
    set logLevel(value) {
      this._logLevel = value;
    }
    disconnect() {
    }
    /**
     * read the current connection state
     * @returns {MonitorConnectionState}
     */
    get connectionState() {
      return this._connectionState;
    }
    connected() {
    }
    /**
     * event which is called when the connection state is changed. For example this way you
     * can check if the device is disconnected.
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<ConnectionStateChangedEvent>}
     */
    get connectionStateChangedEvent() {
      return this._connectionStateChangedEvent;
    }
    debugInfo(info) {
      if (this.logLevel >= LogLevel.debug)
        this.logEvent.pub(info, LogLevel.debug);
    }
    /**
     *
     * @param info
     */
    showInfo(info) {
      if (this.logLevel >= LogLevel.info)
        this.logEvent.pub(info, LogLevel.info);
    }
    /**
     * Print debug info to console and application UI.
     * @param info
     */
    traceInfo(info) {
      if (this.logLevel >= LogLevel.trace)
        this.logEvent.pub(info, LogLevel.trace);
    }
    /**
     * call the global error hander and call the optional error handler if given
     * @param error
     */
    handleError(error, errorFn) {
      if (this.logLevel >= LogLevel.error)
        this.logEvent.pub(error, LogLevel.error);
      if (errorFn)
        errorFn(error);
    }
    /**
     * Get an error function which adds the errorDescription to the error ,cals the global and an optional local funcion
     * @param errorDescription
     * @param errorFn
     */
    getErrorHandlerFunc(errorDescription, errorFn) {
      return (e) => {
        this.handleError(errorDescription + ":" + e.toString(), errorFn);
      };
    }
    beforeConnected() {
    }
    /**
     *
     * @param value
     */
    changeConnectionState(value) {
      if (this._connectionState != value) {
        var oldValue = this._connectionState;
        this._connectionState = value;
        if (value == MonitorConnectionState.connected) {
          this.beforeConnected();
        }
        this.connectionStateChangedEvent.pub(oldValue, value);
        if (value == MonitorConnectionState.connected) {
          this.connected();
        }
      }
    }
  };
  __name(_MonitorBase, "MonitorBase");
  var MonitorBase = _MonitorBase;

  // api/lib/esm/csafe/index.js
  var csafe_exports = {};
  __export(csafe_exports, {
    CommandManagager: () => CommandManagager,
    asciiToBytes: () => asciiToBytes,
    commandManager: () => commandManager,
    defs: () => typedefinitions_exports,
    readAscii: () => readAscii,
    registerStandardGetConfig: () => registerStandardGetConfig,
    registerStandardProprietaryGetConfig: () => registerStandardProprietaryGetConfig,
    registerStandardProprietaryGetData: () => registerStandardProprietaryGetData,
    registerStandardProprietarySetConfig: () => registerStandardProprietarySetConfig,
    registerStandardProprietarySetConfigResponse: () => registerStandardProprietarySetConfigResponse,
    registerStandardProprietarySetData: () => registerStandardProprietarySetData,
    registerStandardSet: () => registerStandardSet,
    registerStandardSetConfig: () => registerStandardSetConfig,
    registerStandardShortCommand: () => registerStandardShortCommand,
    registerStandardShortGet: () => registerStandardShortGet,
    uint16ToBytesMSB: () => uint16ToBytesMSB,
    uint32ToBytesMSB: () => uint32ToBytesMSB
  });

  // api/lib/esm/csafe/typedefinitions.js
  var typedefinitions_exports = {};
  __export(typedefinitions_exports, {
    ACK_FLG: () => ACK_FLG,
    AUDIO_CMD_LONG_MIN: () => AUDIO_CMD_LONG_MIN,
    AUDIO_CMD_SHORT_MIN: () => AUDIO_CMD_SHORT_MIN,
    AUTOSTATUS_FLG: () => AUTOSTATUS_FLG,
    BASE_YEAR: () => BASE_YEAR,
    BURN_CALORIESPERHOUR_0_0: () => BURN_CALORIESPERHOUR_0_0,
    BURN_CALORIESPERMINUTE_0_0: () => BURN_CALORIESPERMINUTE_0_0,
    CADENCE_FLOORSPERMINUTE_0_0: () => CADENCE_FLOORSPERMINUTE_0_0,
    CADENCE_FLOORSPERMINUTE_0_1: () => CADENCE_FLOORSPERMINUTE_0_1,
    CADENCE_REVSPERMINUTE_0_0: () => CADENCE_REVSPERMINUTE_0_0,
    CADENCE_STEPSPERMINUTE_0_0: () => CADENCE_STEPSPERMINUTE_0_0,
    CADENCE_STRIDESPERMINUTE_0_0: () => CADENCE_STRIDESPERMINUTE_0_0,
    CADENCE_STROKESPERMINUTE_0_0: () => CADENCE_STROKESPERMINUTE_0_0,
    CAPCODE_POWER: () => CAPCODE_POWER,
    CAPCODE_PROTOCOL: () => CAPCODE_PROTOCOL,
    CAPCODE_TEXT: () => CAPCODE_TEXT,
    CAP_CMD_LONG_MIN: () => CAP_CMD_LONG_MIN,
    CFG_CMD_LONG_MIN: () => CFG_CMD_LONG_MIN,
    CLASS_ID: () => CLASS_ID,
    CMDUPLIST_MAXSIZE: () => CMDUPLIST_MAXSIZE,
    CTRL_CMD_LONG_MIN: () => CTRL_CMD_LONG_MIN,
    CTRL_CMD_SHORT_MIN: () => CTRL_CMD_SHORT_MIN,
    DATA_CMD_LONG_MIN: () => DATA_CMD_LONG_MIN,
    DATA_CMD_SHORT_MIN: () => DATA_CMD_SHORT_MIN,
    DEFAULT_CMDUPLIST_INTERVAL: () => DEFAULT_CMDUPLIST_INTERVAL,
    DEFAULT_ID: () => DEFAULT_ID,
    DEFAULT_IDDIGITS: () => DEFAULT_IDDIGITS,
    DEFAULT_SLAVESTATE_TIMEOUT: () => DEFAULT_SLAVESTATE_TIMEOUT,
    DEFAULT_STATUSUPDATE_INTERVAL: () => DEFAULT_STATUSUPDATE_INTERVAL,
    DESTINATION_ADDR_BROADCAST: () => DESTINATION_ADDR_BROADCAST,
    DESTINATION_ADDR_ERG_DEFAULT: () => DESTINATION_ADDR_ERG_DEFAULT,
    DESTINATION_ADDR_ERG_MASTER: () => DESTINATION_ADDR_ERG_MASTER,
    DESTINATION_ADDR_HOST: () => DESTINATION_ADDR_HOST,
    DISTANCE_CM_0_0: () => DISTANCE_CM_0_0,
    DISTANCE_FEET_0_0: () => DISTANCE_FEET_0_0,
    DISTANCE_FEET_1_0: () => DISTANCE_FEET_1_0,
    DISTANCE_FLOORS_0_0: () => DISTANCE_FLOORS_0_0,
    DISTANCE_FLOORS_0_1: () => DISTANCE_FLOORS_0_1,
    DISTANCE_INCH_0_0: () => DISTANCE_INCH_0_0,
    DISTANCE_KM_0_0: () => DISTANCE_KM_0_0,
    DISTANCE_KM_0_1: () => DISTANCE_KM_0_1,
    DISTANCE_KM_0_2: () => DISTANCE_KM_0_2,
    DISTANCE_METER_0_0: () => DISTANCE_METER_0_0,
    DISTANCE_METER_0_1: () => DISTANCE_METER_0_1,
    DISTANCE_MILE_0_0: () => DISTANCE_MILE_0_0,
    DISTANCE_MILE_0_1: () => DISTANCE_MILE_0_1,
    DISTANCE_MILE_0_2: () => DISTANCE_MILE_0_2,
    DISTANCE_MILE_0_3: () => DISTANCE_MILE_0_3,
    DISTANCE_REVS_0_0: () => DISTANCE_REVS_0_0,
    DISTANCE_STEPS_0_0: () => DISTANCE_STEPS_0_0,
    DISTANCE_STRIDES_0_0: () => DISTANCE_STRIDES_0_0,
    DISTANCE_STROKES_0_0: () => DISTANCE_STROKES_0_0,
    ENERGY_CALORIES_0_0: () => ENERGY_CALORIES_0_0,
    ENERGY_FOOTLB_0_0: () => ENERGY_FOOTLB_0_0,
    ENERGY_INCHLB_0_0: () => ENERGY_INCHLB_0_0,
    ENERGY_NM_0_0: () => ENERGY_NM_0_0,
    ERRORCODE_FORMAT_CNT: () => ERRORCODE_FORMAT_CNT,
    EXTERNCONTROL_FLG: () => EXTERNCONTROL_FLG,
    EXT_FRAME_ADDR_LEN: () => EXT_FRAME_ADDR_LEN,
    EXT_FRAME_START_BYTE: () => EXT_FRAME_START_BYTE,
    FORCEPLOT_BLOCKSIZE: () => FORCEPLOT_BLOCKSIZE,
    FRAMECNT_FLG: () => FRAMECNT_FLG,
    FRAME_CHKSUM_LEN: () => FRAME_CHKSUM_LEN,
    FRAME_END_BYTE: () => FRAME_END_BYTE,
    FRAME_EXT_TYPE: () => FRAME_EXT_TYPE,
    FRAME_FLG_LEN: () => FRAME_FLG_LEN,
    FRAME_MAXSIZE: () => FRAME_MAXSIZE,
    FRAME_MAX_STUFF_OFFSET_BYTE: () => FRAME_MAX_STUFF_OFFSET_BYTE,
    FRAME_START_BYTE: () => FRAME_START_BYTE,
    FRAME_STD_TYPE: () => FRAME_STD_TYPE,
    FRAME_STUFF_BYTE: () => FRAME_STUFF_BYTE,
    GETPMCFG_CMD_LONG_MIN: () => GETPMCFG_CMD_LONG_MIN,
    GETPMCFG_CMD_SHORT_MIN: () => GETPMCFG_CMD_SHORT_MIN,
    GETPMDATA_CMD_LONG_MIN: () => GETPMDATA_CMD_LONG_MIN,
    GETPMDATA_CMD_SHORT_MIN: () => GETPMDATA_CMD_SHORT_MIN,
    GRADE_PERCENT_0_0: () => GRADE_PERCENT_0_0,
    GRADE_PERCENT_0_1: () => GRADE_PERCENT_0_1,
    GRADE_PERCENT_0_2: () => GRADE_PERCENT_0_2,
    HEARTBEAT_BLOCKSIZE: () => HEARTBEAT_BLOCKSIZE,
    HMS_FORMAT_CNT: () => HMS_FORMAT_CNT,
    IDDIGITS_MAX: () => IDDIGITS_MAX,
    IDDIGITS_MIN: () => IDDIGITS_MIN,
    IDLE_SLAVESTATE_TIMEOUT: () => IDLE_SLAVESTATE_TIMEOUT,
    INTERFRAMEGAP_MIN: () => INTERFRAMEGAP_MIN,
    INUSE_SLAVESTATE_TIMEOUT: () => INUSE_SLAVESTATE_TIMEOUT,
    KG_TO_LBS: () => KG_TO_LBS,
    LBS_TO_KG: () => LBS_TO_KG,
    LONG_CMD_BYTE_CNT_OFFSET: () => LONG_CMD_BYTE_CNT_OFFSET,
    LONG_CMD_HDR_LENGTH: () => LONG_CMD_HDR_LENGTH,
    MANUAL_ID: () => MANUAL_ID,
    MANUFACTURE_ID: () => MANUFACTURE_ID,
    MEMORY_BLOCKSIZE: () => MEMORY_BLOCKSIZE,
    MISC_BEATSPERMINUTE_0_0: () => MISC_BEATSPERMINUTE_0_0,
    MISC_BEATS_0_0: () => MISC_BEATS_0_0,
    MODEL_NUM: () => MODEL_NUM,
    PACE_MINUTEPERKM_0_0: () => PACE_MINUTEPERKM_0_0,
    PACE_MINUTEPERMILE_0_0: () => PACE_MINUTEPERMILE_0_0,
    PACE_SECONDSPERKM_0_0: () => PACE_SECONDSPERKM_0_0,
    PACE_SECONDSPERMILE_0_0: () => PACE_SECONDSPERMILE_0_0,
    PAUSED_SLAVESTATE_TIMEOUT: () => PAUSED_SLAVESTATE_TIMEOUT,
    PMPROPRIETARY_CMD_LONG_MIN: () => PMPROPRIETARY_CMD_LONG_MIN,
    POWER_WATTS_0_0: () => POWER_WATTS_0_0,
    PREVBAD_FLG: () => PREVBAD_FLG,
    PREVFRAMESTATUS_MSK: () => PREVFRAMESTATUS_MSK,
    PREVNOTRDY_FLG: () => PREVNOTRDY_FLG,
    PREVOK_FLG: () => PREVOK_FLG,
    PREVREJECT_FLG: () => PREVREJECT_FLG,
    RSP_HDR_LENGTH: () => RSP_HDR_LENGTH,
    SERIALNUM_DIGITS: () => SERIALNUM_DIGITS,
    SETPMCFG_CMD_LONG_MIN: () => SETPMCFG_CMD_LONG_MIN,
    SETPMCFG_CMD_SHORT_MIN: () => SETPMCFG_CMD_SHORT_MIN,
    SETPMDATA_CMD_LONG_MIN: () => SETPMDATA_CMD_LONG_MIN,
    SETPMDATA_CMD_SHORT_MIN: () => SETPMDATA_CMD_SHORT_MIN,
    SHORT_CMD_TYPE_MSK: () => SHORT_CMD_TYPE_MSK,
    SLAVESTATE_ERR_FLG: () => SLAVESTATE_ERR_FLG,
    SLAVESTATE_FINISH_FLG: () => SLAVESTATE_FINISH_FLG,
    SLAVESTATE_HAVEID_FLG: () => SLAVESTATE_HAVEID_FLG,
    SLAVESTATE_IDLE_FLG: () => SLAVESTATE_IDLE_FLG,
    SLAVESTATE_INUSE_FLG: () => SLAVESTATE_INUSE_FLG,
    SLAVESTATE_MANUAL_FLG: () => SLAVESTATE_MANUAL_FLG,
    SLAVESTATE_MSK: () => SLAVESTATE_MSK,
    SLAVESTATE_OFFLINE_FLG: () => SLAVESTATE_OFFLINE_FLG,
    SLAVESTATE_PAUSE_FLG: () => SLAVESTATE_PAUSE_FLG,
    SLAVESTATE_RDY_FLG: () => SLAVESTATE_RDY_FLG,
    SPEED_FEETPERMINUTE_0_0: () => SPEED_FEETPERMINUTE_0_0,
    SPEED_KMPERHOUR_0_0: () => SPEED_KMPERHOUR_0_0,
    SPEED_KMPERHOUR_0_1: () => SPEED_KMPERHOUR_0_1,
    SPEED_KMPERHOUR_0_2: () => SPEED_KMPERHOUR_0_2,
    SPEED_METERPERMINUTE_0_0: () => SPEED_METERPERMINUTE_0_0,
    SPEED_MILEPERHOUR_0_0: () => SPEED_MILEPERHOUR_0_0,
    SPEED_MILEPERHOUR_0_1: () => SPEED_MILEPERHOUR_0_1,
    SPEED_MILEPERHOUR_0_2: () => SPEED_MILEPERHOUR_0_2,
    STATUS_CMD_SHORT_MIN: () => STATUS_CMD_SHORT_MIN,
    TEXTCFG_CMD_LONG_MIN: () => TEXTCFG_CMD_LONG_MIN,
    TEXTCFG_CMD_SHORT_MIN: () => TEXTCFG_CMD_SHORT_MIN,
    TEXTSTATUS_CMD_LONG_MIN: () => TEXTSTATUS_CMD_LONG_MIN,
    TEXTSTATUS_CMD_SHORT_MIN: () => TEXTSTATUS_CMD_SHORT_MIN,
    UNITS_TYPE: () => UNITS_TYPE,
    UPLIST_FLG: () => UPLIST_FLG,
    UPSTATUS_FLG: () => UPSTATUS_FLG,
    WEIGHT_KG_0_0: () => WEIGHT_KG_0_0,
    WEIGHT_KG_0_1: () => WEIGHT_KG_0_1,
    WEIGHT_LBS_0_0: () => WEIGHT_LBS_0_0,
    WEIGHT_LBS_0_1: () => WEIGHT_LBS_0_1,
    YMD_FORMAT_CNT: () => YMD_FORMAT_CNT
  });
  var EXT_FRAME_START_BYTE = 240;
  var FRAME_START_BYTE = 241;
  var FRAME_END_BYTE = 242;
  var FRAME_STUFF_BYTE = 243;
  var FRAME_MAX_STUFF_OFFSET_BYTE = 3;
  var FRAME_FLG_LEN = 2;
  var EXT_FRAME_ADDR_LEN = 2;
  var FRAME_CHKSUM_LEN = 1;
  var SHORT_CMD_TYPE_MSK = 128;
  var LONG_CMD_HDR_LENGTH = 2;
  var LONG_CMD_BYTE_CNT_OFFSET = 1;
  var RSP_HDR_LENGTH = 2;
  var FRAME_STD_TYPE = 0;
  var FRAME_EXT_TYPE = 1;
  var DESTINATION_ADDR_HOST = 0;
  var DESTINATION_ADDR_ERG_MASTER = 1;
  var DESTINATION_ADDR_BROADCAST = 255;
  var DESTINATION_ADDR_ERG_DEFAULT = 253;
  var FRAME_MAXSIZE = 96;
  var INTERFRAMEGAP_MIN = 50;
  var CMDUPLIST_MAXSIZE = 10;
  var MEMORY_BLOCKSIZE = 64;
  var FORCEPLOT_BLOCKSIZE = 32;
  var HEARTBEAT_BLOCKSIZE = 32;
  var MANUFACTURE_ID = 22;
  var CLASS_ID = 2;
  var MODEL_NUM = 5;
  var UNITS_TYPE = 0;
  var SERIALNUM_DIGITS = 9;
  var HMS_FORMAT_CNT = 3;
  var YMD_FORMAT_CNT = 3;
  var ERRORCODE_FORMAT_CNT = 3;
  var CTRL_CMD_LONG_MIN = 1;
  var CFG_CMD_LONG_MIN = 16;
  var DATA_CMD_LONG_MIN = 32;
  var AUDIO_CMD_LONG_MIN = 64;
  var TEXTCFG_CMD_LONG_MIN = 96;
  var TEXTSTATUS_CMD_LONG_MIN = 101;
  var CAP_CMD_LONG_MIN = 112;
  var PMPROPRIETARY_CMD_LONG_MIN = 118;
  var CTRL_CMD_SHORT_MIN = 128;
  var STATUS_CMD_SHORT_MIN = 145;
  var DATA_CMD_SHORT_MIN = 160;
  var AUDIO_CMD_SHORT_MIN = 192;
  var TEXTCFG_CMD_SHORT_MIN = 224;
  var TEXTSTATUS_CMD_SHORT_MIN = 229;
  var GETPMCFG_CMD_SHORT_MIN = 128;
  var GETPMCFG_CMD_LONG_MIN = 80;
  var SETPMCFG_CMD_SHORT_MIN = 224;
  var SETPMCFG_CMD_LONG_MIN = 0;
  var GETPMDATA_CMD_SHORT_MIN = 160;
  var GETPMDATA_CMD_LONG_MIN = 104;
  var SETPMDATA_CMD_SHORT_MIN = 208;
  var SETPMDATA_CMD_LONG_MIN = 48;
  var PREVOK_FLG = 0;
  var PREVREJECT_FLG = 16;
  var PREVBAD_FLG = 32;
  var PREVNOTRDY_FLG = 48;
  var PREVFRAMESTATUS_MSK = 48;
  var SLAVESTATE_ERR_FLG = 0;
  var SLAVESTATE_RDY_FLG = 1;
  var SLAVESTATE_IDLE_FLG = 2;
  var SLAVESTATE_HAVEID_FLG = 3;
  var SLAVESTATE_INUSE_FLG = 5;
  var SLAVESTATE_PAUSE_FLG = 6;
  var SLAVESTATE_FINISH_FLG = 7;
  var SLAVESTATE_MANUAL_FLG = 8;
  var SLAVESTATE_OFFLINE_FLG = 9;
  var FRAMECNT_FLG = 128;
  var SLAVESTATE_MSK = 15;
  var AUTOSTATUS_FLG = 1;
  var UPSTATUS_FLG = 2;
  var UPLIST_FLG = 4;
  var ACK_FLG = 16;
  var EXTERNCONTROL_FLG = 64;
  var CAPCODE_PROTOCOL = 0;
  var CAPCODE_POWER = 1;
  var CAPCODE_TEXT = 2;
  var DISTANCE_MILE_0_0 = 1;
  var DISTANCE_MILE_0_1 = 2;
  var DISTANCE_MILE_0_2 = 3;
  var DISTANCE_MILE_0_3 = 4;
  var DISTANCE_FEET_0_0 = 5;
  var DISTANCE_INCH_0_0 = 6;
  var WEIGHT_LBS_0_0 = 7;
  var WEIGHT_LBS_0_1 = 8;
  var DISTANCE_FEET_1_0 = 10;
  var SPEED_MILEPERHOUR_0_0 = 16;
  var SPEED_MILEPERHOUR_0_1 = 17;
  var SPEED_MILEPERHOUR_0_2 = 18;
  var SPEED_FEETPERMINUTE_0_0 = 19;
  var DISTANCE_KM_0_0 = 33;
  var DISTANCE_KM_0_1 = 34;
  var DISTANCE_KM_0_2 = 35;
  var DISTANCE_METER_0_0 = 36;
  var DISTANCE_METER_0_1 = 37;
  var DISTANCE_CM_0_0 = 38;
  var WEIGHT_KG_0_0 = 39;
  var WEIGHT_KG_0_1 = 40;
  var SPEED_KMPERHOUR_0_0 = 48;
  var SPEED_KMPERHOUR_0_1 = 49;
  var SPEED_KMPERHOUR_0_2 = 50;
  var SPEED_METERPERMINUTE_0_0 = 51;
  var PACE_MINUTEPERMILE_0_0 = 55;
  var PACE_MINUTEPERKM_0_0 = 56;
  var PACE_SECONDSPERKM_0_0 = 57;
  var PACE_SECONDSPERMILE_0_0 = 58;
  var DISTANCE_FLOORS_0_0 = 65;
  var DISTANCE_FLOORS_0_1 = 66;
  var DISTANCE_STEPS_0_0 = 67;
  var DISTANCE_REVS_0_0 = 68;
  var DISTANCE_STRIDES_0_0 = 69;
  var DISTANCE_STROKES_0_0 = 70;
  var MISC_BEATS_0_0 = 71;
  var ENERGY_CALORIES_0_0 = 72;
  var GRADE_PERCENT_0_0 = 74;
  var GRADE_PERCENT_0_2 = 75;
  var GRADE_PERCENT_0_1 = 76;
  var CADENCE_FLOORSPERMINUTE_0_1 = 79;
  var CADENCE_FLOORSPERMINUTE_0_0 = 80;
  var CADENCE_STEPSPERMINUTE_0_0 = 81;
  var CADENCE_REVSPERMINUTE_0_0 = 82;
  var CADENCE_STRIDESPERMINUTE_0_0 = 83;
  var CADENCE_STROKESPERMINUTE_0_0 = 84;
  var MISC_BEATSPERMINUTE_0_0 = 85;
  var BURN_CALORIESPERMINUTE_0_0 = 86;
  var BURN_CALORIESPERHOUR_0_0 = 87;
  var POWER_WATTS_0_0 = 88;
  var ENERGY_INCHLB_0_0 = 90;
  var ENERGY_FOOTLB_0_0 = 91;
  var ENERGY_NM_0_0 = 92;
  var KG_TO_LBS = 2.2046;
  var LBS_TO_KG = 1 / KG_TO_LBS;
  var IDDIGITS_MIN = 2;
  var IDDIGITS_MAX = 5;
  var DEFAULT_IDDIGITS = 5;
  var DEFAULT_ID = 0;
  var MANUAL_ID = 999999999;
  var DEFAULT_SLAVESTATE_TIMEOUT = 20;
  var PAUSED_SLAVESTATE_TIMEOUT = 220;
  var INUSE_SLAVESTATE_TIMEOUT = 6;
  var IDLE_SLAVESTATE_TIMEOUT = 30;
  var BASE_YEAR = 1900;
  var DEFAULT_STATUSUPDATE_INTERVAL = 256;
  var DEFAULT_CMDUPLIST_INTERVAL = 256;

  // api/lib/esm/utils.js
  var utils_exports = {};
  __export(utils_exports, {
    FunctionQueue: () => FunctionQueue,
    bufferToString: () => bufferToString,
    copyArrayBuffer: () => copyArrayBuffer,
    getByte: () => getByte,
    getTime: () => getTime,
    getUint24: () => getUint24,
    hexStringToTypedArray: () => hexStringToTypedArray,
    isDefined: () => isDefined,
    promiseAllSync: () => promiseAllSync,
    toHexString: () => toHexString,
    typedArrayToHexString: () => typedArrayToHexString,
    valueToNullValue: () => valueToNullValue
  });

  // api/lib/esm/functionQueue.js
  var _FunctionQueue = class _FunctionQueue {
    /**
     * @param {*} value
     * @returns {LocalPromise}
     */
    resolveWith(value) {
      if (value && typeof value.then === "function") {
        return value;
      }
      return new Promise(function(resolve) {
        resolve(value);
      });
    }
    constructor(maxPendingPromises, maxQueuedPromises) {
      this.maxPendingPromises = Infinity;
      this.maxQueuedPromises = Infinity;
      this.pendingPromises = 0;
      this.queue = [];
      this.maxPendingPromises = typeof maxPendingPromises !== "undefined" ? maxPendingPromises : Infinity;
      this.maxQueuedPromises = typeof maxQueuedPromises !== "undefined" ? maxQueuedPromises : Infinity;
    }
    /**
     * @param {promiseGenerator}  a function which returns a promise
     * @param {context} the object which is the context where the function is called in
     * @param  {params} array of parameters for the function
     * @return {Promise} promise which is resolved when the function is acually called
     */
    add(promiseGenerator, context, ...params) {
      var self = this;
      return new Promise(function(resolve, reject) {
        if (self.queue.length >= self.maxQueuedPromises) {
          reject(new Error("Queue limit reached"));
          return;
        }
        self.queue.push({
          promiseGenerator,
          context,
          params,
          resolve,
          reject
        });
        self._dequeue();
      });
    }
    /**
     * Number of simultaneously running promises (which are resolving)
     *
     * @return {number}
     */
    getPendingLength() {
      return this.pendingPromises;
    }
    /**
     * Number of queued promises (which are waiting)
     *
     * @return {number}
     */
    getQueueLength() {
      return this.queue.length;
    }
    /**
     * @returns {boolean} true if first item removed from queue
     * @private
     */
    _dequeue() {
      var self = this;
      if (this.pendingPromises >= this.maxPendingPromises) {
        return false;
      }
      var item = this.queue.shift();
      if (!item) {
        return false;
      }
      try {
        this.pendingPromises++;
        self.resolveWith(item.promiseGenerator.apply(item.context, item.params)).then(function(value) {
          self.pendingPromises--;
          item.resolve(value);
          self._dequeue();
        }, function(err) {
          self.pendingPromises--;
          item.reject(err);
          self._dequeue();
        });
      } catch (err) {
        self.pendingPromises--;
        item.reject(err);
        self._dequeue();
      }
      return true;
    }
  };
  __name(_FunctionQueue, "FunctionQueue");
  var FunctionQueue = _FunctionQueue;

  // api/lib/esm/utils.js
  function getByte(value, byteIndex) {
    return value >> byteIndex * 8 & 255;
  }
  __name(getByte, "getByte");
  function copyArrayBuffer(src) {
    var dst = new ArrayBuffer(src.byteLength);
    new Uint8Array(dst).set(new Uint8Array(src));
    return dst;
  }
  __name(copyArrayBuffer, "copyArrayBuffer");
  function getUint24(data, offset) {
    return (data.getUint8(offset + 2) << 16) + (data.getUint8(offset + 1) << 8) + data.getUint8(offset);
  }
  __name(getUint24, "getUint24");
  function bufferToString(buf) {
    return String.fromCharCode.apply(null, new Uint8Array(buf));
  }
  __name(bufferToString, "bufferToString");
  function valueToNullValue(value, nullValue) {
    if (value == nullValue)
      return null;
    else
      return value;
  }
  __name(valueToNullValue, "valueToNullValue");
  function isDefined(variable) {
    return typeof variable !== "undefined";
  }
  __name(isDefined, "isDefined");
  function toHexString(i, byteCount) {
    var string = new Number(i).toString(16);
    while (string.length < byteCount * 2) {
      string = "0" + string;
    }
    return string;
  }
  __name(toHexString, "toHexString");
  function typedArrayToHexString(data, addComma = false) {
    if (data.buffer) {
      if (!(data instanceof Uint8Array))
        data = new Uint8Array(data.buffer);
    } else if (data instanceof ArrayBuffer) {
      data = new Uint8Array(data);
    } else {
      throw "not an ArrayBuffer or TypedArray.";
    }
    var str = "";
    for (var i = 0; i < data.length; i++) {
      if (addComma && str)
        str += ",";
      str += toHexString(data[i], 1);
    }
    return str;
  }
  __name(typedArrayToHexString, "typedArrayToHexString");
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
  __name(hexStringToTypedArray, "hexStringToTypedArray");
  function getTime() {
    return (/* @__PURE__ */ new Date()).getTime();
  }
  __name(getTime, "getTime");
  function promiseAllSync(promisses) {
    var first = promisses.shift();
    if (typeof first == "undefined" || !first)
      return Promise.resolve();
    return first.then(() => {
      return promiseAllSync(promisses);
    }, (e) => console.error(e));
  }
  __name(promiseAllSync, "promiseAllSync");

  // api/lib/esm/csafe/command_core.js
  var _CommandManagager = class _CommandManagager {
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
  };
  __name(_CommandManagager, "CommandManagager");
  var CommandManagager = _CommandManagager;
  var commandManager = new CommandManagager();
  function registerStandardSet(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: false,
          command,
          data: setParams(params),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardSet, "registerStandardSet");
  function registerStandardSetConfig(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: false,
          command: 26,
          detailCommand: command,
          data: setParams(params),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardSetConfig, "registerStandardSetConfig");
  function registerStandardGetConfig(functionName, detailCommand, converter) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: true,
          command: 26,
          detailCommand,
          onDataReceived: /* @__PURE__ */ __name((data) => {
            params.onDataReceived(converter(data));
          }, "onDataReceived"),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardGetConfig, "registerStandardGetConfig");
  function registerStandardShortGet(functionName, command, converter) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: true,
          command,
          onDataReceived: /* @__PURE__ */ __name((data) => {
            params.onDataReceived(converter(data));
          }, "onDataReceived"),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardShortGet, "registerStandardShortGet");
  function registerStandardProprietarySetConfig(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: false,
          command: 118,
          detailCommand: command,
          data: setParams(params),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardProprietarySetConfig, "registerStandardProprietarySetConfig");
  function registerStandardProprietarySetData(functionName, command, setParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: false,
          command: 119,
          detailCommand: command,
          data: setParams(params),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardProprietarySetData, "registerStandardProprietarySetData");
  function registerStandardProprietarySetConfigResponse(functionName, command, setParams, converter) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: true,
          command: 118,
          detailCommand: command,
          data: setParams(params),
          onDataReceived: /* @__PURE__ */ __name((data) => {
            if (params.onDataReceived)
              params.onDataReceived(converter(data));
          }, "onDataReceived"),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardProprietarySetConfigResponse, "registerStandardProprietarySetConfigResponse");
  function registerStandardProprietaryGetConfig(functionName, detailCommand, converter, getParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: true,
          command: 126,
          detailCommand,
          data: getParams ? getParams(params) : void 0,
          onDataReceived: /* @__PURE__ */ __name((data) => {
            if (params.onDataReceived)
              params.onDataReceived(converter(data));
          }, "onDataReceived"),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardProprietaryGetConfig, "registerStandardProprietaryGetConfig");
  function registerStandardProprietaryGetData(functionName, detailCommand, converter, getParams) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: true,
          command: 127,
          detailCommand,
          data: getParams ? getParams(params) : void 0,
          onDataReceived: /* @__PURE__ */ __name((data) => {
            if (params.onDataReceived)
              params.onDataReceived(converter(data));
          }, "onDataReceived"),
          onError: params.onError
        });
        return buffer;
      };
    });
  }
  __name(registerStandardProprietaryGetData, "registerStandardProprietaryGetData");
  function registerStandardShortCommand(functionName, command) {
    commandManager.register((buffer, monitor) => {
      buffer[functionName] = function(params) {
        buffer.addRawCommand({
          waitForResponse: false,
          command,
          onError: params ? params.onError : void 0
        });
        return buffer;
      };
    });
  }
  __name(registerStandardShortCommand, "registerStandardShortCommand");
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
  __name(readAscii, "readAscii");
  function asciiToBytes(value, length) {
    var result = [];
    for (var i = 0; i < length; i++)
      result.push(value && i < value.length ? value.charCodeAt(i) & 255 : 0);
    return result;
  }
  __name(asciiToBytes, "asciiToBytes");
  function uint32ToBytesMSB(value) {
    return [getByte(value, 3), getByte(value, 2), getByte(value, 1), getByte(value, 0)];
  }
  __name(uint32ToBytesMSB, "uint32ToBytesMSB");
  function uint16ToBytesMSB(value) {
    return [getByte(value, 1), getByte(value, 0)];
  }
  __name(uint16ToBytesMSB, "uint16ToBytesMSB");

  // api/lib/esm/csafe/commands/heartRate/getAvgHeartRate.js
  registerStandardProprietaryGetData("getAvgHeartRate", 182, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/heartRate/getEndingAvgHeartRate.js
  registerStandardProprietaryGetData("getEndingAvgHeartRate", 183, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/heartRate/getExtendedHeartRateMonitor.js
  registerStandardProprietaryGetConfig("getExtendedHeartRateMonitor", 234, (data) => {
    return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint32(3, false) };
  });

  // api/lib/esm/csafe/commands/heartRate/getHeartRate.js
  registerStandardShortGet("getHeartRate", 176, (data) => {
    var value = data.getUint8(0);
    return value;
  });

  // api/lib/esm/csafe/commands/heartRate/getHeartRateMonitor.js
  registerStandardProprietaryGetConfig("getHeartRateMonitor", 132, (data) => {
    return { status: data.getUint8(0), manufacturerId: data.getUint8(1), deviceType: data.getUint8(2), deviceNumber: data.getUint16(3, false) };
  });

  // api/lib/esm/csafe/commands/heartRate/getHeartRateState.js
  registerStandardProprietaryGetData("getHeartRateState", 195, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/heartRate/getHeartbeatData.js
  registerStandardProprietaryGetData("getHeartbeatData", 108, (data) => {
    var bytesRead = Math.min(data.getUint8(0), data.byteLength - 1);
    var result = [];
    for (var i = 1; i + 1 <= bytesRead; i += 2)
      result.push(data.getUint16(i, true));
    return result;
  }, (params) => {
    return [Math.min(params.blockLength || 32, 32)];
  });

  // api/lib/esm/csafe/commands/heartRate/getRestAvgHeartRate.js
  registerStandardProprietaryGetData("getRestAvgHeartRate", 184, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/heartRate/setExtendedHeartRateMonitor.js
  registerStandardProprietarySetData("setExtendedHeartRateMonitor", 58, (params) => {
    return [params.manufacturerId, params.deviceType].concat(uint32ToBytesMSB(params.deviceNumber));
  });

  // api/lib/esm/csafe/commands/monitor/getBatteryLevelPercent.js
  registerStandardProprietaryGetConfig("getBatteryLevelPercent", 151, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getCurrentWorkoutHash.js
  registerStandardProprietaryGetData("getCurrentWorkoutHash", 114, (data) => {
    var hash = "";
    for (var i = 0; i < 8 && i < data.byteLength; i++)
      hash += ("0" + data.getUint8(i).toString(16).toUpperCase()).slice(-2);
    return hash;
  }, (params) => {
    return [0];
  });

  // api/lib/esm/csafe/commands/monitor/getDateTime.js
  registerStandardProprietaryGetConfig("getDateTime", 133, (data) => {
    var hours = data.getUint8(0) % 12 + (data.getUint8(2) ? 12 : 0);
    return new Date(data.getUint16(5, false), data.getUint8(3) - 1, data.getUint8(4), hours, data.getUint8(1));
  });

  // api/lib/esm/csafe/commands/monitor/getDisplayType.js
  registerStandardProprietaryGetConfig("getDisplayType", 138, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getDisplayUnits.js
  registerStandardProprietaryGetConfig("getDisplayUnits", 139, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getErgMachineType.js
  registerStandardProprietaryGetConfig("getErgMachineType", 237, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getFirmwareVersion.js
  registerStandardProprietaryGetConfig("getFirmwareVersion", 128, (data) => {
    return readAscii(data, 0, 16);
  });

  // api/lib/esm/csafe/commands/monitor/getGameScore.js
  registerStandardProprietaryGetData("getGameScore", 120, (data) => {
    return { gameId: data.getUint8(0), score: data.getUint16(1, false) };
  }, (params) => {
    return [0];
  });

  // api/lib/esm/csafe/commands/monitor/getHardwareAddress.js
  registerStandardProprietaryGetConfig("getHardwareAddress", 130, (data) => {
    return [data.getUint8(0), data.getUint8(1), data.getUint8(2), data.getUint8(3)];
  });

  // api/lib/esm/csafe/commands/monitor/getHardwareVersion.js
  registerStandardProprietaryGetConfig("getHardwareVersion", 129, (data) => {
    return readAscii(data, 0, 16);
  });

  // api/lib/esm/csafe/commands/monitor/getLanguageType.js
  registerStandardProprietaryGetConfig("getLanguageType", 140, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getOdometer.js
  registerStandardShortGet("getOdometer", 155, (data) => {
    return { value: data.getUint32(0, true), unit: data.getUint8(4) };
  });

  // api/lib/esm/csafe/commands/monitor/getSerialNumber.js
  registerStandardShortGet("getSerialNumber", 148, (data) => {
    return readAscii(data, 0, 9);
  });

  // api/lib/esm/csafe/commands/monitor/getUIEvents.js
  registerStandardProprietaryGetData("getUIEvents", 109, (data) => {
    return data.getUint16(0, false);
  }, (params) => {
    return [0];
  });

  // api/lib/esm/csafe/commands/monitor/getUnits.js
  registerStandardShortGet("getUnits", 147, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/getVersion.js
  commandManager.register((buffer, monitor) => {
    buffer.getVersion = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 145,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived)
            params.onDataReceived({
              ManufacturerId: data.getUint8(0),
              CID: data.getUint8(1),
              Model: data.getUint8(2),
              HardwareVersion: data.getUint16(3, true),
              FirmwareVersion: data.getUint16(5, true)
            });
        }, "onDataReceived"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/monitor/setAuthenticationPassword.js
  registerStandardProprietarySetConfigResponse("setAuthenticationPassword", 26, (params) => {
    return params.hwAddress.slice(0, 4).concat(params.password.slice(0, 8));
  }, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/monitor/setDate.js
  registerStandardSet("setDate", 18, (params) => {
    return [getByte(params.year, 0), params.month, params.day];
  });

  // api/lib/esm/csafe/commands/monitor/setDateTime.js
  registerStandardProprietarySetConfig("setDateTime", 34, (params) => {
    var d = params.value;
    var hours = d.getHours() % 12;
    if (hours === 0)
      hours = 12;
    return [hours, d.getMinutes(), d.getHours() >= 12 ? 1 : 0, d.getMonth() + 1, d.getDate()].concat(uint16ToBytesMSB(d.getFullYear()));
  });

  // api/lib/esm/csafe/commands/monitor/setDisplayString.js
  registerStandardProprietarySetData("setDisplayString", 53, (params) => {
    var text = (params.value || " ").substr(0, 32);
    return asciiToBytes(text, text.length);
  });

  // api/lib/esm/csafe/commands/monitor/setGameParams.js
  registerStandardProprietarySetData("setGameParams", 56, (params) => {
    return [params.gameType].concat(uint32ToBytesMSB(params.workoutDuration)).concat(uint32ToBytesMSB(params.splitDuration)).concat(uint32ToBytesMSB(params.targetPaceTime)).concat(uint32ToBytesMSB(params.targetAvgWatts)).concat(uint32ToBytesMSB(params.targetCaloriesPerHour)).concat([params.targetStrokeRate]);
  });

  // api/lib/esm/csafe/commands/monitor/setLanguageType.js
  registerStandardProprietarySetConfig("setLanguageType", 35, (params) => {
    return [params.value];
  });

  // api/lib/esm/csafe/commands/monitor/setLedBacklight.js
  registerStandardProprietarySetData("setLedBacklight", 59, (params) => {
    var intensity = Number(params.intensity);
    if (!isFinite(intensity))
      intensity = params.enabled ? 100 : 0;
    return [params.enabled ? 1 : 0, Math.max(0, Math.min(100, Math.round(intensity)))];
  });

  // api/lib/esm/csafe/commands/monitor/setScreenErrorMode.js
  registerStandardProprietarySetConfig("setScreenErrorMode", 39, (params) => {
    return [params.enabled ? 1 : 0];
  });

  // api/lib/esm/csafe/commands/monitor/setTime.js
  registerStandardSet("setTime", 17, (params) => {
    return [params.hour, params.minute, params.second];
  });

  // api/lib/esm/csafe/commands/split/getLastSplitDistance.js
  registerStandardProprietaryGetData("getLastSplitDistance", 188, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getLastSplitTime.js
  registerStandardProprietaryGetData("getLastSplitTime", 186, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitAvg500mPace.js
  registerStandardProprietaryGetData("getSplitAvg500mPace", 171, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitAvgCaloricBurnRate.js
  registerStandardProprietaryGetData("getSplitAvgCaloricBurnRate", 173, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitAvgCalories.js
  registerStandardProprietaryGetData("getSplitAvgCalories", 174, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitAvgPower.js
  registerStandardProprietaryGetData("getSplitAvgPower", 172, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitAvgStrokeRate.js
  registerStandardProprietaryGetData("getSplitAvgStrokeRate", 180, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/split/getSplitDistance.js
  registerStandardProprietaryGetData("getSplitDistance", 187, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/split/getSplitTime.js
  registerStandardProprietaryGetData("getSplitTime", 185, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/state/badId.js
  registerStandardShortCommand(
    "badId",
    136
    /* defs.SHORT_CTRL_CMDS.BADID_CMD */
  );

  // api/lib/esm/csafe/commands/state/getErrorCode.js
  registerStandardShortGet("getErrorCode", 156, (data) => {
    return getUint24(data, 0);
  });

  // api/lib/esm/csafe/commands/state/getOperationalState.js
  registerStandardProprietaryGetConfig("getOperationalState", 143, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/state/getRowingState.js
  registerStandardProprietaryGetConfig("getRowingState", 147, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/state/getScreenStateStatus.js
  registerStandardProprietaryGetConfig("getScreenStateStatus", 134, (data) => {
    return { screenType: data.getUint8(0), screenValue: data.getUint8(1), status: data.getUint8(2) };
  });

  // api/lib/esm/csafe/commands/state/getStatus.js
  commandManager.register((buffer, monitor) => {
    buffer.getStatus = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 128,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived)
            params.onDataReceived(data.byteLength > 0 ? data.getUint8(0) & SLAVESTATE_MSK : 0);
        }, "onDataReceived"),
        onFrameStatus: /* @__PURE__ */ __name((statusByte) => {
          if (params.onDataReceived)
            params.onDataReceived(statusByte & SLAVESTATE_MSK);
        }, "onFrameStatus"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/state/goFinished.js
  registerStandardShortCommand(
    "goFinished",
    134
    /* defs.SHORT_CTRL_CMDS.GOFINISHED_CMD */
  );

  // api/lib/esm/csafe/commands/state/goHaveId.js
  registerStandardShortCommand(
    "goHaveId",
    131
    /* defs.SHORT_CTRL_CMDS.GOHAVEID_CMD */
  );

  // api/lib/esm/csafe/commands/state/goIdle.js
  registerStandardShortCommand(
    "goIdle",
    130
    /* defs.SHORT_CTRL_CMDS.GOIDLE_CMD */
  );

  // api/lib/esm/csafe/commands/state/goInUse.js
  registerStandardShortCommand(
    "goInUse",
    133
    /* defs.SHORT_CTRL_CMDS.GOINUSE_CMD */
  );

  // api/lib/esm/csafe/commands/state/goReady.js
  registerStandardShortCommand(
    "goReady",
    135
    /* defs.SHORT_CTRL_CMDS.GOREADY_CMD */
  );

  // api/lib/esm/csafe/commands/state/reset.js
  registerStandardShortCommand(
    "reset",
    129
    /* defs.SHORT_CTRL_CMDS.RESET_CMD */
  );

  // api/lib/esm/csafe/commands/state/setScreenState.js
  registerStandardProprietarySetConfig("setScreenState", 19, (params) => {
    return [getByte(params.screenType, 0), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/state/setTimeout.js
  registerStandardSet("setTimeout", 19, (params) => {
    return [params.value];
  });

  // api/lib/esm/csafe/commands/stroke/getCadence.js
  registerStandardShortGet("getCadence", 167, (data) => {
    return data.getUint16(0, true);
  });

  // api/lib/esm/csafe/commands/stroke/getDragFactor.js
  commandManager.register((buffer, monitor) => {
    buffer.getDragFactor = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        detailCommand: 193,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived)
            params.onDataReceived(data.getUint8(0));
        }, "onDataReceived"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/stroke/getFlywheelSpeed.js
  registerStandardProprietaryGetConfig("getFlywheelSpeed", 236, (data) => {
    return data.getUint16(0, false);
  });

  // api/lib/esm/csafe/commands/stroke/getPace.js
  registerStandardShortGet("getPace", 166, (data) => {
    return data.getUint16(0, true);
  });

  // api/lib/esm/csafe/commands/stroke/getPower.js
  registerStandardShortGet("getPower", 180, (data) => {
    return data.getUint16(0, true);
  });

  // api/lib/esm/csafe/commands/stroke/getPowerCurve.js
  var receivePowerCurvePart = [];
  var currentPowerCurve = [];
  var peekValue = 0;
  commandManager.register((buffer, monitor) => {
    buffer.getPowerCurve = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        detailCommand: 107,
        data: [20],
        onError: params.onError,
        onDataReceived: /* @__PURE__ */ __name(function(data) {
          if (params.onDataReceived) {
            var bytesReturned = data.getUint8(0);
            monitor.traceInfo("received power curve count " + bytesReturned);
            var endFound = false;
            if (bytesReturned > 0) {
              var value = 0;
              var lastValue = 0;
              if (receivePowerCurvePart.length > 0)
                lastValue = receivePowerCurvePart[receivePowerCurvePart.length - 1];
              for (var i = 1; i < bytesReturned + 1; i += 2) {
                value = data.getUint16(i, true);
                if (receivePowerCurvePart.length > 20 && lastValue < peekValue / 4 && value > lastValue) {
                  monitor.traceInfo("Curve:" + JSON.stringify(currentPowerCurve));
                  currentPowerCurve = receivePowerCurvePart;
                  receivePowerCurvePart = [];
                  peekValue = 0;
                  if (params.onDataReceived && currentPowerCurve.length > 4)
                    params.onDataReceived(currentPowerCurve);
                }
                receivePowerCurvePart.push(value);
                if (value > peekValue)
                  peekValue = value;
                lastValue = value;
              }
              if (receivePowerCurvePart.length > 10 && value === 0) {
                endFound = true;
              }
              if (!endFound) {
                monitor.traceInfo("received part :" + JSON.stringify(receivePowerCurvePart));
                monitor.newCsafeBuffer().getPowerCurve({ onDataReceived: params.onDataReceived }).send();
              }
            } else
              endFound = true;
            if (endFound) {
              peekValue = 0;
              currentPowerCurve = receivePowerCurvePart;
              receivePowerCurvePart = [];
              monitor.traceInfo("Curve:" + JSON.stringify(currentPowerCurve));
              if (params.onDataReceived && currentPowerCurve.length > 4)
                params.onDataReceived(currentPowerCurve);
            }
          }
        }, "onDataReceived")
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/stroke/getStroke500mPace.js
  registerStandardProprietaryGetData("getStroke500mPace", 168, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/stroke/getStrokeCaloricBurnRate.js
  registerStandardProprietaryGetData("getStrokeCaloricBurnRate", 170, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/stroke/getStrokePower.js
  registerStandardProprietaryGetData("getStrokePower", 169, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/stroke/getStrokeRate.js
  registerStandardProprietaryGetData("getStrokeRate", 179, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/stroke/getStrokeRateState.js
  registerStandardProprietaryGetData("getStrokeRateState", 192, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/stroke/getStrokeState.js
  commandManager.register((buffer, monitor) => {
    buffer.getStrokeState = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        detailCommand: 191,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived)
            params.onDataReceived(data.getUint8(0));
        }, "onDataReceived"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/stroke/getStrokeStats.js
  commandManager.register((buffer, monitor) => {
    buffer.getStrokeStats = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        data: [0],
        detailCommand: 110,
        onError: params.onError,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived && data.byteLength >= 8) {
            var strokeDistance = (data.getUint8(0) + data.getUint8(1) * 256) / 100;
            var driveTime = data.getUint8(2);
            var strokeRecoveryTime = data.getUint8(3) + data.getUint8(4) * 256;
            var strokeCount = data.getUint8(6) + data.getUint8(7) * 256;
            params.onDataReceived(strokeDistance, driveTime, strokeRecoveryTime, strokeCount);
          }
        }, "onDataReceived")
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/user/getUserId.js
  registerStandardShortGet("getUserId", 146, (data) => {
    return readAscii(data, 0, data.byteLength);
  });

  // api/lib/esm/csafe/commands/user/getUserIdNumber.js
  registerStandardProprietaryGetConfig("getUserIdNumber", 84, (data) => {
    return { userNumber: data.getUint8(0), userId: data.getUint32(1, false) };
  }, (params) => {
    return [params.userNumber];
  });

  // api/lib/esm/csafe/commands/user/getUserIdString.js
  registerStandardProprietaryGetConfig("getUserIdString", 82, (data) => {
    return readAscii(data, 0, 10);
  }, (params) => {
    return [params.userNumber];
  });

  // api/lib/esm/csafe/commands/user/getUserInfo.js
  registerStandardShortGet("getUserInfo", 171, (data) => {
    return {
      weight: data.getUint16(0, true),
      weightUnit: data.getUint8(2),
      age: data.getUint8(3),
      gender: data.getUint8(4)
    };
  });

  // api/lib/esm/csafe/commands/user/getUserProfile.js
  registerStandardProprietaryGetConfig("getUserProfile", 85, (data) => {
    return {
      userNumber: data.getUint8(0),
      weight: data.getUint16(1, false),
      dobDay: data.getUint8(3),
      dobMonth: data.getUint8(4),
      dobYear: data.getUint16(5, false),
      gender: data.getUint8(7)
    };
  }, (params) => {
    return [params.userNumber];
  });

  // api/lib/esm/csafe/commands/user/setUserIdNumber.js
  registerStandardProprietarySetConfig("setUserIdNumber", 41, (params) => {
    return [params.userNumber].concat(uint32ToBytesMSB(params.userId));
  });

  // api/lib/esm/csafe/commands/user/setUserProfile.js
  registerStandardProprietarySetConfig("setUserProfile", 42, (params) => {
    return [params.userNumber].concat(uint16ToBytesMSB(params.weight)).concat([params.dobDay, params.dobMonth]).concat(uint16ToBytesMSB(params.dobYear)).concat([params.gender]);
  });

  // api/lib/esm/csafe/commands/workout/getCalories.js
  registerStandardShortGet("getCalories", 163, (data) => {
    var value = data.getUint16(0, true);
    return value;
  });

  // api/lib/esm/csafe/commands/workout/getDistance.js
  registerStandardShortGet("getDistance", 161, (data) => {
    return { value: data.getUint16(0, true), unit: data.getUint8(2) };
  });

  // api/lib/esm/csafe/commands/workout/getHorizontal.js
  registerStandardShortGet("getHorizontal", 161, (data) => {
    var value = data.getUint16(0, true);
    return value;
  });

  // api/lib/esm/csafe/commands/workout/getLastRestDistance.js
  registerStandardProprietaryGetData("getLastRestDistance", 189, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getProgram.js
  registerStandardShortGet("getProgram", 164, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/workout/getProjectedWorkDistance.js
  registerStandardProprietaryGetData("getProjectedWorkDistance", 165, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getProjectedWorkTime.js
  registerStandardProprietaryGetData("getProjectedWorkTime", 161, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getRestDistance.js
  registerStandardProprietaryGetData("getRestDistance", 166, (data) => {
    return data.getUint16(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTargetPaceTime.js
  registerStandardProprietaryGetData("getTargetPaceTime", 190, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalAvg500mPace.js
  registerStandardProprietaryGetData("getTotalAvg500mPace", 175, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalAvgCaloricBurnRate.js
  registerStandardProprietaryGetData("getTotalAvgCaloricBurnRate", 177, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalAvgCalories.js
  registerStandardProprietaryGetData("getTotalAvgCalories", 178, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalAvgPower.js
  registerStandardProprietaryGetData("getTotalAvgPower", 176, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalAvgStrokeRate.js
  registerStandardProprietaryGetData("getTotalAvgStrokeRate", 181, (data) => {
    return data.getUint8(0);
  });

  // api/lib/esm/csafe/commands/workout/getTotalRestDistance.js
  registerStandardProprietaryGetData("getTotalRestDistance", 167, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalRestTime.js
  registerStandardProprietaryGetData("getTotalRestTime", 162, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getTotalWorkDistance.js
  registerStandardProprietaryGetData("getTotalWorkDistance", 164, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getWork.js
  registerStandardShortGet("getWork", 160, (data) => {
    var result = data.getUint8(0) * 60 * 60 + data.getUint8(1) * 60 + data.getUint8(2);
    return result * 1e3;
  });

  // api/lib/esm/csafe/commands/workout/getWorkDistance.js
  commandManager.register((buffer, monitor) => {
    buffer.getWorkDistance = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        detailCommand: 163,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived) {
            var distance = (data.getUint8(0) + (data.getUint8(1) << 8) + (data.getUint8(2) << 16) + (data.getUint8(3) << 24)) / 10;
            var fraction = data.getUint8(4) / 10;
            var workDistance = distance + fraction;
            params.onDataReceived(workDistance);
          }
        }, "onDataReceived"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/workout/getWorkOther.js
  registerStandardProprietaryGetConfig("getWorkOther", 233, (data) => {
    return data.getUint32(0, false);
  });

  // api/lib/esm/csafe/commands/workout/getWorkTime.js
  commandManager.register((buffer, monitor) => {
    buffer.getWorkTime = function(params) {
      buffer.addRawCommand({
        waitForResponse: true,
        command: 26,
        detailCommand: 160,
        onDataReceived: /* @__PURE__ */ __name((data) => {
          if (params.onDataReceived) {
            var timeInSeconds = (data.getUint8(0) + (data.getUint8(1) << 8) + (data.getUint8(2) << 16) + (data.getUint8(3) << 24)) / 100;
            var fraction = data.getUint8(4) / 100;
            var workTimeMs = (timeInSeconds + fraction) * 1e3;
            params.onDataReceived(workTimeMs);
          }
        }, "onDataReceived"),
        onError: params.onError
      });
      return buffer;
    };
  });

  // api/lib/esm/csafe/commands/workout/getWorkoutDuration.js
  registerStandardProprietaryGetConfig("getWorkoutDuration", 232, (data) => {
    return { durationType: data.getUint8(0), value: data.getUint32(1, false) };
  });

  // api/lib/esm/csafe/commands/workout/getWorkoutIntervalCount.js
  registerStandardGetConfig("getWorkoutIntervalCount", 159, (data) => data.getUint8(0));

  // api/lib/esm/csafe/commands/workout/getWorkoutIntervalRestTime.js
  registerStandardGetConfig("getWorkoutIntervalRestTime", 207, (data) => data.getUint16(0, true));

  // api/lib/esm/csafe/commands/workout/getWorkoutIntervalType.js
  registerStandardGetConfig("getWorkoutIntervalType", 142, (data) => data.getUint8(0));

  // api/lib/esm/csafe/commands/workout/getWorkoutState.js
  registerStandardGetConfig("getWorkoutState", 141, (data) => data.getUint8(0));

  // api/lib/esm/csafe/commands/workout/getWorkoutType.js
  registerStandardGetConfig("getWorkoutType", 137, (data) => data.getUint8(0));

  // api/lib/esm/csafe/commands/workout/setConfigureWorkout.js
  registerStandardProprietarySetConfig("setConfigureWorkout", 20, (params) => {
    return [params.programmingMode ? 1 : 0];
  });

  // api/lib/esm/csafe/commands/workout/setDistance.js
  registerStandardSet("setDistance", 33, (params) => {
    return [getByte(params.value, 0), getByte(params.value, 1), params.unit];
  });

  // api/lib/esm/csafe/commands/workout/setIntervalType.js
  registerStandardProprietarySetConfig("setIntervalType", 23, (params) => {
    return [params.value];
  });

  // api/lib/esm/csafe/commands/workout/setPower.js
  registerStandardSet("setPower", 52, (params) => {
    return [getByte(params.value, 0), getByte(params.value, 1), params.unit];
  });

  // api/lib/esm/csafe/commands/workout/setProgram.js
  registerStandardSet("setProgram", 36, (params) => {
    return [getByte(params.value, 0), 0];
  });

  // api/lib/esm/csafe/commands/workout/setRestDuration.js
  registerStandardProprietarySetConfig("setRestDuration", 4, (params) => {
    return [getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setSplitDuration.js
  registerStandardProprietarySetConfig("setSplitDuration", 5, (params) => {
    return [params.durationType, getByte(params.value, 3), getByte(params.value, 2), getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setTargetAverageWatt.js
  registerStandardProprietarySetConfig("setTargetAverageWatt", 21, (params) => {
    return [getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setTargetCaloriesPerHour.js
  registerStandardProprietarySetConfig("setTargetCaloriesPerHour", 22, (params) => {
    return [getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setTargetPaceTime.js
  registerStandardProprietarySetConfig("setTargetPaceTime", 6, (params) => {
    return [getByte(params.value, 3), getByte(params.value, 2), getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setTotalCalories.js
  registerStandardSet("setTotalCalories", 35, (params) => {
    return [getByte(params.value, 0), getByte(params.value, 1)];
  });

  // api/lib/esm/csafe/commands/workout/setWork.js
  registerStandardSet("setWork", 32, (params) => {
    return [params.hour, params.minute, params.second];
  });

  // api/lib/esm/csafe/commands/workout/setWorkoutDuration.js
  registerStandardProprietarySetConfig("setWorkoutDuration", 3, (params) => {
    return [params.durationType, getByte(params.value, 3), getByte(params.value, 2), getByte(params.value, 1), getByte(params.value, 0)];
  });

  // api/lib/esm/csafe/commands/workout/setWorkoutIntervalCount.js
  registerStandardProprietarySetConfig("setWorkoutIntervalCount", 24, (params) => {
    return [params.value];
  });

  // api/lib/esm/csafe/commands/workout/setWorkoutType.js
  registerStandardProprietarySetConfig("setWorkoutType", 1, (params) => {
    return [getByte(params.value, 0)];
  });

  // api/lib/esm/performancemonitorBase.js
  var _WaitResponseBuffer = class _WaitResponseBuffer {
    get commands() {
      return this._commands;
    }
    removeRemainingCommands() {
      var commands = this._commands;
      this._commands = [];
      commands.forEach((command) => {
        try {
          if (this._monitor.logLevel >= LogLevel.error)
            this._monitor.handleError(`command removed without result command=${command.command} detail= ${command.detailCommand}`);
          if (command.onError)
            command.onError("command removed without result");
        } catch (e) {
          console.error(e);
        }
      });
    }
    timeOut() {
      this.removeRemainingCommands();
      this.remove();
      if (this._reject)
        this._reject(CSAFE_TIME_OUT_ERROR);
      if (this._monitor.logLevel >= LogLevel.error)
        this._monitor.handleError("buffer time out");
    }
    constructor(monitor, resolve, reject, commands, timeOut) {
      this.command = 0;
      this.commandDataIndex = 0;
      this.frameState = 0;
      this.nextDataLength = 0;
      this.detailCommand = 0;
      this.statusByte = 0;
      this.statusByteReceived = false;
      this.monitorStatus = 0;
      this.prevFrameState = 0;
      this.calcCheck = 0;
      this._commands = [];
      this.stuffByteActive = false;
      this.remainingCommandBytes = 0;
      this._monitor = monitor;
      this._resolve = resolve;
      this._reject = reject;
      this._timeOutHandle = setTimeout(this.timeOut.bind(this), timeOut);
      commands.forEach((command) => {
        if (command.waitForResponse)
          this._commands.push(command);
      });
    }
    remove() {
      if (this._timeOutHandle) {
        clearTimeout(this._timeOutHandle);
        this._timeOutHandle = null;
      }
      this._monitor.removeResponseBuffer(this);
    }
    processedBuffer() {
      if (this.statusByteReceived)
        this._commands = this._commands.filter((command) => {
          if (!command.onFrameStatus)
            return true;
          try {
            command.onFrameStatus(this.statusByte);
          } catch (e) {
            this._monitor.handleError(e);
          }
          return false;
        });
      this.removeRemainingCommands();
      this.remove();
      if (this._resolve)
        this._resolve();
    }
    removedWithError(e) {
      var commands = this._commands;
      this._commands = [];
      commands.forEach((command) => {
        try {
          if (command.onError)
            command.onError(e);
        } catch (err) {
          console.error(err);
        }
      });
      if (this._reject)
        this._reject(e);
    }
    receivedCSaveCommand(parsed) {
      if (this._monitor.logLevel == LogLevel.trace)
        this._monitor.traceInfo("received command:" + JSON.stringify(parsed));
      var index = this._commands.findIndex((command) => command.command == parsed.command && (command.detailCommand == parsed.detailCommand || !command.detailCommand && !parsed.detailCommand));
      if (index < 0 && parsed.detailCommand >= CTRL_CMD_SHORT_MIN && (parsed.command == 126 || parsed.command == 127))
        index = this._commands.findIndex((command) => command.command == parsed.detailCommand && !command.detailCommand);
      if (index >= 0) {
        let command = this._commands[index];
        this._commands.splice(index, 1);
        if (command.onDataReceived) {
          var dataView = new DataView(parsed.data.buffer);
          this._monitor.traceInfo("call received");
          command.responseBuffer = this;
          command.onDataReceived(dataView);
        }
      }
    }
  };
  __name(_WaitResponseBuffer, "WaitResponseBuffer");
  var WaitResponseBuffer = _WaitResponseBuffer;
  var CSAFE_TIME_OUT_ERROR = "Time out buffer";
  var _PerformanceMonitorBase = class _PerformanceMonitorBase extends MonitorBase {
    constructor() {
      super(...arguments);
      this._waitResonseBuffers = [];
      this._checksumCheckEnabled = false;
      this.sortCommands = false;
      this._sendBufferQueue = [];
    }
    initialize() {
      this._powerCurveEvent = new Event();
      this._powerCurveEvent.registerChangedEvent(this.enableDisableNotification.bind(this));
      this._splitCommandsWhenToBigErrorMessage = false;
      this._receivePartialBuffers = false;
      this._commandTimeout = 1e3;
    }
    removeResponseBuffer(buffer) {
      var i = this._waitResonseBuffers.indexOf(buffer);
      if (i >= 0)
        this._waitResonseBuffers.splice(i, 1);
    }
    enableDisableNotification() {
      return Promise.resolve();
    }
    /**
     * returns error and other log information. Some errors can only be received using the logEvent
     * @returns {pubSub.Event<LogEvent>}
     */
    get powerCurveEvent() {
      return this._powerCurveEvent;
    }
    get powerCurve() {
      return this._powerCurve;
    }
    clearAllBuffers() {
      this.clearWaitResponseBuffers();
      var queue = this._sendBufferQueue;
      this._sendBufferQueue = [];
      queue.forEach((item) => {
        if (item.reject)
          item.reject("connection reset");
      });
    }
    beforeConnected() {
      this.clearAllBuffers();
    }
    /* ***************************************************************************************
     *                               csafe
     *****************************************************************************************  */
    clearWaitResponseBuffers() {
      var list = this._waitResonseBuffers.slice();
      this._waitResonseBuffers = [];
      list.forEach((b) => {
        b.remove();
        b.removedWithError("connection reset");
      });
    }
    driver_write(data) {
      return Promise.reject("not implemented");
    }
    /**
     *  send everyt thing which is put into the csave buffer
     *
     * @param success
     * @param error
     * @returns {Promise<void>|Promise} use promis instead of success and error function
     */
    sendCSafeBuffer(csafeBuffer) {
      return new Promise((resolve, reject) => {
        var rawCommandBuffer = csafeBuffer.rawCommands;
        var commandArray = [];
        var prevCommand = -1;
        var prevCommandIndex = -1;
        if (this.sortCommands)
          rawCommandBuffer.sort((first, next) => {
            return first.command - next.command;
          });
        rawCommandBuffer.forEach((command) => {
          var commandMerged = false;
          var commandIndex = commandArray.length;
          if (command.command >= CTRL_CMD_SHORT_MIN) {
            commandArray.push(command.command);
            if (command.detailCommand || command.data) {
              throw "short commands can not contain data or a detail command";
            }
          } else {
            if (command.detailCommand) {
              if (prevCommand === command.command) {
                var dataLength = 1;
                if (command.data && command.data.length > 0)
                  dataLength += command.data.length + 1;
                commandArray[prevCommandIndex + 1] += dataLength;
                commandMerged = true;
              } else {
                commandArray.push(command.command);
                var dataLength = 1;
                if (command.data && command.data.length > 0)
                  dataLength += command.data.length + 1;
                commandArray.push(dataLength);
              }
              commandArray.push(command.detailCommand);
            } else
              commandArray.push(command.command);
            if (command.data && command.data.length > 0) {
              commandArray.push(command.data.length);
              commandArray = commandArray.concat(command.data);
            } else if (!command.detailCommand)
              commandArray.push(0);
          }
          if (!commandMerged) {
            prevCommand = command.command;
            prevCommandIndex = commandIndex;
          }
        });
        this._sendBufferQueue.push({
          commandArray,
          resolve,
          reject,
          rawCommandBuffer
        });
        this.checkSendBuffer();
      });
    }
    checkSendBufferAtEnd() {
      if (this._sendBufferQueue.length > 0)
        setTimeout(this.checkSendBuffer.bind(this), 0);
    }
    checkSendBuffer() {
      if (this._waitResonseBuffers.length == 0 && this._sendBufferQueue.length > 0) {
        var sendData = this._sendBufferQueue.shift();
        this.sendBufferFromQueue(sendData);
      }
    }
    sendBufferFromQueue(sendData) {
      var resolve = /* @__PURE__ */ __name(() => {
        if (sendData.resolve)
          sendData.resolve();
        this.checkSendBufferAtEnd();
      }, "resolve");
      var reject = /* @__PURE__ */ __name((err) => {
        if (sendData.reject)
          sendData.reject(err);
        this.checkSendBufferAtEnd();
      }, "reject");
      var waitBuffer = new WaitResponseBuffer(this, resolve, reject, sendData.rawCommandBuffer, this._commandTimeout);
      this._waitResonseBuffers.push(waitBuffer);
      this.sendCsafeCommands(sendData.commandArray).catch((e) => {
        waitBuffer.remove();
        waitBuffer.removedWithError(e);
        this.checkSendBufferAtEnd();
      });
    }
    sendCsafeCommands(byteArray) {
      return new Promise((resolve, reject) => {
        if (byteArray && byteArray.length > 0) {
          var checksum = 0;
          for (let i = 0; i < byteArray.length; i++)
            checksum = checksum ^ byteArray[i];
          var newArray = [];
          for (let i = 0; i < byteArray.length; i++) {
            var value = byteArray[i];
            if (value >= 240 && value <= 243) {
              newArray.push(243);
              newArray.push(value - 240);
              if (this.logLevel == LogLevel.trace)
                this.traceInfo("stuffed to byte:" + value);
            } else
              newArray.push(value);
          }
          var checksumBytes = checksum >= 240 && checksum <= 243 ? [243, checksum - 240] : [checksum];
          var bytesToSend = [FRAME_START_BYTE].concat(newArray).concat(checksumBytes).concat([FRAME_END_BYTE]);
          if (this._splitCommandsWhenToBigErrorMessage && bytesToSend.length > this.getPacketSize())
            reject(`Csafe commands with length ${bytesToSend.length} does not fit into buffer with size ${this.getPacketSize()} `);
          else {
            var sendBytesIndex = 0;
            while (sendBytesIndex < bytesToSend.length) {
              var bufferLength = Math.min(this.getPacketSize(), bytesToSend.length - sendBytesIndex);
              var buffer = new ArrayBuffer(bufferLength);
              var dataView = new DataView(buffer);
              var bufferIndex = 0;
              while (bufferIndex < bufferLength) {
                dataView.setUint8(bufferIndex, bytesToSend[sendBytesIndex]);
                sendBytesIndex++;
                bufferIndex++;
              }
              if (this.logLevel == LogLevel.trace)
                this.traceInfo("send csafe: " + typedArrayToHexString(buffer, true));
              this.driver_write(dataView).then(() => {
                this.traceInfo("csafe command send");
                if (sendBytesIndex >= bytesToSend.length) {
                  resolve();
                }
              }).catch((e) => {
                sendBytesIndex = bytesToSend.length;
                reject(e);
              });
            }
          }
        } else
          resolve();
      });
    }
    moveToNextBuffer() {
      var result = null;
      if (this.logLevel == LogLevel.trace)
        this.traceInfo("next buffer: count=" + this._waitResonseBuffers.length);
      if (this._waitResonseBuffers.length > 0) {
        var waitBuffer = this._waitResonseBuffers[0];
        waitBuffer.processedBuffer();
      }
      if (this._waitResonseBuffers.length > 0) {
        result = this._waitResonseBuffers[0];
        ;
      }
      return result;
    }
    //because of the none blocking nature, the receive
    //function tries to match the send command with the received command
    //if they are not in the same order this routine tries to match them
    handeReceivedDriverData(dataView) {
      if (this._waitResonseBuffers.length > 0 && (dataView.byteLength != 1 || dataView.getUint8(0) != 0)) {
        var waitBuffer = this._waitResonseBuffers[0];
        if (this.logLevel == LogLevel.trace)
          this.traceInfo("continious receive csafe: " + typedArrayToHexString(dataView.buffer, true));
        var i = 0;
        var moveToNextBuffer = false;
        while (i < dataView.byteLength && !moveToNextBuffer) {
          var currentByte = dataView.getUint8(i);
          if (currentByte == FRAME_END_BYTE && waitBuffer.frameState != 0 && waitBuffer.frameState != 3) {
            waitBuffer.stuffByteActive = false;
            moveToNextBuffer = true;
            break;
          }
          if (waitBuffer.stuffByteActive && currentByte <= 3) {
            currentByte = 240 + currentByte;
            if (this.logLevel == LogLevel.trace)
              this.traceInfo("unstuffed to byte:" + currentByte);
            waitBuffer.stuffByteActive = false;
          } else {
            waitBuffer.stuffByteActive = currentByte == 243;
            if (waitBuffer.stuffByteActive && this.logLevel == LogLevel.trace)
              this.traceInfo("start stuff byte");
          }
          if (!waitBuffer.stuffByteActive) {
            if (waitBuffer.frameState != 0) {
              waitBuffer.calcCheck = waitBuffer.calcCheck ^ currentByte;
            }
            if (this.logLevel == LogLevel.trace)
              this.traceInfo(`parse: ${i}: ${toHexString(currentByte, 1)} state: ${waitBuffer.frameState} checksum:${toHexString(waitBuffer.calcCheck, 1)} `);
            switch (waitBuffer.frameState) {
              case 0: {
                if (currentByte != FRAME_START_BYTE) {
                  moveToNextBuffer = true;
                  if (this.logLevel == LogLevel.trace)
                    this.traceInfo("stop byte " + toHexString(currentByte, 1));
                } else
                  waitBuffer.frameState = 1;
                waitBuffer.calcCheck = 0;
                break;
              }
              case 1: {
                waitBuffer.frameState = 2;
                waitBuffer.statusByte = currentByte;
                waitBuffer.statusByteReceived = true;
                waitBuffer.monitorStatus = currentByte & SLAVESTATE_MSK;
                waitBuffer.prevFrameState = (currentByte & PREVFRAMESTATUS_MSK) >> 4;
                if (this.logLevel == LogLevel.trace)
                  this.traceInfo(`monitor status: ${waitBuffer.monitorStatus},prev frame state: ${waitBuffer.prevFrameState}`);
                waitBuffer._responseState = currentByte;
                break;
              }
              case 2: {
                if (currentByte == FRAME_END_BYTE) {
                  waitBuffer.command = 0;
                  moveToNextBuffer = true;
                  break;
                }
                waitBuffer.command = currentByte;
                if (currentByte < CTRL_CMD_SHORT_MIN && !this.isWrapperCommand(currentByte))
                  break;
                waitBuffer.frameState = 3;
                break;
              }
              case 3: {
                if (waitBuffer.statusByte == waitBuffer.command && currentByte == FRAME_END_BYTE) {
                  waitBuffer.command = 0;
                  moveToNextBuffer = true;
                } else if (i == dataView.byteLength - 1 && currentByte == FRAME_END_BYTE) {
                  var checksum = waitBuffer.command;
                  waitBuffer.calcCheck = waitBuffer.calcCheck ^ currentByte;
                  waitBuffer.calcCheck = waitBuffer.calcCheck ^ waitBuffer.command;
                  if (this._checksumCheckEnabled && checksum != waitBuffer.calcCheck)
                    this.handleError(`Wrong checksum ${toHexString(checksum, 1)} expected ${toHexString(waitBuffer.calcCheck, 1)} `);
                  waitBuffer.command = 0;
                  moveToNextBuffer = true;
                } else if (i < dataView.byteLength) {
                  waitBuffer.endCommand = i + currentByte;
                  waitBuffer.remainingCommandBytes = currentByte;
                  waitBuffer.nextDataLength = currentByte;
                  if (waitBuffer.command >= CTRL_CMD_SHORT_MIN) {
                    if (currentByte == 0)
                      this.deliverCommandData(waitBuffer);
                    else
                      waitBuffer.frameState = 6;
                  } else if (currentByte == 0)
                    waitBuffer.frameState = 2;
                  else
                    waitBuffer.frameState = 4;
                }
                break;
              }
              case 4: {
                waitBuffer.remainingCommandBytes--;
                waitBuffer.detailCommand = currentByte;
                if (this.isDetailSetCommand(waitBuffer.command, currentByte)) {
                  waitBuffer.detailCommand = 0;
                  waitBuffer.frameState = waitBuffer.remainingCommandBytes > 0 ? 4 : 2;
                  break;
                }
                waitBuffer.frameState = 5;
                break;
              }
              case 5: {
                waitBuffer.remainingCommandBytes--;
                waitBuffer.nextDataLength = currentByte;
                if (currentByte == 0)
                  this.deliverCommandData(waitBuffer);
                else
                  waitBuffer.frameState = 6;
                break;
              }
              case 6: {
                if (!waitBuffer.commandData) {
                  waitBuffer.commandDataIndex = 0;
                  waitBuffer.commandData = new Uint8Array(waitBuffer.nextDataLength);
                }
                waitBuffer.remainingCommandBytes--;
                waitBuffer.commandData[waitBuffer.commandDataIndex] = currentByte;
                waitBuffer.nextDataLength--;
                waitBuffer.commandDataIndex++;
                if (waitBuffer.nextDataLength == 0)
                  this.deliverCommandData(waitBuffer);
                break;
              }
            }
          }
          i++;
        }
        if (this._receivePartialBuffers) {
          if (moveToNextBuffer)
            waitBuffer = this.moveToNextBuffer();
          else if (dataView.byteLength != this.getPacketSize() && waitBuffer && waitBuffer.frameState != 0) {
            waitBuffer = this.moveToNextBuffer();
            this.handleError("wrong csafe frame ending.");
          }
        } else {
          waitBuffer = this.moveToNextBuffer();
        }
      }
    }
    /**
     * detail commands which only set a value: long push 0x00-0x4F and short push 0xD0-0xEF.
     * The reply on these is only the command id without length and data.
     * Within the proprietary get wrappers (GETPMCFG/GETPMDATA) everything is a get, also the
     * 0xE8-0xEF range (workout duration, extended hrm, erg machine type ...).
     * A few set commands do return data (spec: authentication result, bytes written).
     */
    isWrapperCommand(command) {
      return command == 26 || command == 118 || command == 119 || command == 126 || command == 127;
    }
    /** pass the received data (can be empty) to the waiting command and go to the next command in the frame */
    deliverCommandData(waitBuffer) {
      if (waitBuffer.command < CTRL_CMD_SHORT_MIN && waitBuffer.remainingCommandBytes > 0)
        waitBuffer.frameState = 4;
      else
        waitBuffer.frameState = 2;
      try {
        waitBuffer.receivedCSaveCommand({
          command: waitBuffer.command,
          detailCommand: waitBuffer.detailCommand,
          data: waitBuffer.commandData || new Uint8Array(0)
        });
      } catch (e) {
        this.handleError(e);
      }
      waitBuffer.commandData = null;
      waitBuffer.detailCommand = 0;
    }
    isDetailSetCommand(command, detailCommand) {
      if (command == 126 || command == 127)
        return false;
      if (detailCommand == 26 && command == 118)
        return false;
      if ((detailCommand == 52 || detailCommand == 54) && command == 119)
        return false;
      return detailCommand < 80 || detailCommand >= 208 && detailCommand <= 239;
    }
    getPacketSize() {
      throw "getPacketSize not implemented";
    }
    newCsafeBuffer() {
      var csafeBuffer = {
        rawCommands: []
      };
      csafeBuffer.send = (sucess, error) => {
        return this.sendCSafeBuffer(csafeBuffer).then(sucess).catch((e) => {
          this.handleError(e);
          if (error)
            error(e);
          return Promise.reject(e);
        });
      };
      csafeBuffer.addRawCommand = (info) => {
        csafeBuffer.rawCommands.push(info);
        return csafeBuffer;
      };
      commandManager.apply(csafeBuffer, this);
      return csafeBuffer;
    }
  };
  __name(_PerformanceMonitorBase, "PerformanceMonitorBase");
  var PerformanceMonitorBase = _PerformanceMonitorBase;

  // api/lib/esm/usb/index.js
  var usb_exports = {};
  __export(usb_exports, {
    CONCEPT2_VENDOR_ID: () => CONCEPT2_VENDOR_ID,
    DeviceCordovaHid: () => DeviceCordovaHid,
    DeviceNodeHid: () => DeviceNodeHid,
    DeviceWebHid: () => DeviceWebHid,
    DriverCordovaHid: () => DriverCordovaHid,
    DriverNodeHid: () => DriverNodeHid,
    DriverWebHid: () => DriverWebHid,
    REPORT_TYPE: () => REPORT_TYPE,
    USB_CSAVE_SIZE: () => USB_CSAVE_SIZE,
    WRITE_BUF_SIZE: () => WRITE_BUF_SIZE
  });

  // api/lib/esm/usb/CSaveHidUtils.js
  var USB_CSAVE_SIZE = 120;
  var WRITE_BUF_SIZE = 121;
  var REPORT_TYPE = 2;
  var CONCEPT2_VENDOR_ID = 6052;

  // api/lib/esm/usb/DriverNodeHid.js
  var _DeviceNodeHid = class _DeviceNodeHid {
    constructor(deviceInfo) {
      this._deviceInfo = deviceInfo;
    }
    callError(err) {
      if (this._onError)
        this._onError(err);
    }
    open(disconnect, error, receiveData) {
      this._hid = new nodehid.HID(this._deviceInfo.path);
      this._receiveData = receiveData;
      this._onError = error;
      this._hid.on("error", (err) => {
        this.callError(err);
      });
      this._hid.readTimeout(500);
      this._disconnect = disconnect;
      this._deviceInfo.productId;
      return Promise.resolve();
    }
    close() {
      this._hid.close();
      return Promise.resolve();
    }
    sendData(data) {
      return new Promise((resolve, reject) => {
        try {
          if (data.byteLength > USB_CSAVE_SIZE)
            throw `Trying to send to much data, the buffer must be smaller or equal to ${USB_CSAVE_SIZE} and is ${data.byteLength}`;
          var buf = new ArrayBuffer(WRITE_BUF_SIZE);
          var view = new Int8Array(buf);
          view.set([REPORT_TYPE], 0);
          view.set(new Int8Array(data), 1);
          var written = this._hid.write(Array.from(view));
          if (written != WRITE_BUF_SIZE)
            throw `Only ${written} bytes written to usb device. it should be ${WRITE_BUF_SIZE}`;
          resolve();
          this.readData();
        } catch (error) {
          this.callError(error);
          reject(error);
        }
      });
    }
    readData() {
      try {
        this._hid.read((err, inputData) => {
          if (err)
            this.callError(err);
          else {
            if (inputData && inputData.length >= WRITE_BUF_SIZE && inputData[0] == REPORT_TYPE) {
              var endByte = WRITE_BUF_SIZE - 1;
              while (endByte >= 0 && inputData[endByte] == 0)
                endByte--;
              if (endByte >= 0 && inputData[endByte] == FRAME_END_BYTE) {
                var buf = new ArrayBuffer(WRITE_BUF_SIZE);
                var ar = new Int8Array(buf);
                ar.set(inputData, 0);
                var view = new DataView(ar.buffer, 1, endByte);
                this._receiveData(view);
              } else
                this.callError("end csafe frame not found");
            } else
              this.callError("nothing read");
          }
        });
      } catch (error) {
        this.callError(error);
      }
    }
  };
  __name(_DeviceNodeHid, "DeviceNodeHid");
  var DeviceNodeHid = _DeviceNodeHid;
  var _DriverNodeHid = class _DriverNodeHid {
    requestDevics() {
      try {
        var result = [];
        var devices = nodehid.devices();
        devices.forEach((device) => {
          if (device.vendorId == CONCEPT2_VENDOR_ID) {
            var deviceInfo = new DeviceNodeHid(device);
            deviceInfo.serialNumber = device.serialNumber;
            deviceInfo.productId = device.productId;
            deviceInfo.vendorId = device.vendorId;
            deviceInfo.productName = device.product;
            result.push(deviceInfo);
          }
        });
      } catch (error) {
        return Promise.reject(error);
      }
      return Promise.resolve(result);
    }
  };
  __name(_DriverNodeHid, "DriverNodeHid");
  var DriverNodeHid = _DriverNodeHid;

  // api/lib/esm/usb/DriverWebHid.js
  var _DeviceWebHid = class _DeviceWebHid {
    constructor(deviceInfo) {
      this._deviceInfo = deviceInfo;
    }
    callError(err) {
      if (this._onError)
        this._onError(err);
    }
    disconnected(device) {
      if (device == this._deviceInfo) {
        this.detachDisconnect();
        if (this._disconnect) {
          this._disconnect();
        }
      }
    }
    open(disconnect, error, receiveData) {
      if (!this._deviceInfo.opened) {
        this._disconnect = disconnect;
        this._receiveData = receiveData;
        this._deviceInfo.oninputreport = this.receivedReport.bind(this);
        this._deviceInfo.productId;
      }
      return this._deviceInfo.open();
    }
    detachDisconnect() {
      navigator.hid.removeEventListener("disconnect", this.disconnected);
    }
    close() {
      this.detachDisconnect();
      return this._deviceInfo.close();
    }
    sendData(data) {
      if (data.byteLength > USB_CSAVE_SIZE)
        return Promise.reject(`Trying to send to much data, the buffer must be smaller or equal to ${USB_CSAVE_SIZE} and is ${data.byteLength}`);
      var buf = new ArrayBuffer(USB_CSAVE_SIZE);
      var view = new Int8Array(buf);
      view.set(new Int8Array(data), 0);
      return this._deviceInfo.sendReport(REPORT_TYPE, buf);
    }
    receivedReport(ev) {
      var inputData = ev.data;
      if (inputData && inputData.byteLength >= USB_CSAVE_SIZE) {
        var endByte = USB_CSAVE_SIZE - 1;
        while (endByte >= 0 && inputData.getUint8(endByte) == 0)
          endByte--;
        if (endByte >= 0 && inputData.getUint8(endByte) == FRAME_END_BYTE) {
          var view = new DataView(inputData.buffer, 0, endByte);
          this._receiveData(view);
        } else
          this.callError("end csafe frame not found");
      } else
        this.callError("nothing read");
    }
  };
  __name(_DeviceWebHid, "DeviceWebHid");
  var DeviceWebHid = _DeviceWebHid;
  var _DriverWebHid = class _DriverWebHid {
    requestDevics() {
      return new Promise((resolve, reject) => {
        try {
          navigator.hid.requestDevice({ filters: [{
            vendorId: CONCEPT2_VENDOR_ID
          }] }).then((devices) => {
            if (devices.length > 0) {
              var device = devices[0];
              var deviceInfo = new DeviceWebHid(device);
              deviceInfo.productId = device.productId;
              deviceInfo.vendorId = device.vendorId;
              deviceInfo.productName = device.productName;
              resolve([deviceInfo]);
            } else
              reject("device not found");
          }).catch(reject);
        } catch (error) {
          return Promise.reject(error);
        }
      });
    }
  };
  __name(_DriverWebHid, "DriverWebHid");
  var DriverWebHid = _DriverWebHid;

  // api/lib/esm/usb/DriverCordovaHid.js
  var _DeviceCordovaHid = class _DeviceCordovaHid {
    constructor(device) {
      this._device = device;
    }
    callError(err) {
      if (this._onError)
        this._onError(err);
    }
    disconnected(device) {
      if (this._disconnect) {
        this._disconnect();
      }
    }
    open(disconnect, error, receiveData) {
      this._disconnect = disconnect;
      this._receiveData = receiveData;
      return new Promise((resolve, reject) => {
        cordova.plugins.UsbHid.requestPermission(this._device).then(() => {
          return cordova.plugins.UsbHid.open({
            packetSize: WRITE_BUF_SIZE,
            timeout: 1e3,
            skippFirstByteZero: true
          });
        }).then(resolve, reject);
      });
    }
    close() {
      return cordova.plugins.UsbHid.close();
    }
    sendData(data) {
      if (data.byteLength > USB_CSAVE_SIZE)
        return Promise.reject(`Trying to send to much data, the buffer must be smaller or equal to ${USB_CSAVE_SIZE} and is ${data.byteLength}`);
      return new Promise((resolve, reject) => {
        try {
          var buf = new ArrayBuffer(WRITE_BUF_SIZE);
          var view = new Int8Array(buf);
          view.set([REPORT_TYPE], 0);
          view.set(new Int8Array(data), 1);
          cordova.plugins.UsbHid.writeRead(buf).then((data2) => {
            resolve();
            setTimeout(() => {
              if (data2 && data2.byteLength >= WRITE_BUF_SIZE) {
                var inputData = new DataView(data2);
                var endByte = WRITE_BUF_SIZE - 1;
                while (endByte >= 1 && inputData.getUint8(endByte) == 0)
                  endByte--;
                if (endByte >= 1 && inputData.getUint8(endByte) == FRAME_END_BYTE) {
                  var view2 = new DataView(inputData.buffer, 1, endByte);
                  this._receiveData(view2);
                } else
                  this.callError("end csafe frame not found");
              }
            }), 0;
          }).catch(reject);
        } catch (e) {
          reject(e);
        }
      });
    }
  };
  __name(_DeviceCordovaHid, "DeviceCordovaHid");
  var DeviceCordovaHid = _DeviceCordovaHid;
  var _DriverCordovaHid = class _DriverCordovaHid {
    requestDevics() {
      return new Promise((resolve, reject) => {
        try {
          cordova.plugins.UsbHid.enumerateDevices().then((cordovaDevices) => {
            var result = [];
            cordovaDevices.forEach((device) => {
              if (device.vendorId == CONCEPT2_VENDOR_ID.toString()) {
                var deviceInfo = new DeviceCordovaHid(device);
                deviceInfo.serialNumber = device.serialNumber;
                deviceInfo.productId = parseInt(device.productId);
                deviceInfo.vendorId = parseInt(device.vendorId);
                deviceInfo.productName = device.productName;
                result.push(deviceInfo);
              }
            });
            resolve(result);
          }, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
  };
  __name(_DriverCordovaHid, "DriverCordovaHid");
  var DriverCordovaHid = _DriverCordovaHid;

  // api/lib/esm/performancemonitorUsb.js
  var _UsbDevice = class _UsbDevice {
  };
  __name(_UsbDevice, "UsbDevice");
  var UsbDevice = _UsbDevice;
  var WAIT_TIME_MEASURING = 30;
  var WAIT_TIME_INIT = 500;
  var WAIT_TIME_LOW_RES = 200;
  var _StrokeData = class _StrokeData {
    constructor() {
      this.dragFactor = 0;
      this.workDistance = 0;
      this.workTime = 0;
      this.splitTime = 0;
      this.power = 0;
      this.strokesPerMinuteAverage = 0;
      this.strokesPerMinute = 0;
      this.distance = 0;
      this.totCalories = 0;
      this.caloriesPerHour = 0;
      this.heartRate = 0;
    }
  };
  __name(_StrokeData, "StrokeData");
  var StrokeData = _StrokeData;
  var _TrainingData = class _TrainingData {
    constructor() {
      this.duration = 0;
      this.distance = 0;
      this.workoutIntervalCount = 0;
      this.intervalType = 255;
      this.restTime = 0;
      this.endDistance = 0;
      this.endDuration = 0;
    }
  };
  __name(_TrainingData, "TrainingData");
  var TrainingData = _TrainingData;
  var _PerformanceMonitorUsb = class _PerformanceMonitorUsb extends PerformanceMonitorBase {
    constructor() {
      super(...arguments);
      this._nSPMReads = 0;
      this._nSPM = 0;
      this._strokeStateEvent = new Event();
      this._trainingDataEvent = new Event();
      this._strokeDataEvent = new Event();
      this._strokeData = new StrokeData();
      this._trainingData = new TrainingData();
      this._lastTrainingTime = (/* @__PURE__ */ new Date()).getTime();
      this._lastLowResUpdate = null;
      this._autoUpdating = false;
      this._startPhaseTime = 0;
    }
    //sending and reading
    get strokeData() {
      return this._strokeData;
    }
    get trainingData() {
      return this._trainingData;
    }
    get strokeState() {
      return this._strokeState;
    }
    get device() {
      return this._device;
    }
    get strokeStateEvent() {
      return this._strokeStateEvent;
    }
    get trainingDataEvent() {
      return this._trainingDataEvent;
    }
    get strokeDataEvent() {
      return this._strokeDataEvent;
    }
    static canUseNodeHid() {
      return typeof nodehid != "undefined";
    }
    static canUseWebHid() {
      return typeof navigator.hid != "undefined";
    }
    static canUseCordovaHid() {
      return typeof cordova != "undefined" && typeof cordova.plugins != "undefined" && typeof cordova.plugins.UsbHid != "undefined";
    }
    static canUseUsb() {
      return _PerformanceMonitorUsb.canUseNodeHid() || _PerformanceMonitorUsb.canUseWebHid() || _PerformanceMonitorUsb.canUseCordovaHid();
    }
    initialize() {
      super.initialize();
      this.initDriver();
      this._splitCommandsWhenToBigErrorMessage = false;
      this._receivePartialBuffers = false;
    }
    initDriver() {
      if (_PerformanceMonitorUsb.canUseNodeHid()) {
        this._driver = new DriverNodeHid();
      } else if (_PerformanceMonitorUsb.canUseCordovaHid()) {
        this._driver = new DriverCordovaHid();
      } else if (_PerformanceMonitorUsb.canUseWebHid()) {
        this._driver = new DriverWebHid();
      }
    }
    checkInitDriver() {
      if (!this._driver)
        this.initDriver();
      if (!this._driver)
        throw "No suitable driver found";
    }
    get driver() {
      return this._driver;
    }
    set driver(value) {
      this._driver = value;
    }
    driver_write(data) {
      if (this.connectionState != MonitorConnectionState.readyForCommunication)
        return Promise.reject("Can not write, erogmeter is not connected");
      return new Promise((resolve, reject) => {
        this._device.sendData(data.buffer).then(resolve).catch((err) => {
          this.disconnected();
          reject(err);
        });
      });
    }
    receiveData(data) {
      this.handeReceivedDriverData(data);
    }
    sendCSafeBuffer(csafeBuffer) {
      if (this.connectionState != MonitorConnectionState.readyForCommunication)
        return Promise.reject("can not send data, not connected");
      return new Promise((resolve, reject) => {
        if (this.connectionState != MonitorConnectionState.readyForCommunication)
          reject("can not send data, not connected");
        {
          this.traceInfo("send " + JSON.stringify(csafeBuffer.rawCommands));
          super.sendCSafeBuffer(csafeBuffer).then(() => {
            resolve();
          }).catch((e) => {
            if (e != CSAFE_TIME_OUT_ERROR)
              this.disconnected();
            this.handleError(e);
            this.traceInfo("end buzy");
            reject(e);
          });
        }
      });
    }
    requestDevics() {
      return new Promise((resolve, reject) => {
        try {
          this.checkInitDriver();
          this._driver.requestDevics().then((driverDevices) => {
            var result = [];
            driverDevices.forEach((driverDevice) => {
              var device = new UsbDevice();
              device.productId = driverDevice.productId;
              device.productName = driverDevice.productName;
              device.vendorId = driverDevice.vendorId;
              device.serialNumber = driverDevice.serialNumber;
              device._internalDevice = driverDevice;
              result.push(device);
            });
            resolve(result);
          }).catch(reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    disconnect() {
      if (this.connectionState >= MonitorConnectionState.deviceReady) {
        if (this._device)
          this._device.close();
        this.changeConnectionState(MonitorConnectionState.deviceReady);
      }
    }
    disconnected() {
      if (this._device) {
        try {
          var closing = this._device.close();
          if (closing && closing.catch)
            closing.catch(() => {
            });
        } catch (e) {
        }
        this.changeConnectionState(MonitorConnectionState.deviceReady);
        this._device = null;
      }
    }
    connectToDevice(device) {
      if (!this._driver)
        return Promise.reject("driver not set");
      if (!device)
        return Promise.reject("device is null");
      this._device = device._internalDevice;
      this.changeConnectionState(MonitorConnectionState.connecting);
      var result = this._device.open(this.disconnected.bind(this), this.handleError.bind(this), this.receiveData.bind(this));
      result.then(() => {
        this.changeConnectionState(MonitorConnectionState.connected);
        this.changeConnectionState(MonitorConnectionState.readyForCommunication);
      });
      return result;
    }
    getPacketSize() {
      return USB_CSAVE_SIZE - 1;
    }
    highResolutionUpdate() {
      this.traceInfo("start high res update");
      var previousStrokeState = this.strokeState;
      return new Promise((resolve, reject) => {
        this.newCsafeBuffer().getStrokeState({
          onDataReceived: /* @__PURE__ */ __name((strokeState) => {
            this.newStrokeState(strokeState);
          }, "onDataReceived")
        }).send().then(() => {
          this.traceInfo("end high res update");
          if (this.strokeState != previousStrokeState) {
            var now = (/* @__PURE__ */ new Date()).getTime();
            var doPowerCurveUpdate = this.strokeState == 4;
            if (doPowerCurveUpdate || this._lastLowResUpdate == null || !this.isWaiting() && now - this._lastLowResUpdate > WAIT_TIME_LOW_RES) {
              this._lastLowResUpdate = now;
              this.traceInfo("Start low res update");
              this.lowResolutionUpdate().then(() => {
                if (doPowerCurveUpdate && this.powerCurveEvent.count > 0) {
                  this.traceInfo("start power curveupdate");
                  this.handlePowerCurve().then(() => {
                    this.traceInfo("end power curve and end low res update");
                    this.traceInfo("resolve high");
                    resolve();
                  }).catch(reject);
                } else {
                  this.traceInfo("end low res update");
                  this.traceInfo("resolve high");
                  resolve();
                }
              }).catch(reject);
            } else {
              this.traceInfo("resolve high");
              resolve();
            }
          } else {
            this.traceInfo("resolve high");
            resolve();
          }
        }).catch(reject);
      });
    }
    handlePowerCurve() {
      return this.newCsafeBuffer().getPowerCurve({
        onDataReceived: /* @__PURE__ */ __name((curve) => {
          this.powerCurveEvent.pub(curve);
          this._powerCurve = curve;
        }, "onDataReceived")
      }).send();
    }
    connected() {
      super.connected();
      setTimeout(() => {
        this.autoUpdate();
      }, 500);
    }
    listeningToEvents() {
      return;
    }
    autoUpdate(first = true) {
      this.traceInfo("auto update :" + first);
      if (first && (this.strokeStateEvent.count == 0 && this.trainingDataEvent.count == 0 && this.strokeDataEvent.count == 0))
        return;
      if (this.connectionState == MonitorConnectionState.readyForCommunication && (!first || !this._autoUpdating)) {
        this._autoUpdating = true;
        try {
          this.update().then(() => {
            this.nextAutoUpdate();
          }).catch((error) => {
            this.handleError(error);
            this.nextAutoUpdate();
          });
        } catch (error) {
          this.handleError(error);
          this.nextAutoUpdate();
        }
      } else {
        this.traceInfo("no auto update");
        this._autoUpdating = false;
      }
    }
    isWaiting() {
      const waitingStates = [
        0,
        10,
        11,
        12,
        13
        /* WorkoutState.rearm */
      ];
      return this.strokeState == 0 && waitingStates.indexOf(this.trainingData.workoutState) >= 0;
    }
    nextAutoUpdate() {
      this.traceInfo("nextAutoUpdate");
      var waitTime = this.isWaiting() ? WAIT_TIME_INIT : WAIT_TIME_MEASURING;
      if (this.connectionState == MonitorConnectionState.readyForCommunication) {
        setTimeout(() => {
          this.autoUpdate(false);
        }, waitTime);
      } else
        this._autoUpdating = false;
    }
    update() {
      return new Promise((resolve, reject) => {
        this.highResolutionUpdate().then(() => {
          var currenttime = (/* @__PURE__ */ new Date()).getTime();
          var diff = currenttime - this._lastTrainingTime;
          if (this.trainingData.workoutState != 1 && diff > 200 || this.trainingData.workoutState == 1 && diff > 1e3) {
            this.traceInfo("start training update");
            this.trainingDataUpdate().then(() => {
              this.traceInfo("resolved training update");
              resolve();
            }, reject);
          } else
            resolve();
        }).catch(reject);
      });
    }
    calcStrokeStateDuration() {
      var duration = 0;
      if (this.strokeState == 4 || this.strokeState == 2) {
        var endPhase = (/* @__PURE__ */ new Date()).getTime();
        duration = endPhase - this._startPhaseTime;
        this._startPhaseTime = endPhase;
      }
      if (this.strokeState == 1 || this.strokeState == 0) {
        this._startPhaseTime = (/* @__PURE__ */ new Date()).getTime();
      }
      return duration;
    }
    lowResolutionUpdate() {
      return this.newCsafeBuffer().getDragFactor({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.dragFactor = value;
        }, "onDataReceived")
      }).getWorkDistance({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.workDistance = value;
        }, "onDataReceived")
      }).getPace({
        onDataReceived: /* @__PURE__ */ __name((pace) => {
          var caloriesPerHour = 0;
          var paced = pace / 1e3;
          if (pace > 0) {
            var paced = pace / 1e3;
            caloriesPerHour = Math.round(2.8 / (paced * paced * paced) * (4 * 0.8604) + 300);
          }
          this.strokeData.caloriesPerHour = caloriesPerHour;
          var fPace = pace / 2;
          this.strokeData.splitTime = fPace * 1e3;
        }, "onDataReceived")
      }).getCalories({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.totCalories = value;
        }, "onDataReceived")
      }).getCadence({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          if (value > 0) {
            this._nSPM += value;
            this._nSPMReads++;
            this.strokeData.strokesPerMinute = value;
            this.strokeData.strokesPerMinuteAverage = this._nSPM / this._nSPMReads;
          }
        }, "onDataReceived")
      }).getPower({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.power = value;
        }, "onDataReceived")
      }).getWorkTime({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.workTime = value;
        }, "onDataReceived")
      }).getHorizontal({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.distance = value;
        }, "onDataReceived")
      }).getHeartRate({
        onDataReceived: /* @__PURE__ */ __name((value) => {
          this.strokeData.heartRate = value;
        }, "onDataReceived")
      }).getStrokeStats({
        onDataReceived: /* @__PURE__ */ __name((strokeDistance, driveTime, strokeRecoveryTime, strokeCount) => {
          this.strokeData.strokeDistance = strokeDistance;
          this.strokeData.driveTime = driveTime;
          this.strokeData.strokeRecoveryTime = strokeRecoveryTime;
          this.strokeData.strokeCount = strokeCount;
          this.strokeDataEvent.pub(this.strokeData);
        }, "onDataReceived")
      }).send().then(() => {
        this.traceInfo("after low res update");
        this.strokeDataEvent.pub(this.strokeData);
      });
    }
    newStrokeState(state) {
      if (state != this.strokeState) {
        var oldState = this.strokeState;
        this._strokeState = state;
        var duration = this.calcStrokeStateDuration();
        this.strokeStateEvent.pub(oldState, state, duration);
      }
    }
    trainingDataUpdate() {
      this._lastTrainingTime = (/* @__PURE__ */ new Date()).getTime();
      var changed = false;
      var strokeDataChanged = false;
      var actualDistance = 0;
      var actualTime = 0;
      var duration = 0;
      var distance = 0;
      return this.newCsafeBuffer().getWorkoutType({ onDataReceived: /* @__PURE__ */ __name((value) => {
        if (this.trainingData.workoutType != value) {
          this.trainingData.workoutType = value;
          changed = true;
        }
      }, "onDataReceived") }).getWorkoutState({ onDataReceived: /* @__PURE__ */ __name((value) => {
        if (this.trainingData.workoutState != value) {
          this.trainingData.workoutState = value;
          changed = true;
        }
      }, "onDataReceived") }).getWorkoutIntervalCount({ onDataReceived: /* @__PURE__ */ __name((value) => {
        if (this.trainingData.workoutIntervalCount != value) {
          this.trainingData.workoutIntervalCount = value;
          changed = true;
        }
      }, "onDataReceived") }).getWorkoutIntervalType({ onDataReceived: /* @__PURE__ */ __name((value) => {
        if (this.trainingData.intervalType != value) {
          this.trainingData.intervalType = value;
          changed = true;
        }
      }, "onDataReceived") }).getWorkoutIntervalRestTime({ onDataReceived: /* @__PURE__ */ __name((value) => {
        if (this.trainingData.restTime != value) {
          this.trainingData.restTime = value;
          changed = true;
        }
      }, "onDataReceived") }).getWorkTime({ onDataReceived: /* @__PURE__ */ __name((value) => {
        duration = value;
      }, "onDataReceived") }).getWorkDistance({ onDataReceived: /* @__PURE__ */ __name((value) => {
        distance = value;
      }, "onDataReceived") }).getWork({ onDataReceived: /* @__PURE__ */ __name((value) => {
        actualTime = value;
      }, "onDataReceived") }).getHorizontal({ onDataReceived: /* @__PURE__ */ __name((value) => {
        actualDistance = value;
      }, "onDataReceived") }).send().then(() => {
        if (this.strokeState <= 1 && actualDistance == 0) {
          if (this._nSPM != 0) {
            this.resetStartRowing();
            strokeDataChanged = true;
          }
          var durationRound = Math.round(duration);
          if (this.trainingData.duration != durationRound) {
            this.trainingData.duration = durationRound;
            changed = true;
          }
          var distanceRound = Math.round(distance);
          if (this.trainingData.distance != distanceRound) {
            this.trainingData.distance = distanceRound;
            changed = true;
          }
        }
        if (this.trainingData.workoutState == 12 && (this.trainingData.endDuration === 0 && this.trainingData.endDistance === 0)) {
          if (this.trainingData.workoutType >= 2 && this.trainingData.workoutType <= 5) {
            if (this.trainingData.duration && this.trainingData.duration > 0) {
              this.strokeData.workTime = this.trainingData.duration;
              this.strokeData.workDistance = distance;
              this.strokeData.distance = distance;
              this.trainingData.endDistance = distance;
              this.trainingData.endDuration = this.trainingData.duration;
            } else if (this.trainingData.distance > 0) {
              this.strokeData.workTime = duration;
              this.strokeData.workDistance = 0;
              this.strokeData.distance = distance;
              this.trainingData.endDistance = this.trainingData.distance;
              this.trainingData.endDuration = duration;
            }
            strokeDataChanged = true;
          }
          changed = true;
        }
        if (this.trainingData.workoutState != 12 && (this.trainingData.endDistance || this.trainingData.endDistance != 0 || this.trainingData.endDuration != 0 || this.trainingData.endDuration)) {
          this.trainingData.endDistance = 0;
          this.trainingData.endDuration = 0;
          changed = true;
        }
        if (strokeDataChanged)
          this._strokeDataEvent.pub(this.strokeData);
        if (changed)
          this.trainingDataEvent.pub(this.trainingData);
      });
    }
    resetStartRowing() {
      this._nSPM = 0;
      this._nSPMReads = 0;
      this.strokeData.dragFactor = 0;
      this.strokeData.splitTime = 0;
      this.strokeData.power = 0;
      this.strokeData.strokesPerMinuteAverage = 0;
      this.strokeData.strokesPerMinute = 0;
      this.strokeData.distance = 0;
      this.strokeData.totCalories = 0;
      this.strokeData.caloriesPerHour = 0;
      this.strokeData.heartRate = 0;
    }
  };
  __name(_PerformanceMonitorUsb, "PerformanceMonitorUsb");
  var PerformanceMonitorUsb = _PerformanceMonitorUsb;

  // api/lib/esm/ble/index.js
  var ble_exports = {};
  __export(ble_exports, {
    DriverBleat: () => DriverBleat,
    DriverSimpleBLE: () => DriverSimpleBLE,
    DriverWebBlueTooth: () => DriverWebBlueTooth,
    EXTRA_ROWING_SUMMARY_CHARACTERISIC: () => EXTRA_ROWING_SUMMARY_CHARACTERISIC,
    EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC: () => EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC,
    EXTRA_STATUS1_CHARACTERISIC: () => EXTRA_STATUS1_CHARACTERISIC,
    EXTRA_STATUS2_CHARACTERISIC: () => EXTRA_STATUS2_CHARACTERISIC,
    EXTRA_STROKE_DATA_CHARACTERISIC: () => EXTRA_STROKE_DATA_CHARACTERISIC,
    FORCE_CURVE_DATA_CHARACTERISIC: () => FORCE_CURVE_DATA_CHARACTERISIC,
    FWREVISION_CHARACTERISIC: () => FWREVISION_CHARACTERISIC,
    HEART_RATE_BELT_INFO_CHARACTERISIC: () => HEART_RATE_BELT_INFO_CHARACTERISIC,
    HEART_RATE_DEVICE_SERVICE: () => HEART_RATE_DEVICE_SERVICE,
    HEART_RATE_MEASUREMENT: () => HEART_RATE_MEASUREMENT,
    HWREVISION_CHARACTERISIC: () => HWREVISION_CHARACTERISIC,
    MACHINETYPE_CHARACTERISIC: () => MACHINETYPE_CHARACTERISIC,
    MANUFNAME_CHARACTERISIC: () => MANUFNAME_CHARACTERISIC,
    MODELNUMBER_CHARACTERISIC: () => MODELNUMBER_CHARACTERISIC,
    MULTIPLEXED_INFO_CHARACTERISIC: () => MULTIPLEXED_INFO_CHARACTERISIC,
    NOTIFICATION_DESCRIPTOR: () => NOTIFICATION_DESCRIPTOR,
    PACKET_SIZE: () => PACKET_SIZE,
    PMCONTROL_SERVICE: () => PMCONTROL_SERVICE,
    PMDEVICE: () => PMDEVICE,
    PMDEVICE_INFO_SERVICE: () => PMDEVICE_INFO_SERVICE,
    PMROWING_SERVICE: () => PMROWING_SERVICE,
    RECEIVE_FROM_PM_CHARACTERISIC: () => RECEIVE_FROM_PM_CHARACTERISIC,
    ROWING_STATUS_CHARACTERISIC: () => ROWING_STATUS_CHARACTERISIC,
    ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC: () => ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC,
    ROWING_SUMMARY_CHARACTERISIC: () => ROWING_SUMMARY_CHARACTERISIC,
    RecordingDriver: () => RecordingDriver,
    RecordingEventType: () => RecordingEventType,
    ReplayDriver: () => ReplayDriver,
    SERIALNUMBER_CHARACTERISTIC: () => SERIALNUMBER_CHARACTERISTIC,
    SPLIT_INTERVAL_DATA_CHARACTERISIC: () => SPLIT_INTERVAL_DATA_CHARACTERISIC,
    STROKE_DATA_CHARACTERISIC: () => STROKE_DATA_CHARACTERISIC,
    TRANSMIT_TO_PM_CHARACTERISIC: () => TRANSMIT_TO_PM_CHARACTERISIC,
    hasWebBlueTooth: () => hasWebBlueTooth
  });

  // api/lib/esm/ble/DriverBleat.js
  var _DriverBleat = class _DriverBleat {
    //simple wrapper for bleat characteristic functions
    getCharacteristic(serviceUid, characteristicUid) {
      var service = this._device.services[serviceUid];
      if (service) {
        var found = service.characteristics[characteristicUid];
        if (found)
          return found;
        else
          throw `characteristics ${characteristicUid} not found in service ${serviceUid}`;
      } else
        throw `service ${serviceUid} not found`;
    }
    connect(device, disconnectFn) {
      return new Promise((resolve, reject) => {
        try {
          var newDevice = device._internalDevice;
          newDevice.connect(() => {
            this._device = newDevice;
            resolve();
          }, disconnectFn, false, (e) => {
            reject(e);
          });
        } catch (e) {
          reject(e);
        }
      });
    }
    disconnect() {
      if (this._device)
        this._device.disconnect();
    }
    startScan(foundFn) {
      return new Promise((resolve, reject) => {
        try {
          bleat.startScan((device) => {
            foundFn({
              address: device.address,
              name: device.name,
              rssi: device.adData.rssi,
              _internalDevice: device
            });
          }, reject);
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
    stopScan() {
      return new Promise((resolve, reject) => {
        try {
          bleat.stopScan(reject);
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      return new Promise((resolve, reject) => {
        try {
          var dataView = new DataView(data.buffer);
          this.getCharacteristic(serviceUIID, characteristicUUID).write(dataView, resolve, reject);
          resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).read((data) => {
            resolve(data.buffer);
          }, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).enableNotify((data) => {
            receive(data.buffer);
          }, resolve, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).disableNotify(resolve, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
  };
  __name(_DriverBleat, "DriverBleat");
  var DriverBleat = _DriverBleat;

  // api/lib/esm/ble/DriverSimpleBLE.js
  var _DriverSimpleBLE = class _DriverSimpleBLE {
    connect(device, disconnectFn) {
      return new Promise((resolve, reject) => {
      });
    }
    disconnect() {
      simpleBLE.disconnect();
    }
    startScan(foundFn) {
      return new Promise((resolve, reject) => {
      });
    }
    stopScan() {
      return new Promise((resolve, reject) => {
      });
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      return new Promise((resolve, reject) => {
      });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
      });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      return new Promise((resolve, reject) => {
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
      });
    }
  };
  __name(_DriverSimpleBLE, "DriverSimpleBLE");
  var DriverSimpleBLE = _DriverSimpleBLE;

  // api/lib/esm/ble/DriverWebBlueTooth.js
  function hasWebBlueTooth() {
    return navigator && typeof navigator.bluetooth !== "undefined";
  }
  __name(hasWebBlueTooth, "hasWebBlueTooth");
  var _DriverWebBlueTooth = class _DriverWebBlueTooth {
    //should queue the read and writes, this may be the cause of the blocking issues, this is a work arround for the chrome web blue tooth problem
    //private _functionQueue : utils.FunctionQueue = new utils.FunctionQueue(1); //1 means one at a time
    constructor(_performanceMonitor, _scanServices, _scanOptionalServices) {
      this._performanceMonitor = _performanceMonitor;
      this._scanServices = _scanServices;
      this._scanOptionalServices = _scanOptionalServices;
      this._listenerMap = {};
      this._listerCharacteristicMap = {};
    }
    //simple wrapper for bleat characteristic functions
    getCharacteristic(serviceUid, characteristicUid) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`getCharacteristic ${characteristicUid} `);
      return new Promise((resolve, reject) => {
        if (!this._server || !this._server.connected)
          reject("server not connected");
        else
          this._server.getPrimaryService(serviceUid).then((service) => {
            return service.getCharacteristic(characteristicUid);
          }).then(resolve, reject);
      });
    }
    onDisconnected(event) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`onDisconnected `);
      if (this._disconnectFn)
        this._disconnectFn();
      this.clearConnectionVars();
    }
    clearConnectionVars() {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`clearConnectionVars `);
      if (this._device)
        this._device.removeEventListener("ongattserverdisconnected", this.onDisconnected);
      this._device = null;
      this._server = null;
      this._disconnectFn = null;
      this._listenerMap = {};
      this._listerCharacteristicMap = {};
    }
    connect(device, disconnectFn) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`connect `);
      return new Promise((resolve, reject) => {
        try {
          var newDevice = device._internalDevice;
          newDevice.addEventListener("gattserverdisconnected", this.onDisconnected.bind(this));
          newDevice.ongattserverdisconnected = this.onDisconnected.bind(this);
          newDevice.gatt.connect().then((server) => {
            this._device = newDevice;
            this._server = server;
            this._disconnectFn = disconnectFn;
            resolve();
          }, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    disconnect() {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`disconnect `);
      if (this._server && this._server.connected)
        this._server.disconnect();
      else
        this.clearConnectionVars();
    }
    startScan(foundFn) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`startScan `);
      return new Promise((resolve, reject) => {
        try {
          navigator.bluetooth.requestDevice({
            filters: [
              {
                services: this._scanServices
              }
            ],
            optionalServices: this._scanOptionalServices
          }).then((device) => {
            foundFn({
              address: device.id,
              name: device.name,
              rssi: typeof device.adData !== "undefined" && device.adData.rssi ? device.adData.rssi : 0,
              _internalDevice: device
            });
          }).then(resolve, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    stopScan() {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`stopScan `);
      if (typeof navigator.bluetooth.cancelRequest !== "undefined")
        return navigator.bluetooth.cancelRequest();
      else
        return new Promise((resolve, reject) => {
          resolve();
        });
    }
    /*
      public writeCharacteristic(serviceUIID : string,characteristicUUID:string, data:ArrayBufferView) : Promise<void> {
        if (this._performanceMonitor.logLevel==LogLevel.trace)
          this._performanceMonitor.traceInfo(`writeCharacteristic ${characteristicUUID} : ${data} `);
    
        //run read and write one at a time , wait for the result and then call the next
        //this is a workaround for a problem of web blue tooth
        //not yet tested!
        return this._functionQueue.add(
            this.doWriteCharacteristic,
            this,serviceUIID,characteristicUUID,data);
      }
      */
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`writeCharacteristic ${characteristicUUID} : ${data} `);
      if (!this._device || !this._device.gatt || !this._device.gatt.connected) {
        this.onDisconnected(null);
        return Promise.reject("Not connected");
      }
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).then((characteristic) => {
            return characteristic.writeValue(data.buffer);
          }).then(resolve).catch((e) => {
            reject(e);
            if (!this._device.gatt.connected)
              this.onDisconnected(null);
          });
        } catch (e) {
          reject(e);
        }
      });
    }
    /*
      public readCharacteristic(serviceUIID : string,characteristicUUID:string) : Promise<ArrayBuffer> {
        if (this._performanceMonitor.logLevel==LogLevel.trace)
          this._performanceMonitor.traceInfo(`readCharacteristic ${characteristicUUID}  `);
    
        //run read and write one at a time , wait for the result and then call the next
        //this is a workaround for a problem of web blue tooth
        //not yet tested!
        return this._functionQueue.add(
            this.doReadCharacteristic,
            this,serviceUIID,characteristicUUID);
      }
      */
    readCharacteristic(serviceUIID, characteristicUUID) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`readCharacteristic ${characteristicUUID}  `);
      if (!this._device || !this._device.gatt || !this._device.gatt.connected) {
        this.onDisconnected(null);
        return Promise.reject("Not connected");
      }
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).then((characteristic) => {
            return characteristic.readValue();
          }).then((data) => {
            if (this._performanceMonitor.logLevel == LogLevel.trace)
              this._performanceMonitor.traceInfo(`doReadCharacteristic ${characteristicUUID} : ${typedArrayToHexString(data.buffer, true)} `);
            resolve(data.buffer);
          }).catch((e) => {
            reject(e);
            if (!this._device.gatt.connected)
              this.onDisconnected(null);
          });
          ;
        } catch (e) {
          reject(e);
        }
      });
    }
    onCharacteristicValueChanged(event) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`onCharacteristicValueChanged ${event.target.uuid} : ${typedArrayToHexString(event.target.value.buffer, true)} `);
      try {
        if (!this._device.gatt.connected) {
          this.onDisconnected(null);
          throw "Not connected";
        }
        let func = this._listenerMap[event.target.uuid];
        if (func)
          func(event.target.value.buffer);
      } catch (e) {
        if (this._performanceMonitor)
          this._performanceMonitor.handleError(e.toString());
        else
          throw e;
      }
    }
    /*private onCharacteristicValueChanged(uuid,buffer) : Promise<void> {
        return new Promise<void>((resolve, reject) => {
          try {
            let func=this._listerMap[uuid];
            if (func) {
                func(buffer);
                resolve();
            }
            else throw "characteristics uuid "+uuid.toString()+" not found in map";
          }
          catch(e) {
            if (this._performanceMonitor)
              this._performanceMonitor.handleError(e.toString());
            reject(e);
          }
    
        });
      }
      
      private onCharacteristicValueChanged(event:webbluetooth.CharacteristicsValueChangedEvent) {
        if (this._performanceMonitor.logLevel==LogLevel.trace)
          this._performanceMonitor.traceInfo(`onCharacteristicValueChanged ${event.target.uuid} : ${utils.typedArrayToHexString(event.target.value.buffer)} `);
        //this may prevent hanging, just a test
          //process one at a time to prevent dead locks
        this._functionQueue.add(
              this.doOnCharacteristicValueChanged,this,event.target.uuid,event.target.value.buffer);
    
        return true;
      }
      */
    enableNotification(serviceUIID, characteristicUUID, receive) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`enableNotification ${characteristicUUID}  `);
      if (!this._device.gatt.connected) {
        this.onDisconnected(null);
        return Promise.reject("Not connected");
      }
      return new Promise((resolve, reject) => {
        try {
          this.getCharacteristic(serviceUIID, characteristicUUID).then((characteristic) => {
            return characteristic.startNotifications().then((_) => {
              this._listenerMap[characteristicUUID] = receive;
              this._listerCharacteristicMap[characteristicUUID] = characteristic;
              characteristic.addEventListener("characteristicvaluechanged", this.onCharacteristicValueChanged.bind(this));
              resolve();
            }, reject);
          }).then(resolve, reject);
        } catch (e) {
          reject(e);
        }
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      if (this._performanceMonitor.logLevel == LogLevel.trace)
        this._performanceMonitor.traceInfo(`disableNotification ${characteristicUUID}  `);
      return new Promise((resolve, reject) => {
        try {
          if (typeof this._listenerMap[characteristicUUID] !== "undefined" && this._listenerMap[characteristicUUID]) {
            this.getCharacteristic(serviceUIID, characteristicUUID).then((characteristic) => {
              characteristic.stopNotifications().then(() => {
                this._listenerMap[characteristic.uuid] = null;
                this._listerCharacteristicMap[characteristic.uuid] = null;
                characteristic.removeEventListener("characteristicvaluechanged", this.onCharacteristicValueChanged);
                resolve();
              }, reject);
            });
          } else
            resolve();
        } catch (e) {
          reject(e);
        }
      });
    }
  };
  __name(_DriverWebBlueTooth, "DriverWebBlueTooth");
  var DriverWebBlueTooth = _DriverWebBlueTooth;

  // api/lib/esm/ble/RecordingDriver.js
  var RecordingEventType;
  (function(RecordingEventType2) {
    RecordingEventType2[RecordingEventType2["startScan"] = 0] = "startScan";
    RecordingEventType2[RecordingEventType2["scanFoundFn"] = 1] = "scanFoundFn";
    RecordingEventType2[RecordingEventType2["stopScan"] = 2] = "stopScan";
    RecordingEventType2[RecordingEventType2["connect"] = 3] = "connect";
    RecordingEventType2[RecordingEventType2["disconnectFn"] = 4] = "disconnectFn";
    RecordingEventType2[RecordingEventType2["disconnect"] = 5] = "disconnect";
    RecordingEventType2[RecordingEventType2["writeCharacteristic"] = 6] = "writeCharacteristic";
    RecordingEventType2[RecordingEventType2["readCharacteristic"] = 7] = "readCharacteristic";
    RecordingEventType2[RecordingEventType2["enableNotification"] = 8] = "enableNotification";
    RecordingEventType2[RecordingEventType2["notificationReceived"] = 9] = "notificationReceived";
    RecordingEventType2[RecordingEventType2["disableNotification"] = 10] = "disableNotification";
  })(RecordingEventType || (RecordingEventType = {}));
  var _RecordingDriver = class _RecordingDriver {
    constructor(performanceMonitor, realDriver) {
      this._events = [];
      this._performanceMonitor = performanceMonitor;
      this._realDriver = realDriver;
    }
    getRelativeTime() {
      return getTime() - this._startTime;
    }
    addRecording(eventType, data) {
      var newRec = {
        timeStamp: this.getRelativeTime(),
        eventType: RecordingEventType[eventType]
      };
      if (data) {
        newRec.data = data;
      }
      this._events.push(newRec);
      return newRec;
    }
    get events() {
      return this._events;
    }
    set events(value) {
      this._events = value;
    }
    clear() {
      this._events = [];
    }
    startRecording() {
      this.clear();
      this._startTime = getTime();
    }
    recordResolveFunc(resolve, rec) {
      return () => {
        rec.timeStampReturn = this.getRelativeTime();
        resolve();
      };
    }
    recordResolveBufferFunc(resolve, rec) {
      return (data) => {
        rec.timeStampReturn = this.getRelativeTime();
        rec.data.data = typedArrayToHexString(data);
        resolve(data);
      };
    }
    recordErrorFunc(reject, rec) {
      return (e) => {
        rec.timeStampReturn = this.getRelativeTime();
        rec.error = e;
        reject(e);
      };
    }
    startScan(foundFn) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.startScan);
        this._realDriver.startScan((device) => {
          this.addRecording(RecordingEventType.scanFoundFn, {
            address: device.address,
            name: device.name,
            rssi: device.rssi
          });
          foundFn(device);
        }).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
    stopScan() {
      this.addRecording(RecordingEventType.stopScan);
      this._realDriver.stopScan();
    }
    connect(device, disconnectFn) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.connect);
        this._realDriver.connect(device, () => {
          this.addRecording(RecordingEventType.disconnectFn);
          disconnectFn();
        }).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
    disconnect() {
      this.addRecording(RecordingEventType.disconnect);
      this._realDriver.disconnect();
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.writeCharacteristic, {
          serviceUIID,
          characteristicUUID,
          data: typedArrayToHexString(data.buffer)
        });
        this._realDriver.writeCharacteristic(serviceUIID, characteristicUUID, data).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.readCharacteristic, {
          serviceUIID,
          characteristicUUID
        });
        this._realDriver.readCharacteristic(serviceUIID, characteristicUUID).then(this.recordResolveBufferFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.enableNotification, {
          serviceUIID,
          characteristicUUID
        });
        this._realDriver.enableNotification(serviceUIID, characteristicUUID, (data) => {
          this.addRecording(RecordingEventType.notificationReceived, {
            serviceUIID,
            characteristicUUID,
            data: typedArrayToHexString(data)
          });
          receive(data);
        }).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        var rec = this.addRecording(RecordingEventType.disableNotification, {
          serviceUIID,
          characteristicUUID
        });
        this._realDriver.disableNotification(serviceUIID, characteristicUUID).then(this.recordResolveFunc(resolve, rec), this.recordErrorFunc(reject, rec));
      });
    }
  };
  __name(_RecordingDriver, "RecordingDriver");
  var RecordingDriver = _RecordingDriver;

  // api/lib/esm/ble/ReplayDriver.js
  var _ReplayDriver = class _ReplayDriver {
    getRelativeTime() {
      return getTime() - this._startTime;
    }
    constructor(performanceMonitor, realDriver) {
      this._events = [];
      this._eventCallBackMethods = [];
      this._eventCallbacks = [];
      this._playing = false;
      this._eventIndex = 0;
      this._checkQueueTimerId = null;
      this._performanceMonitor = performanceMonitor;
      this._realDriver = realDriver;
    }
    get events() {
      return this._events;
    }
    isCallBack(eventType) {
      return eventType == RecordingEventType.scanFoundFn || eventType == RecordingEventType.disconnectFn || eventType == RecordingEventType.notificationReceived;
    }
    isSameEvent(event1, event2) {
      var result = event1.eventType == event2.eventType;
      if (result && isDefined(event1.data) && isDefined(event2.data) && event1.data && event2.data) {
        let data1 = event1.data;
        let data2 = event2.data;
        if (result && (isDefined(data1.serviceUIID) || isDefined(data2.serviceUIID)))
          result = data1.serviceUIID == data2.serviceUIID;
        if (result && (isDefined(data1.characteristicUUID) || isDefined(data2.characteristicUUID)))
          result = data1.characteristicUUID == data2.characteristicUUID;
      }
      return result;
    }
    runEvent(event, queuedEvent) {
      if (this._performanceMonitor.logLevel >= LogLevel.trace)
        this._performanceMonitor.traceInfo("run event:" + JSON.stringify(event));
      if (event.error) {
        queuedEvent.reject(event.error);
      } else {
        var data = null;
        if (event.data) {
          data = event.data;
          var eventType = RecordingEventType[event.eventType];
          if (eventType == RecordingEventType.readCharacteristic || eventType == RecordingEventType.notificationReceived) {
            data = hexStringToTypedArray(data.data).buffer;
          }
        }
        if (queuedEvent.resolve) {
          try {
            if (data)
              queuedEvent.resolve(data);
            else
              queuedEvent.resolve();
          } catch (e) {
            this._performanceMonitor.handleError("Error: while replaying event" + e);
          }
        }
      }
    }
    runTimedEvent(event, queuedEvent) {
      setTimeout(() => {
        this.runEvent(event, queuedEvent);
      }, queuedEvent.timeStamp - event.timeStamp);
    }
    removeEvent(i) {
      this._events.splice(i, 1);
    }
    checkQueue() {
      var keepChecking = true;
      while (keepChecking && this._events.length > 0 && this._events[0].timeStamp <= this.getRelativeTime()) {
        keepChecking = false;
        var event = this._events[0];
        if (this.isCallBack(RecordingEventType[event.eventType])) {
          if (event.timeStamp <= this.getRelativeTime()) {
            var found = false;
            this._eventCallbacks.forEach((callbackEvent) => {
              if (this.isSameEvent(event, callbackEvent)) {
                this.runEvent(event, callbackEvent);
                keepChecking = true;
                found = true;
              }
            });
            if (found)
              this.removeEvent(0);
          }
        } else {
          if (this._eventCallBackMethods.length > 0) {
            for (var i = 0; i < this._eventCallBackMethods.length; i++) {
              var eventQueued = this._eventCallBackMethods[i];
              if (this.isSameEvent(eventQueued, event)) {
                this._eventCallBackMethods.splice(i, 1);
                this.removeEvent(0);
                keepChecking = true;
                if (event.timeStamp <= eventQueued.timeStamp)
                  this.runEvent(event, eventQueued);
                else
                  this.runTimedEvent(event, eventQueued);
                break;
              }
            }
          }
        }
      }
      if (this._events.length > 0) {
        let event2 = this._events[0];
        this.timeNextCheck(event2.timeStamp);
      }
      this.checkAllEventsProcessd();
    }
    checkAllEventsProcessd() {
      var allDone = this.events.length == 0 && this._eventCallBackMethods.length == 0;
      if (allDone && this.playing) {
        this.playing = false;
      }
      return allDone;
    }
    timeNextCheck(timeStamp) {
      if (this._checkQueueTimerId) {
        window.clearTimeout(this._checkQueueTimerId);
        this._checkQueueTimerId = null;
      }
      var duration = 0;
      if (timeStamp) {
        duration = this.getRelativeTime() - timeStamp;
        if (duration == 0)
          duration = 100;
      }
      this._checkQueueTimerId = setTimeout(() => {
        this.checkQueue();
      }, duration);
    }
    addEvent(eventType, isMethod, resolve, reject, serviceUIID, characteristicUUID) {
      var event = {
        timeStamp: this.getRelativeTime(),
        eventType: RecordingEventType[eventType]
      };
      if (resolve)
        event.resolve = resolve;
      if (reject)
        event.reject = reject;
      if (serviceUIID || characteristicUUID) {
        var data = {
          serviceUIID,
          characteristicUUID
        };
        event.data = data;
      }
      if (isMethod) {
        this._eventCallBackMethods.push(event);
      } else {
        this._eventCallbacks.push(event);
        this.timeNextCheck();
      }
    }
    replay(events) {
      this._playing = false;
      this._startTime = getTime();
      this._events = events;
      this._eventIndex = 0;
      this.playing = true;
    }
    get playing() {
      return this._playing;
    }
    set playing(value) {
      if (this._playing != value) {
        this._playing = value;
        if (!value) {
          this._eventCallBackMethods = [];
          this._eventCallbacks = [];
          this._performanceMonitor.disconnect();
        }
      }
    }
    /*protected  playEvent(event : IRecordingItem) : Promise<void> {
    
                var timeDiff = event.timeStamp-event.timeStampReturn;
                if (event.error)  setTimeout(reject, timeDiff)
                else setTimeout(resolve, timeDiff);
        }  */
    startScan(foundFn) {
      this.addEvent(RecordingEventType.scanFoundFn, false, foundFn);
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.startScan, true, resolve, reject);
      });
    }
    stopScan() {
      this.addEvent(RecordingEventType.stopScan, true);
    }
    connect(device, disconnectFn) {
      this.addEvent(RecordingEventType.disconnectFn, false, disconnectFn);
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.connect, true, resolve, reject);
      });
    }
    disconnect() {
      this.addEvent(RecordingEventType.disconnect, true);
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.writeCharacteristic, true, resolve, reject, serviceUIID, characteristicUUID);
      });
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.readCharacteristic, true, resolve, reject, serviceUIID, characteristicUUID);
      });
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      this.addEvent(RecordingEventType.notificationReceived, false, receive, null, serviceUIID, characteristicUUID);
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.enableNotification, true, resolve, reject, serviceUIID, characteristicUUID);
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      return new Promise((resolve, reject) => {
        this.addEvent(RecordingEventType.disableNotification, true, resolve, reject, serviceUIID, characteristicUUID);
      });
    }
  };
  __name(_ReplayDriver, "ReplayDriver");
  var ReplayDriver = _ReplayDriver;

  // api/lib/esm/ble/typedefinitions.js
  var PMDEVICE = "ce060000-43e5-11e4-916c-0800200c9a66";
  var HEART_RATE_DEVICE_SERVICE = "0000180d-0000-1000-8000-00805f9b34fb";
  var HEART_RATE_MEASUREMENT = "00002a37-0000-1000-8000-00805f9b34fb";
  var PMDEVICE_INFO_SERVICE = "ce060010-43e5-11e4-916c-0800200c9a66";
  var PMCONTROL_SERVICE = "ce060020-43e5-11e4-916c-0800200c9a66";
  var PMROWING_SERVICE = "ce060030-43e5-11e4-916c-0800200c9a66";
  var MODELNUMBER_CHARACTERISIC = "ce060011-43e5-11e4-916c-0800200c9a66";
  var SERIALNUMBER_CHARACTERISTIC = "ce060012-43e5-11e4-916c-0800200c9a66";
  var HWREVISION_CHARACTERISIC = "ce060013-43e5-11e4-916c-0800200c9a66";
  var FWREVISION_CHARACTERISIC = "ce060014-43e5-11e4-916c-0800200c9a66";
  var MANUFNAME_CHARACTERISIC = "ce060015-43e5-11e4-916c-0800200c9a66";
  var MACHINETYPE_CHARACTERISIC = "ce060016-43e5-11e4-916c-0800200c9a66";
  var TRANSMIT_TO_PM_CHARACTERISIC = "ce060021-43e5-11e4-916c-0800200c9a66";
  var RECEIVE_FROM_PM_CHARACTERISIC = "ce060022-43e5-11e4-916c-0800200c9a66";
  var ROWING_STATUS_CHARACTERISIC = "ce060031-43e5-11e4-916c-0800200c9a66";
  var EXTRA_STATUS1_CHARACTERISIC = "ce060032-43e5-11e4-916c-0800200c9a66";
  var EXTRA_STATUS2_CHARACTERISIC = "ce060033-43e5-11e4-916c-0800200c9a66";
  var ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC = "ce060034-43e5-11e4-916c-0800200c9a66";
  var STROKE_DATA_CHARACTERISIC = "ce060035-43e5-11e4-916c-0800200c9a66";
  var EXTRA_STROKE_DATA_CHARACTERISIC = "ce060036-43e5-11e4-916c-0800200c9a66";
  var SPLIT_INTERVAL_DATA_CHARACTERISIC = "ce060037-43e5-11e4-916c-0800200c9a66";
  var EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC = "ce060038-43e5-11e4-916c-0800200c9a66";
  var ROWING_SUMMARY_CHARACTERISIC = "ce060039-43e5-11e4-916c-0800200c9a66";
  var EXTRA_ROWING_SUMMARY_CHARACTERISIC = "ce06003a-43e5-11e4-916c-0800200c9a66";
  var HEART_RATE_BELT_INFO_CHARACTERISIC = "ce06003b-43e5-11e4-916c-0800200c9a66";
  var FORCE_CURVE_DATA_CHARACTERISIC = "ce06003d-43e5-11e4-916c-0800200c9a66";
  var MULTIPLEXED_INFO_CHARACTERISIC = "ce060080-43e5-11e4-916c-0800200c9a66";
  var NOTIFICATION_DESCRIPTOR = "00002902-0000-1000-8000-00805f9b34fb";
  var PACKET_SIZE = 20;

  // api/lib/esm/ble/DriverBleCentral.js
  var DriverBleCentral_exports = {};
  __export(DriverBleCentral_exports, {
    DriverBleCentral: () => DriverBleCentral,
    NOTIFICATION_REGISTER_TIMEOUT: () => NOTIFICATION_REGISTER_TIMEOUT,
    available: () => available
  });
  function available() {
    return typeof ble !== "undefined" && typeof ble.connectedPeripheralsWithServices == "function";
  }
  __name(available, "available");
  var NOTIFICATION_REGISTER_TIMEOUT = 2e3;
  var _DriverBleCentral = class _DriverBleCentral {
    connect(device, disconnectFn) {
      return new Promise((resolve, reject) => {
        ble.connect(device.address, (periferalData) => {
          this._device = periferalData;
          resolve();
        }, disconnectFn);
      });
    }
    constructor(_scanServices) {
      this._scanServices = _scanServices;
    }
    disconnect() {
      ble.disconnect(this._device.id);
    }
    startScan(foundFn, retry = true) {
      return new Promise((resolve, reject) => {
        ble.isEnabled(() => {
          ble.startScan(this._scanServices, (foundData) => {
            if (foundFn)
              foundFn({
                address: foundData.id,
                name: foundData.name,
                rssi: foundData.rssi,
                _internalDevice: foundData
              });
          }, reject);
          resolve();
        }, (err) => {
          if (retry) {
            setTimeout(() => {
              this.startScan(foundFn, false).then(resolve).catch(reject);
            }, 1e3);
          } else
            reject("Can not start scan, Bluetooth is not enabled. Please activate blue tooth.  (" + err + ")");
        });
      });
    }
    stopScan() {
      return ble.withPromises.stopScan();
    }
    writeCharacteristic(serviceUIID, characteristicUUID, data) {
      return ble.withPromises.write(this._device.id, serviceUIID, characteristicUUID, data.buffer);
    }
    readCharacteristic(serviceUIID, characteristicUUID) {
      return ble.withPromises.read(this._device.id, serviceUIID, characteristicUUID);
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      if (ble.startNotification.length < 6) {
        return new Promise((resolve, reject) => {
          console.trace("enableNotification " + characteristicUUID);
          ble.startNotification(this._device.id, serviceUIID, characteristicUUID, receive, reject);
          resolve();
        });
      }
      return new Promise((resolve, reject) => {
        console.trace("enableNotification " + characteristicUUID);
        var done = false;
        var finish = /* @__PURE__ */ __name((error) => {
          if (done)
            return;
          done = true;
          clearTimeout(timer);
          if (typeof error !== "undefined")
            reject(error);
          else
            resolve();
        }, "finish");
        var timer = setTimeout(() => finish(), NOTIFICATION_REGISTER_TIMEOUT);
        ble.startNotification(this._device.id, serviceUIID, characteristicUUID, (data) => {
          finish();
          if (data !== "registered")
            receive(data);
        }, (error) => finish(typeof error === "undefined" ? "enableNotification failed for " + characteristicUUID : error), { emitOnRegistered: true });
      });
    }
    disableNotification(serviceUIID, characteristicUUID) {
      return ble.withPromises.stopNotification(this._device.id, serviceUIID, characteristicUUID);
    }
  };
  __name(_DriverBleCentral, "DriverBleCentral");
  var DriverBleCentral = _DriverBleCentral;

  // api/lib/esm/performancemonitorBle.js
  var _PerformanceMonitorBle = class _PerformanceMonitorBle extends PerformanceMonitorBase {
    constructor() {
      super(...arguments);
      this._devices = [];
      this._multiplex = false;
      this._sampleRate = 1;
      this._autoReConnect = false;
      this._generalStatusEventAttachedByPowerCurve = false;
      this._powerCurveSource = 1;
      this._forceCurveCharacteristicFailed = false;
      this._forceCurveMultiplexLogged = false;
      this._forceCurve = [];
      this._forceCurveNotificationCount = 0;
      this._forceCurveNotificationsReceived = 0;
      this._forceCurveLastSequence = 0;
      this._forceCurveLastTime = 0;
      this._recording = false;
      this._registeredGuids = {};
    }
    get recordingDriver() {
      if (!this._recordingDriver) {
        this._recordingDriver = new RecordingDriver(this, this._driver);
      }
      return this._recordingDriver;
    }
    set driver(value) {
      this._driver = value;
    }
    get recording() {
      return this._recording;
    }
    set recording(value) {
      this._recording = value;
      if (value)
        this.recordingDriver.startRecording();
    }
    get replayDriver() {
      if (!this._replayDriver)
        this._replayDriver = new ReplayDriver(this, this._driver);
      return this._replayDriver;
    }
    get replaying() {
      return this.replayDriver.playing;
    }
    replay(events) {
      this.replayDriver.replay(events);
    }
    set replaying(value) {
      this.replayDriver.playing = value;
    }
    get recordingEvents() {
      return this.recordingDriver.events;
    }
    set recordingEvents(value) {
      this.recordingDriver.events = value;
    }
    get driver() {
      if (this.recording) {
        return this.recordingDriver;
      } else if (this.replaying)
        return this.replayDriver;
      else
        return this._driver;
    }
    /**
     * when the connection is lost re-connect
     * @returns {boolean}
     */
    get autoReConnect() {
      return this._autoReConnect;
    }
    /**
     *
     * when the connection is lost re-connect
     * @param value
     */
    set autoReConnect(value) {
      this._autoReConnect = value;
    }
    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     *
     * @returns {boolean}
     */
    get multiplex() {
      return this._multiplex;
    }
    /**
     * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
     * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
     * the documentation in the properties You must set the multi plex property before connecting
     * @param value
     */
    set multiplex(value) {
      if (value != this._multiplex) {
        if (this.connectionState >= MonitorConnectionState.servicesFound)
          throw "property multiplex can not be changed after the connection is made.";
        this._multiplex = value;
      }
    }
    /**
     * Where the force curve of the powerCurveEvent comes from:
     * - PowerCurveSource.ble (default): the PM5 sends the curve after every drive over its force curve data characteristic (0x003D).
     *   When the monitor does not have this characteristic (older firmware) or in multiplex mode, csafe is used.
     * - PowerCurveSource.csafe: after every drive the curve is asked with the csafe command getPowerCurve (the default before 1.8.2).
     * It can be changed at any time, also while connected.
     */
    get powerCurveSource() {
      return this._powerCurveSource;
    }
    set powerCurveSource(value) {
      if (value !== this._powerCurveSource) {
        this._powerCurveSource = value;
        this.enableDisableNotification().catch(this.getErrorHandlerFunc(""));
      }
    }
    /**
     * The source the force curve really comes from: csafe when powerCurveSource is ble but the force curve
     * characteristic can not be used (multiplex mode, or the monitor does not have it).
     */
    get powerCurveSourceInUse() {
      return this._powerCurveSource === 1 && !this._forceCurveCharacteristicFailed && !this.multiplex ? 1 : 0;
    }
    /**
     * an array of of performance monitor devices which where found during the scan.
     * the array is sorted by connection quality (best on top)
     *
     * @returns {DeviceInfo[]}
     */
    get devices() {
      return this._devices;
    }
    /**
     * The values of the last rowingGeneralStatus event
     *
     * @returns {RowingGeneralStatus}
     */
    get rowingGeneralStatus() {
      return this._rowingGeneralStatus;
    }
    /**
     * The values of the last rowingAdditionalStatus1 event
     * @returns {RowingAdditionalStatus1}
     */
    get rowingAdditionalStatus1() {
      return this._rowingAdditionalStatus1;
    }
    /**
     * The values of the last RowingAdditionalStatus2 event
     * @returns {RowingAdditionalStatus2}
     */
    get rowingAdditionalStatus2() {
      return this._rowingAdditionalStatus2;
    }
    /**
     *  The values of the last rowingStrokeData event
     * @returns {RowingStrokeData}
     */
    get rowingStrokeData() {
      return this._rowingStrokeData;
    }
    /**
     * The values of the last rowingAdditionalStrokeData event
     * @returns {RowingAdditionalStrokeData}
     */
    get rowingAdditionalStrokeData() {
      return this._rowingAdditionalStrokeData;
    }
    /**
     * The values of the last rowingSplitIntervalData event
     * @returns {RowingSplitIntervalData}
     */
    get rowingSplitIntervalData() {
      return this._rowingSplitIntervalData;
    }
    /**
     * The values of the last rowingAdditionalSplitIntervalData event
     * @returns {RowingAdditionalSplitIntervalData}
     */
    get rowingAdditionalSplitIntervalData() {
      return this._rowingAdditionalSplitIntervalData;
    }
    /**
     * The values of the last workoutSummaryData event
     * @returns {WorkoutSummaryData}
     */
    get workoutSummaryData() {
      return this._workoutSummaryData;
    }
    /**
     * The values of the last additionalWorkoutSummaryData event
     * @returns {AdditionalWorkoutSummaryData}
     */
    get additionalWorkoutSummaryData() {
      return this._additionalWorkoutSummaryData;
    }
    /**
     * The values of the last AdditionalWorkoutSummaryData2 event
     * @returns {AdditionalWorkoutSummaryData2}
     */
    get additionalWorkoutSummaryData2() {
      return this._additionalWorkoutSummaryData2;
    }
    /**
     * The values of the last heartRateBeltInformation event
     * @returns {HeartRateBeltInformation}
     */
    get heartRateBeltInformation() {
      return this._heartRateBeltInformation;
    }
    /**
     * read rowingGeneralStatus data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingGeneralStatusEvent>}
     */
    get rowingGeneralStatusEvent() {
      return this._rowingGeneralStatusEvent;
    }
    /**
     * read rowingGeneralStatus1 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus1Event>}
     */
    get rowingAdditionalStatus1Event() {
      return this._rowingAdditionalStatus1Event;
    }
    /**
     * read rowingAdditionalStatus2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStatus2Event>}
     */
    get rowingAdditionalStatus2Event() {
      return this._rowingAdditionalStatus2Event;
    }
    /**
     * read rowingStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingStrokeDataEvent>}
     */
    get rowingStrokeDataEvent() {
      return this._rowingStrokeDataEvent;
    }
    /**
     * read rowingAdditionalStrokeData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalStrokeDataEvent>}
     */
    get rowingAdditionalStrokeDataEvent() {
      return this._rowingAdditionalStrokeDataEvent;
    }
    /**
     * read rowingSplitIntervalDat data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingSplitIntervalDataEvent>}
     */
    get rowingSplitIntervalDataEvent() {
      return this._rowingSplitIntervalDataEvent;
    }
    /**
     * read rowingAdditionalSplitIntervalData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<RowingAdditionalSplitIntervalDataEvent>}
     */
    get rowingAdditionalSplitIntervalDataEvent() {
      return this._rowingAdditionalSplitIntervalDataEvent;
    }
    /**
     * read workoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<WorkoutSummaryDataEvent>}
     */
    get workoutSummaryDataEvent() {
      return this._workoutSummaryDataEvent;
    }
    /**
     * read additionalWorkoutSummaryData data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryDataEvent>}
     */
    get additionalWorkoutSummaryDataEvent() {
      return this._additionalWorkoutSummaryDataEvent;
    }
    /**
     * read additionalWorkoutSummaryData2 data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<AdditionalWorkoutSummaryData2Event>}
     */
    get additionalWorkoutSummaryData2Event() {
      return this._additionalWorkoutSummaryData2Event;
    }
    /**
     * read heartRateBeltInformation data
     * connect to the using .sub(this,myFunction)
     * @returns {pubSub.Event<HeartRateBeltInformationEvent>}
     */
    get heartRateBeltInformationEvent() {
      return this._heartRateBeltInformationEvent;
    }
    /**
     * Get device information of the connected device.
     * @returns {DeviceInfo}
     */
    get deviceInfo() {
      return this._deviceInfo;
    }
    /**
     * read the performance montitor sample rate. By default this is 500 ms
     * @returns {number}
     */
    get sampleRate() {
      return this._sampleRate;
    }
    /**
     * Change the performance monitor sample rate.
     * @param value
     */
    set sampleRate(value) {
      if (value != this._sampleRate) {
        var dataView = new DataView(new ArrayBuffer(1));
        dataView.setUint8(0, value);
        this.driver.writeCharacteristic(PMROWING_SERVICE, ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC, dataView).then(() => {
          this._sampleRate = value;
        }, this.getErrorHandlerFunc("Can not set sample rate"));
      }
    }
    /**
     * disconnect the current connected device
     */
    disconnect() {
      if (this.connectionState >= MonitorConnectionState.deviceReady) {
        this.driver.disconnect();
        this.changeConnectionState(MonitorConnectionState.deviceReady);
      }
    }
    clearAllBuffers() {
      super.clearAllBuffers();
      this.clearRegisterdGuids();
      this._forceCurveCharacteristicFailed = false;
      this._forceCurveNotificationCount = 0;
    }
    /**
     *
     */
    enableMultiplexNotification() {
      return this.enableNotification(PMROWING_SERVICE, MULTIPLEXED_INFO_CHARACTERISIC, (data) => {
        this.handleDataCallbackMulti(data);
      }).catch(this.getErrorHandlerFunc("Can not enable multiplex"));
    }
    /**
     *
     */
    disableMultiPlexNotification() {
      return this.disableNotification(PMROWING_SERVICE, MULTIPLEXED_INFO_CHARACTERISIC).catch(this.getErrorHandlerFunc("can not disable multiplex"));
    }
    clearRegisterdGuids() {
      this._registeredGuids = {};
    }
    enableNotification(serviceUIID, characteristicUUID, receive) {
      if (this._registeredGuids[characteristicUUID] === 1)
        return Promise.resolve();
      this._registeredGuids[characteristicUUID] = 1;
      return this.driver.enableNotification(serviceUIID, characteristicUUID, receive);
    }
    disableNotification(serviceUIID, characteristicUUID) {
      if (this._registeredGuids[characteristicUUID] === 1) {
        this._registeredGuids[characteristicUUID] = 0;
        return this.driver.disableNotification(serviceUIID, characteristicUUID);
      }
      return Promise.resolve();
    }
    /**
     *
     */
    enableDisableNotification() {
      super.enableDisableNotification();
      var promises = [];
      var enableMultiPlex = false;
      if (this.connectionState >= MonitorConnectionState.servicesFound) {
        if (this.rowingGeneralStatusEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, ROWING_STATUS_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingGeneralStatus);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, ROWING_STATUS_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingAdditionalStatus1Event.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, EXTRA_STATUS1_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingAdditionalStatus1);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, EXTRA_STATUS1_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingAdditionalStatus2Event.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, EXTRA_STATUS2_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingAdditionalStatus2);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, EXTRA_STATUS2_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingStrokeDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, STROKE_DATA_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingStrokeData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, STROKE_DATA_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingAdditionalStrokeDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, EXTRA_STROKE_DATA_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingAdditionalStrokeData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, EXTRA_STROKE_DATA_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingSplitIntervalDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, SPLIT_INTERVAL_DATA_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingSplitIntervalData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, SPLIT_INTERVAL_DATA_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.rowingAdditionalSplitIntervalDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleRowingAdditionalSplitIntervalData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, EXTRA_SPLIT_INTERVAL_DATA_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.workoutSummaryDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, ROWING_SUMMARY_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleWorkoutSummaryData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, ROWING_SUMMARY_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.additionalWorkoutSummaryDataEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, EXTRA_ROWING_SUMMARY_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleAdditionalWorkoutSummaryData);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, EXTRA_ROWING_SUMMARY_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        if (this.additionalWorkoutSummaryData2Event.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          }
        }
        if (this.heartRateBeltInformationEvent.count > 0) {
          if (this.multiplex) {
            enableMultiPlex = true;
          } else {
            promises.push(this.enableNotification(PMROWING_SERVICE, HEART_RATE_BELT_INFO_CHARACTERISIC, (data) => {
              this.handleDataCallback(data, this.handleHeartRateBeltInformation);
            }).catch(this.getErrorHandlerFunc("")));
          }
        } else {
          if (!this.multiplex)
            promises.push(this.disableNotification(PMROWING_SERVICE, HEART_RATE_BELT_INFO_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        }
        var useForceCurveCharacteristic = this.powerCurveEvent.count > 0 && this.useForceCurveCharacteristic();
        if (this.powerCurveEvent.count > 0 && !useForceCurveCharacteristic) {
          if (!this._generalStatusEventAttachedByPowerCurve) {
            this._generalStatusEventAttachedByPowerCurve = true;
            this.rowingGeneralStatusEvent.sub(this, this.onPowerCurveRowingGeneralStatus);
          }
        } else {
          if (this._generalStatusEventAttachedByPowerCurve) {
            this._generalStatusEventAttachedByPowerCurve = false;
            this.rowingGeneralStatusEvent.unsub(this.onPowerCurveRowingGeneralStatus);
          }
        }
        if (useForceCurveCharacteristic)
          promises.push(this.enableForceCurveNotification());
        else
          promises.push(this.disableNotification(PMROWING_SERVICE, FORCE_CURVE_DATA_CHARACTERISIC).catch(this.getErrorHandlerFunc("")));
        if (this.multiplex && enableMultiPlex) {
          enableMultiPlex = true;
          promises.push(this.enableMultiplexNotification());
        } else
          promises.push(this.disableMultiPlexNotification());
      }
      return Promise.all(promises).then(() => {
        return Promise.resolve();
      });
    }
    onPowerCurveRowingGeneralStatus(data) {
      if (this.logLevel >= LogLevel.trace)
        this.traceInfo("RowingGeneralStatus:" + JSON.stringify(data));
      if (this.rowingGeneralStatus && this.rowingGeneralStatus.strokeState != data.strokeState) {
        if (data.strokeState == 4) {
          this.newCsafeBuffer().getPowerCurve({
            onDataReceived: /* @__PURE__ */ __name((curve) => {
              this.powerCurveEvent.pub(curve);
              this._powerCurve = curve;
            }, "onDataReceived")
          }).send();
        }
      }
    }
    /**
     * true when the force curve is received with the force curve data characteristic instead of csafe
     */
    useForceCurveCharacteristic() {
      if (this._powerCurveSource !== 1 || this._forceCurveCharacteristicFailed)
        return false;
      if (this.multiplex) {
        if (!this._forceCurveMultiplexLogged) {
          this._forceCurveMultiplexLogged = true;
          this.showInfo("The force curve characteristic can not be used in multiplex mode, the force curve is read with csafe.");
        }
        return false;
      }
      return true;
    }
    enableForceCurveNotification() {
      return this.enableNotification(PMROWING_SERVICE, FORCE_CURVE_DATA_CHARACTERISIC, (data) => {
        this.handleDataCallback(data, this.handleForceCurveData);
      }).catch((e) => {
        this._registeredGuids[FORCE_CURVE_DATA_CHARACTERISIC] = 0;
        this._forceCurveCharacteristicFailed = true;
        this.showInfo("The force curve characteristic is not available (" + e + "), the force curve is read with csafe.");
        return this.enableDisableNotification();
      });
    }
    /**
     * Receives the force curve data characteristic (0x003D). The PM sends one curve after the drive, split over
     * several notifications of at most 20 bytes:
     * byte 0: high nibble the number of notifications of the curve, low nibble the number of 16 bit words in this one
     * byte 1: sequence number
     * then the words, little endian
     */
    handleForceCurveData(data) {
      if (this.logLevel >= LogLevel.trace)
        this.traceInfo("force curve data: " + typedArrayToHexString(new Uint8Array(data.buffer, data.byteOffset, data.byteLength)));
      if (data.byteLength < 2)
        return;
      var header = data.getUint8(0);
      var notificationCount = header >> 4;
      var wordCount = Math.min(header & 15, Math.floor((data.byteLength - 2) / 2));
      var sequence = data.getUint8(1);
      var now = getTime();
      if (this._forceCurveNotificationCount > 0) {
        var sameCurve = notificationCount === this._forceCurveNotificationCount && (sequence === this._forceCurveLastSequence || sequence === (this._forceCurveLastSequence + 1 & 255)) && now - this._forceCurveLastTime < 500;
        if (!sameCurve) {
          this.traceInfo("force curve: notification missing, the curve is skipped");
          this._forceCurveNotificationCount = 0;
        }
      }
      if (this._forceCurveNotificationCount === 0) {
        this._forceCurve = [];
        this._forceCurveNotificationCount = Math.max(notificationCount, 1);
        this._forceCurveNotificationsReceived = 0;
      }
      this._forceCurveLastSequence = sequence;
      this._forceCurveLastTime = now;
      this._forceCurveNotificationsReceived++;
      for (var i = 0; i < wordCount; i++)
        this._forceCurve.push(data.getUint16(2 + i * 2, true));
      if (this._forceCurveNotificationsReceived >= this._forceCurveNotificationCount) {
        var curve = this._forceCurve;
        this._forceCurve = [];
        this._forceCurveNotificationCount = 0;
        if (curve.length > 0) {
          this._powerCurve = curve;
          this.powerCurveEvent.pub(curve);
        }
      }
    }
    currentDriverIsWebBlueTooth() {
      return this._driver instanceof DriverWebBlueTooth;
    }
    initDriver() {
      if (available())
        this._driver = new DriverBleCentral([PMDEVICE]);
      else if (typeof bleat !== "undefined" && bleat)
        this._driver = new DriverBleat();
      else if (typeof simpleBLE !== "undefined" && simpleBLE)
        this._driver = new DriverSimpleBLE();
      else if (hasWebBlueTooth())
        this._driver = new DriverWebBlueTooth(this, [PMDEVICE], [PMDEVICE_INFO_SERVICE, PMCONTROL_SERVICE, PMROWING_SERVICE]);
      else
        this.handleError("No suitable blue tooth driver found to connect to the ergometer. You need to load bleat on native platforms and a browser with web blue tooth capability.");
    }
    checkInitDriver() {
      if (!this._driver)
        this.initDriver();
      if (!this._driver)
        throw "No suitable blue tooth driver found to connect to the ergometer.";
    }
    /**
     *
     */
    initialize() {
      super.initialize();
      this._splitCommandsWhenToBigErrorMessage = true;
      this._receivePartialBuffers = true;
      this.initDriver();
      var enableDisableFunc = /* @__PURE__ */ __name(() => {
        this.enableDisableNotification().catch(this.handleError);
      }, "enableDisableFunc");
      this._rowingGeneralStatusEvent = new Event();
      this.rowingGeneralStatusEvent.registerChangedEvent(enableDisableFunc);
      this._rowingAdditionalStatus1Event = new Event();
      this.rowingAdditionalStatus1Event.registerChangedEvent(enableDisableFunc);
      this._rowingAdditionalStatus2Event = new Event();
      this.rowingAdditionalStatus2Event.registerChangedEvent(enableDisableFunc);
      this._rowingStrokeDataEvent = new Event();
      this.rowingStrokeDataEvent.registerChangedEvent(enableDisableFunc);
      this._rowingAdditionalStrokeDataEvent = new Event();
      this.rowingAdditionalStrokeDataEvent.registerChangedEvent(enableDisableFunc);
      this._rowingSplitIntervalDataEvent = new Event();
      this.rowingSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);
      this._rowingAdditionalSplitIntervalDataEvent = new Event();
      this.rowingAdditionalSplitIntervalDataEvent.registerChangedEvent(enableDisableFunc);
      this._workoutSummaryDataEvent = new Event();
      this.workoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);
      this._additionalWorkoutSummaryDataEvent = new Event();
      this.additionalWorkoutSummaryDataEvent.registerChangedEvent(enableDisableFunc);
      this._additionalWorkoutSummaryData2Event = new Event();
      this.additionalWorkoutSummaryData2Event.registerChangedEvent(enableDisableFunc);
      this._heartRateBeltInformationEvent = new Event();
      this.heartRateBeltInformationEvent.registerChangedEvent(enableDisableFunc);
    }
    /**
     * When low level initialization complete, this function is called.
     */
    /*
        protected onDeviceReady() {
            // Report status.
           this.changeConnectionState( MonitorConnectionState.deviceReady);
            if (this._active)
              this.startConnection();
    
        }
        */
    /**
     *
     * @param device
     */
    removeDevice(device) {
      var index = this._devices.indexOf(device);
      if (index >= 0)
        this._devices.splice(index, 1);
    }
    /**
     *
     * @param device
     */
    addDevice(device) {
      var existing = this.findDevice(device.name);
      if (existing)
        this.removeDevice(existing);
      this._devices.push(device);
      this._devices.sort((device1, device2) => {
        return device2.quality - device1.quality;
      });
    }
    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    findDevice(name) {
      var result = null;
      this._devices.forEach((device) => {
        if (device.name == name)
          result = device;
      });
      return result;
    }
    /**
     *
     */
    stopScan() {
      if (this.connectionState == MonitorConnectionState.scanning) {
        this.driver.stopScan();
      }
    }
    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    startScan(deviceFound, errorFn) {
      try {
        this.checkInitDriver();
        this._devices = [];
        this.stopScan();
        this.changeConnectionState(MonitorConnectionState.scanning);
        return this.driver.startScan((device) => {
          if (!device.name) {
            return;
          }
          this.debugInfo(device.name + " : " + device.address.toString().split(":").join(""));
          if (device.name.match(/PM\d \d*/g)) {
            this.showInfo("Status: DeviceInfo found: " + device.name);
            var deviceInfo = {
              connected: false,
              _internalDevice: device,
              name: device.name,
              address: device.address,
              quality: 2 * (device.rssi + 100)
            };
            this.addDevice(deviceInfo);
            if (deviceFound && deviceFound(deviceInfo)) {
              this.connectToDevice(deviceInfo.name);
            }
          }
        }).then(() => {
          this.showInfo("Status: Scanning...");
        }).catch(this.getErrorHandlerFunc("Scan error", (e) => {
          if (errorFn)
            errorFn(e);
          if (this.connectionState < MonitorConnectionState.connected)
            this.changeConnectionState(MonitorConnectionState.deviceReady);
        }));
      } catch (e) {
        if (this.connectionState < MonitorConnectionState.connected)
          this.changeConnectionState(MonitorConnectionState.inactive);
        this.getErrorHandlerFunc("Scan error", errorFn)(e);
        return Promise.reject(e);
      }
    }
    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    connectToDevice(deviceName) {
      this.showInfo("Status: Connecting...");
      this.stopScan();
      this.changeConnectionState(MonitorConnectionState.connecting);
      var deviceInfo = this.findDevice(deviceName);
      if (!deviceInfo)
        throw `Device ${deviceName} not found`;
      this._deviceInfo = deviceInfo;
      return this.driver.connect(deviceInfo._internalDevice, () => {
        this.changeConnectionState(MonitorConnectionState.deviceReady);
        this.showInfo("Disconnected");
        if (this.autoReConnect && !this.currentDriverIsWebBlueTooth()) {
          setTimeout(() => {
            this.startScan((device) => {
              return device.name == deviceName;
            });
          }, 2e3);
        }
      }).then(() => {
        this.changeConnectionState(MonitorConnectionState.connected);
        this.showInfo("Status: Connected");
        return this.readPheripheralInfo();
      }).then(() => {
        this.deviceConnected();
      }).catch((errorCode) => {
        this.changeConnectionState(MonitorConnectionState.deviceReady);
        this.handleError(errorCode);
      });
    }
    /**
     * the promise is never fail
     * @param serviceUUID
     * @param UUID
     * @param readValue
     */
    readStringCharacteristic(serviceUUID, UUID) {
      return new Promise((resolve, reject) => {
        this.driver.readCharacteristic(serviceUUID, UUID).then((data) => {
          resolve(bufferToString(data));
        }, reject);
      });
    }
    /**
     * the promise will never fail
     * @param done
     */
    readSampleRate() {
      return this.driver.readCharacteristic(PMROWING_SERVICE, ROWING_STATUS_SAMPLE_RATE_CHARACTERISIC).then((data) => {
        var view = new DataView(data);
        this._sampleRate = view.getUint8(0);
      });
    }
    /**
     *
     * @param done
     */
    readPheripheralInfo() {
      return new Promise((resolve, reject) => {
        Promise.all([
          this.readStringCharacteristic(PMDEVICE_INFO_SERVICE, SERIALNUMBER_CHARACTERISTIC).then((value) => {
            this._deviceInfo.serial = value;
          }),
          this.readStringCharacteristic(PMDEVICE_INFO_SERVICE, HWREVISION_CHARACTERISIC).then((value) => {
            this._deviceInfo.hardwareRevision = value;
          }),
          this.readStringCharacteristic(PMDEVICE_INFO_SERVICE, FWREVISION_CHARACTERISIC).then((value) => {
            this._deviceInfo.firmwareRevision = value;
          }),
          this.readStringCharacteristic(PMDEVICE_INFO_SERVICE, MANUFNAME_CHARACTERISIC).then((value) => {
            this._deviceInfo.manufacturer = value;
            this._deviceInfo.connected = true;
          }),
          this.readSampleRate()
        ]).then(() => {
          resolve();
        }, (e) => {
          this.handleError(e);
          resolve(e);
        });
      });
    }
    /**
     *
     * @param data
     */
    handleRowingGeneralStatus(data) {
      var parsed = {
        elapsedTime: getUint24(
          data,
          0
          /* ble.PM_Rowing_Status_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        //in mili seconds
        distance: getUint24(
          data,
          3
          /* ble.PM_Rowing_Status_BLE_Payload.DISTANCE_LO */
        ) / 10,
        workoutType: data.getUint8(
          6
          /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_TYPE */
        ),
        intervalType: data.getUint8(
          7
          /* ble.PM_Rowing_Status_BLE_Payload.INTERVAL_TYPE */
        ),
        workoutState: data.getUint8(
          8
          /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_STATE */
        ),
        rowingState: data.getUint8(
          9
          /* ble.PM_Rowing_Status_BLE_Payload.ROWING_STATE */
        ),
        strokeState: data.getUint8(
          10
          /* ble.PM_Rowing_Status_BLE_Payload.STROKE_STATE */
        ),
        totalWorkDistance: getUint24(
          data,
          11
          /* ble.PM_Rowing_Status_BLE_Payload.TOTAL_WORK_DISTANCE_LO */
        ),
        workoutDuration: getUint24(
          data,
          14
          /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_LO */
        ),
        workoutDurationType: data.getUint8(
          17
          /* ble.PM_Rowing_Status_BLE_Payload.WORKOUT_DURATION_TYPE */
        ),
        dragFactor: data.getUint8(
          18
          /* ble.PM_Rowing_Status_BLE_Payload.DRAG_FACTOR */
        )
      };
      if (parsed.workoutDurationType == 0)
        parsed.workoutDuration = parsed.workoutDuration * 10;
      if (JSON.stringify(this.rowingGeneralStatus) !== JSON.stringify(parsed)) {
        this.rowingGeneralStatusEvent.pub(parsed);
        this._rowingGeneralStatus = parsed;
      }
    }
    calcPace(lowByte, highByte) {
      return (lowByte + highByte * 256) * 10;
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStatus1(data) {
      var parsed = {
        elapsedTime: getUint24(
          data,
          0
          /* ble.PM_Extra_Status1_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        //in mili seconds
        speed: data.getUint16(3, true) / 1e3,
        // m/s
        strokeRate: data.getUint8(
          5
          /* ble.PM_Extra_Status1_BLE_Payload.STROKE_RATE */
        ),
        heartRate: valueToNullValue(data.getUint8(
          6
          /* ble.PM_Extra_Status1_BLE_Payload.HEARTRATE */
        ), 255),
        currentPace: this.calcPace(data.getUint8(
          7
          /* ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_LO */
        ), data.getUint8(
          8
          /* ble.PM_Extra_Status1_BLE_Payload.CURRENT_PACE_HI */
        )),
        averagePace: this.calcPace(data.getUint8(
          9
          /* ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_LO */
        ), data.getUint8(
          10
          /* ble.PM_Extra_Status1_BLE_Payload.AVG_PACE_HI */
        )),
        restDistance: data.getUint16(11, true),
        restTime: getUint24(
          data,
          13
          /* ble.PM_Extra_Status1_BLE_Payload.REST_TIME_LO */
        ) * 10,
        //mili seconds
        averagePower: null,
        ergMachineType: null
      };
      if (data.byteLength > 17)
        parsed.averagePower = data.getUint16(16, true);
      if (data.byteLength > 18)
        parsed.ergMachineType = data.getUint8(
          18
          /* ble.PM_Mux_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE */
        );
      else if (data.byteLength == 17)
        parsed.ergMachineType = data.getUint8(
          16
          /* ble.PM_Extra_Status1_BLE_Payload.ERG_MACHINE_TYPE */
        );
      if (JSON.stringify(this.rowingAdditionalStatus1) !== JSON.stringify(parsed)) {
        this.rowingAdditionalStatus1Event.pub(parsed);
        this._rowingAdditionalStatus1 = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStatus2(data) {
      var parsed;
      if (data.byteLength == 20) {
        parsed = {
          elapsedTime: getUint24(
            data,
            0
            /* ble.PM_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO */
          ) * 10,
          //in mili seconds
          intervalCount: data.getUint8(
            3
            /* ble.PM_Extra_Status2_BLE_Payload.INTERVAL_COUNT */
          ),
          averagePower: data.getUint16(4, true),
          totalCalories: data.getUint16(6, true),
          splitAveragePace: this.calcPace(data.getUint8(
            8
            /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO */
          ), data.getUint8(
            9
            /* ble.PM_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI */
          )),
          // ms,
          splitAveragePower: data.getUint16(10, true),
          //watt
          splitAverageCalories: data.getUint16(12, true),
          // cal/hour
          lastSplitTime: getUint24(
            data,
            14
            /* ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO */
          ) * 100,
          //24 bit, 0.1 sec lsb -> ms
          lastSplitDistance: getUint24(
            data,
            17
            /* ble.PM_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO */
          )
        };
      } else {
        parsed = {
          elapsedTime: getUint24(
            data,
            0
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.ELAPSED_TIME_LO */
          ) * 10,
          //in mili seconds
          intervalCount: data.getUint8(
            3
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.INTERVAL_COUNT */
          ),
          averagePower: null,
          totalCalories: data.getUint16(4, true),
          splitAveragePace: this.calcPace(data.getUint8(
            6
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_LO */
          ), data.getUint8(
            7
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.SPLIT_INTERVAL_AVG_PACE_HI */
          )),
          //ms,
          splitAveragePower: data.getUint16(8, true),
          //watt
          splitAverageCalories: data.getUint16(10, true),
          // cal/hour
          lastSplitTime: getUint24(
            data,
            12
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_TIME_LO */
          ) * 100,
          //24 bit, 0.1 sec lsb -> ms
          lastSplitDistance: getUint24(
            data,
            15
            /* ble.PM_Mux_Extra_Status2_BLE_Payload.LAST_SPLIT_DISTANCE_LO */
          )
        };
      }
      if (JSON.stringify(this.rowingAdditionalStatus2) !== JSON.stringify(parsed)) {
        this.rowingAdditionalStatus2Event.pub(parsed);
        this._rowingAdditionalStatus2 = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleRowingStrokeData(data) {
      var parsed;
      if (data.byteLength == 20) {
        parsed = {
          elapsedTime: getUint24(
            data,
            0
            /* ble.PM_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */
          ) * 10,
          //in mili seconds
          distance: getUint24(
            data,
            3
            /* ble.PM_Stroke_Data_BLE_Payload.DISTANCE_LO */
          ) / 10,
          //meter
          driveLength: data.getUint8(
            6
            /* ble.PM_Stroke_Data_BLE_Payload.DRIVE_LENGTH */
          ) / 100,
          //meters
          driveTime: data.getUint8(
            7
            /* ble.PM_Stroke_Data_BLE_Payload.DRIVE_TIME */
          ) * 10,
          //ms
          strokeRecoveryTime: (data.getUint8(
            8
            /* ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_LO */
          ) + data.getUint8(
            9
            /* ble.PM_Stroke_Data_BLE_Payload.STROKE_RECOVERY_TIME_HI */
          ) * 256) * 10,
          //ms
          strokeDistance: (data.getUint8(
            10
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO */
          ) + data.getUint8(
            11
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI */
          ) * 256) / 100,
          //meter
          peakDriveForce: data.getUint16(12, true) / 10,
          //lbs
          averageDriveForce: data.getUint16(14, true) / 10,
          //lbs
          workPerStroke: data.getUint16(16, true) / 10,
          //jouls
          strokeCount: data.getUint8(
            18
            /* ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */
          ) + data.getUint8(
            19
            /* ble.PM_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */
          ) * 256
          //PM bug: LSB and MSB are swapped
        };
      } else {
        parsed = {
          elapsedTime: getUint24(
            data,
            0
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */
          ) * 10,
          //in mili seconds
          distance: getUint24(
            data,
            3
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.DISTANCE_LO */
          ) / 10,
          //meter
          driveLength: data.getUint8(
            6
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_LENGTH */
          ) / 100,
          //meters
          driveTime: data.getUint8(
            7
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.DRIVE_TIME */
          ) * 10,
          //ms
          strokeRecoveryTime: data.getUint16(8, true) * 10,
          //ms
          strokeDistance: (data.getUint8(
            10
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_LO */
          ) + data.getUint8(
            11
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_DISTANCE_HI */
          ) * 256) / 100,
          //meter
          peakDriveForce: data.getUint16(12, true) / 10,
          //lbs
          averageDriveForce: data.getUint16(14, true) / 10,
          //lbs
          workPerStroke: null,
          strokeCount: data.getUint8(
            16
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */
          ) + data.getUint8(
            17
            /* ble.PM_Mux_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */
          ) * 256
          //PM bug: LSB and MSB are swapped
        };
      }
      if (JSON.stringify(this.rowingStrokeData) !== JSON.stringify(parsed)) {
        this.rowingStrokeDataEvent.pub(parsed);
        this._rowingStrokeData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalStrokeData(data) {
      var parsed = {
        elapsedTime: getUint24(
          data,
          0
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        //in mili seconds
        strokePower: data.getUint8(
          3
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_LO */
        ) + data.getUint8(
          4
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_POWER_HI */
        ) * 256,
        //watts
        strokeCalories: data.getUint16(5, true),
        //cal/hr
        strokeCount: data.getUint8(
          7
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_LO */
        ) + data.getUint8(
          8
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.STROKE_COUNT_HI */
        ) * 256,
        //PM bug: LSB and MSB are swapped
        projectedWorkTime: getUint24(
          data,
          9
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_TIME_LO */
        ) * 1e3,
        //ms
        projectedWorkDistance: getUint24(
          data,
          12
          /* ble.PM_Extra_Stroke_Data_BLE_Payload.PROJ_WORK_DIST_LO */
        ),
        //meter
        workPerStroke: null
        //filled when multiplexed is true
      };
      if (data.byteLength > 16)
        parsed.workPerStroke = data.getUint16(15, true) / 10;
      if (JSON.stringify(this.rowingAdditionalStrokeData) !== JSON.stringify(parsed)) {
        this.rowingAdditionalStrokeDataEvent.pub(parsed);
        this._rowingAdditionalStrokeData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleRowingSplitIntervalData(data) {
      var parsed = {
        elapsedTime: getUint24(
          data,
          0
          /* ble.PM_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        //in mili seconds
        distance: getUint24(
          data,
          3
          /* ble.PM_Split_Interval_Data_BLE_Payload.DISTANCE_LO */
        ) / 10,
        //meters
        intervalTime: getUint24(
          data,
          6
          /* ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_TIME_LO */
        ) * 100,
        intervalDistance: getUint24(
          data,
          9
          /* ble.PM_Split_Interval_Data_BLE_Payload.SPLIT_DISTANCE_LO */
        ),
        intervalRestTime: data.getUint16(12, true) * 1e3,
        intervalRestDistance: data.getUint16(14, true),
        //meter
        intervalType: data.getUint8(
          16
          /* ble.PM_Split_Interval_Data_BLE_Payload.TYPE */
        ),
        intervalNumber: data.getUint8(
          17
          /* ble.PM_Split_Interval_Data_BLE_Payload.INT_NUMBER */
        )
      };
      if (JSON.stringify(this.rowingSplitIntervalData) !== JSON.stringify(parsed)) {
        this.rowingSplitIntervalDataEvent.pub(parsed);
        this._rowingSplitIntervalData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleRowingAdditionalSplitIntervalData(data) {
      var parsed = {
        elapsedTime: getUint24(
          data,
          0
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        //in mili seconds
        intervalAverageStrokeRate: data.getUint8(
          3
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.STROKE_RATE */
        ),
        intervalWorkHeartrate: data.getUint8(
          4
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.WORK_HR */
        ),
        intervalRestHeartrate: data.getUint8(
          5
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.REST_HR */
        ),
        intervalAveragePace: data.getUint16(6, true) * 100,
        //0.1 sec lsb -> ms
        intervalTotalCalories: data.getUint16(8, true),
        intervalAverageCalories: data.getUint16(10, true),
        intervalSpeed: data.getUint16(12, true) / 1e3,
        //m/s
        intervalPower: data.getUint16(14, true),
        splitAverageDragFactor: data.getUint8(
          16
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.AVG_DRAG_FACTOR */
        ),
        intervalNumber: data.getUint8(
          17
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.INT_NUMBER */
        ),
        ergMachineType: null
      };
      if (data.byteLength > 18)
        parsed.ergMachineType = data.getUint8(
          18
          /* ble.PM_Extra_Split_Interval_Data_BLE_Payload.ERG_MACHINE_TYPE */
        );
      if (JSON.stringify(this.rowingAdditionalSplitIntervalData) !== JSON.stringify(parsed)) {
        this.rowingAdditionalSplitIntervalDataEvent.pub(parsed);
        this._rowingAdditionalSplitIntervalData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleWorkoutSummaryData(data) {
      var parsed = {
        logEntryDate: data.getUint16(0, true),
        logEntryTime: data.getUint16(2, true),
        elapsedTime: getUint24(
          data,
          4
          /* ble.PM_Workout_Summary_Data_BLE_Payload.ELAPSED_TIME_LO */
        ) * 10,
        distance: getUint24(
          data,
          7
          /* ble.PM_Workout_Summary_Data_BLE_Payload.DISTANCE_LO */
        ) / 10,
        averageStrokeRate: data.getUint8(
          10
          /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_SPM */
        ),
        endingHeartrate: data.getUint8(
          11
          /* ble.PM_Workout_Summary_Data_BLE_Payload.END_HR */
        ),
        averageHeartrate: data.getUint8(
          12
          /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_HR */
        ),
        minHeartrate: data.getUint8(
          13
          /* ble.PM_Workout_Summary_Data_BLE_Payload.MIN_HR */
        ),
        maxHeartrate: data.getUint8(
          14
          /* ble.PM_Workout_Summary_Data_BLE_Payload.MAX_HR */
        ),
        dragFactorAverage: data.getUint8(
          15
          /* ble.PM_Workout_Summary_Data_BLE_Payload.AVG_DRAG_FACTOR */
        ),
        recoveryHeartRate: data.getUint8(
          16
          /* ble.PM_Workout_Summary_Data_BLE_Payload.RECOVERY_HR */
        ),
        workoutType: data.getUint8(
          17
          /* ble.PM_Workout_Summary_Data_BLE_Payload.WORKOUT_TYPE */
        ),
        averagePace: null
      };
      if (data.byteLength == 20) {
        parsed.averagePace = data.getUint16(18, true) * 100;
      }
      if (JSON.stringify(this.workoutSummaryData) !== JSON.stringify(parsed)) {
        this.workoutSummaryDataEvent.pub(parsed);
        this._workoutSummaryData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleAdditionalWorkoutSummaryData(data) {
      var parsed;
      if (data.byteLength == 19) {
        parsed = {
          logEntryDate: data.getUint16(0, true),
          logEntryTime: data.getUint16(2, true),
          intervalType: data.getUint8(
            4
            /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_TYPE */
          ),
          intervalSize: data.getUint16(5, true),
          //meters or seconds
          intervalCount: data.getUint8(
            7
            /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT */
          ),
          totalCalories: data.getUint16(8, true),
          watts: data.getUint16(10, true),
          totalRestDistance: getUint24(
            data,
            12
            /* ble.PM_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO */
          ),
          intervalRestTime: data.getUint16(15, true),
          averageCalories: data.getUint16(17, true)
        };
      } else {
        parsed = {
          logEntryDate: data.getUint16(0, true),
          logEntryTime: data.getUint16(2, true),
          intervalType: null,
          intervalSize: data.getUint16(4, true),
          //meters or seconds
          intervalCount: data.getUint8(
            6
            /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.SPLIT_INT_COUNT */
          ),
          totalCalories: data.getUint16(7, true),
          watts: data.getUint16(9, true),
          totalRestDistance: getUint24(
            data,
            11
            /* ble.PM_Mux_Extra_Workout_Summary_Data_BLE_Payload.TOTAL_REST_DISTANCE_LO */
          ),
          intervalRestTime: data.getUint16(14, true),
          averageCalories: data.getUint16(16, true)
        };
      }
      if (JSON.stringify(this.additionalWorkoutSummaryData) !== JSON.stringify(parsed)) {
        this.additionalWorkoutSummaryDataEvent.pub(parsed);
        this._additionalWorkoutSummaryData = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleAdditionalWorkoutSummaryData2(data) {
      var gameIdentifier = data.getUint8(
        6
        /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.GAME_ID */
      );
      var parsed = {
        logEntryDate: data.getUint16(0, true),
        logEntryTime: data.getUint16(2, true),
        averagePace: data.getUint16(4, true) * 100,
        //0.1 sec lsb -> ms
        gameIdentifier,
        gameId: gameIdentifier & 15,
        //lower nibble
        workoutVerified: (gameIdentifier & 240) >> 4,
        //upper nibble
        gameScore: data.getUint16(7, true),
        ergMachineType: data.getUint8(
          9
          /* ble.PM_Mux_Extra_Workout_Summary2_Data_BLE_Payload.MACHINE_TYPE */
        )
      };
      if (JSON.stringify(this.additionalWorkoutSummaryData2) !== JSON.stringify(parsed)) {
        this.additionalWorkoutSummaryData2Event.pub(parsed);
        this._additionalWorkoutSummaryData2 = parsed;
      }
    }
    /**
     *
     * @param data
     */
    handleHeartRateBeltInformation(data) {
      var parsed = {
        manufacturerId: data.getUint8(
          0
          /* ble.PM_Heart_Rate_Belt_Info_BLE_Payload.MANUFACTURER_ID */
        ),
        deviceType: data.getUint8(
          1
          /* ble.PM_Heart_Rate_Belt_Info_BLE_Payload.DEVICE_TYPE */
        ),
        beltId: data.getUint32(2, true)
      };
      if (JSON.stringify(this.heartRateBeltInformation) !== JSON.stringify(parsed)) {
        this.heartRateBeltInformationEvent.pub(parsed);
        this._heartRateBeltInformation = parsed;
      }
    }
    /**
     *
     * @internal
     */
    deviceConnected() {
      this.debugInfo("readServices success");
      this.debugInfo("Status: notifications are activated");
      this.changeConnectionState(MonitorConnectionState.servicesFound);
      this.handleCSafeNotifications().then(() => {
        return this.enableDisableNotification();
      }).then(() => {
        this.changeConnectionState(MonitorConnectionState.readyForCommunication);
      }).catch(this.handleError);
    }
    handleCSafeNotifications() {
      this.traceInfo("enable notifications csafe");
      return this.enableNotification(PMCONTROL_SERVICE, RECEIVE_FROM_PM_CHARACTERISIC, (data) => {
        var dataView = new DataView(data);
        this.handeReceivedDriverData(dataView);
      }).catch(this.getErrorHandlerFunc(""));
    }
    /**
     *
     * @param data
     */
    handleDataCallbackMulti(data) {
      var ar = new DataView(data);
      var dataType = ar.getUint8(0);
      ar = new DataView(data, 1);
      switch (dataType) {
        case 49: {
          if (this.rowingGeneralStatusEvent.count > 0)
            this.handleRowingGeneralStatus(ar);
          break;
        }
        case 50: {
          if (this.rowingAdditionalStatus1Event.count > 0)
            this.handleRowingAdditionalStatus1(ar);
          break;
        }
        case 51: {
          if (this.rowingAdditionalStatus2Event.count > 0)
            this.handleRowingAdditionalStatus2(ar);
          break;
        }
        case 53: {
          if (this.rowingStrokeDataEvent.count > 0)
            this.handleRowingStrokeData(ar);
          break;
        }
        case 54: {
          if (this.rowingAdditionalStrokeDataEvent.count > 0)
            this.handleRowingAdditionalStrokeData(ar);
          break;
        }
        case 55: {
          if (this.rowingSplitIntervalDataEvent.count > 0)
            this.handleRowingSplitIntervalData(ar);
          break;
        }
        case 56: {
          if (this.rowingAdditionalSplitIntervalDataEvent.count > 0)
            this.handleRowingAdditionalSplitIntervalData(ar);
          break;
        }
        case 57: {
          if (this.workoutSummaryDataEvent.count > 0)
            this.handleWorkoutSummaryData(ar);
          break;
        }
        case 58: {
          if (this.additionalWorkoutSummaryDataEvent.count > 0)
            this.handleAdditionalWorkoutSummaryData(ar);
          break;
        }
        case 59: {
          if (this.heartRateBeltInformationEvent.count > 0)
            this.handleHeartRateBeltInformation(ar);
          break;
        }
        case 60: {
          if (this.additionalWorkoutSummaryData2Event.count > 0)
            this.handleAdditionalWorkoutSummaryData2(ar);
          break;
        }
      }
    }
    /**
     *
     * @param data
     * @param func
     */
    handleDataCallback(data, func) {
      var ar = new DataView(data);
      func.apply(this, [ar]);
    }
    driver_write(data) {
      return this.driver.writeCharacteristic(PMCONTROL_SERVICE, TRANSMIT_TO_PM_CHARACTERISIC, data);
    }
    getPacketSize() {
      return PACKET_SIZE;
    }
  };
  __name(_PerformanceMonitorBle, "PerformanceMonitorBle");
  var PerformanceMonitorBle = _PerformanceMonitorBle;

  // api/lib/esm/heartratemonitorBle.js
  var _HeartRateMonitorBle = class _HeartRateMonitorBle extends MonitorBase {
    constructor() {
      super(...arguments);
      this._devices = [];
      this._heartRateDataEvent = new Event();
      this._registeredGuids = {};
    }
    get driver() {
      return this._driver;
    }
    get heartRateDataEvent() {
      return this._heartRateDataEvent;
    }
    initialize() {
      super.initialize();
      this.initDriver();
    }
    checkInitDriver() {
      if (!this._driver)
        this.initDriver();
      if (!this._driver)
        throw "No suitable driver found";
    }
    initDriver() {
      if (available())
        this._driver = new DriverBleCentral([HEART_RATE_DEVICE_SERVICE]);
      else if (typeof bleat !== "undefined" && bleat)
        this._driver = new DriverBleat();
      else if (typeof simpleBLE !== "undefined" && simpleBLE)
        this._driver = new DriverSimpleBLE();
      else if (hasWebBlueTooth())
        this._driver = new DriverWebBlueTooth(this, [HEART_RATE_DEVICE_SERVICE], []);
      else
        this.handleError("No suitable blue tooth driver found to connect to the ergometer. You need to load bleat on native platforms and a browser with web blue tooth capability.");
    }
    disconnect() {
      if (this.connectionState >= MonitorConnectionState.deviceReady) {
        this.driver.disconnect();
        this.changeConnectionState(MonitorConnectionState.deviceReady);
      }
    }
    get deviceInfo() {
      return this._deviceInfo;
    }
    currentDriverIsWebBlueTooth() {
      return this._driver instanceof DriverWebBlueTooth;
    }
    /**
         *
         * @param device
         */
    removeDevice(device) {
      this._devices = this._devices.splice(this._devices.indexOf(device), 1);
    }
    /**
     *
     * @param device
     */
    addDevice(device) {
      var existing = this.findDevice(device.name);
      if (existing)
        this.removeDevice(existing);
      this._devices.push(device);
      this._devices.sort((device1, device2) => {
        return device2.quality - device1.quality;
      });
    }
    /**
     *
     * @param name
     * @returns {DeviceInfo}
     */
    findDevice(name) {
      var result = null;
      this._devices.forEach((device) => {
        if (device.name == name)
          result = device;
      });
      return result;
    }
    /**
     *
     */
    stopScan() {
      if (this.connectionState == MonitorConnectionState.scanning) {
        this.driver.stopScan();
      }
    }
    /**
     * Scan for device use the deviceFound to connect .
     * @param deviceFound
     */
    startScan(deviceFound, errorFn) {
      try {
        this.checkInitDriver();
        this._devices = [];
        this.stopScan();
        this.changeConnectionState(MonitorConnectionState.scanning);
        return this.driver.startScan((device) => {
          if (!device.name) {
            return;
          }
          this.debugInfo(device.name + " : " + device.address.toString().split(":").join(""));
          this.showInfo("Status: DeviceInfo found: " + device.name);
          var deviceInfo = {
            connected: false,
            _internalDevice: device,
            name: device.name,
            address: device.address,
            quality: 2 * (device.rssi + 100)
          };
          this.addDevice(deviceInfo);
          if (deviceFound && deviceFound(deviceInfo)) {
            this.connectToDevice(deviceInfo.name);
          }
        }).then(() => {
          this.showInfo("Status: Scanning...");
        }).catch(this.getErrorHandlerFunc("Scan error", errorFn));
      } catch (e) {
        this.changeConnectionState(MonitorConnectionState.inactive);
        this.getErrorHandlerFunc("Scan error", errorFn)(e);
        return Promise.reject(e);
      }
    }
    /**
     * connect to a specific device. This should be a PM5 device which is found by the startScan. You can
     * only call this function after startScan is called. Connection to a device will stop the scan.
     * @param deviceName
     */
    connectToDevice(deviceName) {
      this.showInfo("Status: Connecting...");
      this.stopScan();
      this.changeConnectionState(MonitorConnectionState.connecting);
      var deviceInfo = this.findDevice(deviceName);
      if (!deviceInfo)
        throw `Device ${deviceName} not found`;
      this._deviceInfo = deviceInfo;
      return this.driver.connect(deviceInfo._internalDevice, () => {
        this.changeConnectionState(MonitorConnectionState.deviceReady);
        this.showInfo("Disconnected");
      }).then(() => {
        this.changeConnectionState(MonitorConnectionState.connected);
        this.showInfo("Status: Connected");
      }).then(() => {
        this.deviceConnected();
      }).catch((errorCode) => {
        this.changeConnectionState(MonitorConnectionState.deviceReady);
        this.handleError(errorCode);
      });
    }
    deviceConnected() {
      this.debugInfo("readServices success");
      this.debugInfo("Status: notifications are activated");
      this.changeConnectionState(MonitorConnectionState.servicesFound);
      this.driver.enableNotification(HEART_RATE_DEVICE_SERVICE, HEART_RATE_MEASUREMENT, this.handleDataHeartRate.bind(this)).then(() => {
        this.changeConnectionState(MonitorConnectionState.readyForCommunication);
      }).catch(this.handleError);
    }
    handleDataHeartRate(data) {
      var value = new DataView(data);
      let flags = value.getUint8(0);
      let rate16Bits = flags & 1;
      let result = {};
      let index = 1;
      if (rate16Bits) {
        result.heartRate = value.getUint16(
          index,
          /*littleEndian=*/
          true
        );
        index += 2;
      } else {
        result.heartRate = value.getUint8(index);
        index += 1;
      }
      let contactDetected = flags & 2;
      let contactSensorPresent = flags & 4;
      if (contactSensorPresent) {
        result.contactDetected = !!contactDetected;
      }
      let energyPresent = flags & 8;
      if (energyPresent) {
        result.energyExpended = value.getUint16(
          index,
          /*littleEndian=*/
          true
        );
        index += 2;
      }
      let rrIntervalPresent = flags & 16;
      if (rrIntervalPresent) {
        let rrIntervals = [];
        for (; index + 1 < value.byteLength; index += 2) {
          rrIntervals.push(value.getUint16(
            index,
            /*littleEndian=*/
            true
          ));
        }
        result.rrIntervals = rrIntervals;
      }
      this.heartRateDataEvent.pub(result);
    }
  };
  __name(_HeartRateMonitorBle, "HeartRateMonitorBle");
  var HeartRateMonitorBle = _HeartRateMonitorBle;
  return __toCommonJS(index_exports);
})();
var bleCentral = ergometer.bleCentral;
//# sourceMappingURL=ergometer.js.map
