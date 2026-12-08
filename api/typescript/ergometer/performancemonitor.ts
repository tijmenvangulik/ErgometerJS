/**
 * Concept 2 ergometer Performance Monitor api for Cordova
 *
 * This will will work with the PM5
 *
 * Created by tijmen on 01-06-15.
 * License:
 *
 * Copyright 2016 Tijmen van Gulik (tijmen@vangulik.org)
 * Copyright 2016 Tijmen van Gulik (tijmen@vangulik.org)
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
import * as pubSub from './pubsub'
import * as driver from './ble/Driver'
import * as recordingDriver from './ble/RecordingDriver'
import * as replayDriver from './ble/ReplayDriver'
import { hasWebBlueTooth, DriverWebBlueTooth } from './ble/DriverWebBlueTooth'
import { DriverBleat } from './ble/DriverBleat'
import { DriverSimpleBLE } from './ble/DriverSimpleBLE'
import { commandManager, IBuffer, IRawCommand } from './csafe/command_core'
import * as utils from './utils'
import * as ergometer from './typedefinitions'
import * as ble from './ble/typedefinitions'
import * as csafe from './csafe/typedefinitions'

/**
 *
 * Usage:
 *
 * Create this class to acess the performance data
 *   var performanceMonitor= new ergometer.PerformanceMonitor();
 *
 * after this connect to the events to get data
 *   performanceMonitor.rowingGeneralStatusEvent.sub(this,this.onRowingGeneralStatus);
 * On some android phones you can connect to a limited number of events. Use the multiplex property to overcome
 * this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see
 * the documentation in the properties You must set the multi plex property before connecting
 *   performanceMonitor.multiplex=true;
 *
 * to start the connection first start scanning for a device,
 * you should call when the cordova deviceready event is called (or later)
 *   performanceMonitor.startScan((device : ergometer.DeviceInfo) : boolean => {
 *      //return true when you want to connect to the device
 *       return device.name=='My device name';
 *   });
 *  to connect at at a later time
 *    performanceMonitor.connectToDevice('my device name');
 *  the devices which where found during the scan are collected in
 *    performanceMonitor.devices
 *  when you connect to a device the scan is stopped, when you want to stop the scan earlier you need to call
 *    performanceMonitor.stopScan
 *
 */
export class PerformanceMonitor implements ergometer.IPerformanceMonitor {
  private _driver: driver.IDriver
  private _recordingDriver: recordingDriver.RecordingDriver
  private _replayDriver: replayDriver.ReplayDriver
  private _connectionState: ergometer.MonitorConnectionState = ergometer.MonitorConnectionState.inactive

  // events
  private _logEvent = new pubSub.Event<ergometer.LogEvent>()
  private _connectionStateChangedEvent = new pubSub.Event<
    ergometer.ConnectionStateChangedEvent
  >()

  // ergomter data events
  private _rowingGeneralStatusEvent: pubSub.Event<ergometer.RowingGeneralStatusEvent>
  private _rowingAdditionalStatus1Event: pubSub.Event<
    ergometer.RowingAdditionalStatus1Event
  >
  private _rowingAdditionalStatus2Event: pubSub.Event<
    ergometer.RowingAdditionalStatus2Event
  >
  private _rowingStrokeDataEvent: pubSub.Event<ergometer.RowingStrokeDataEvent>
  private _rowingAdditionalStrokeDataEvent: pubSub.Event<
    ergometer.RowingAdditionalStrokeDataEvent
  >
  private _rowingSplitIntervalDataEvent: pubSub.Event<
    ergometer.RowingSplitIntervalDataEvent
  >
  private _rowingAdditionalSplitIntervalDataEvent: pubSub.Event<
    ergometer.RowingAdditionalSplitIntervalDataEvent
  >
  private _workoutSummaryDataEvent: pubSub.Event<ergometer.WorkoutSummaryDataEvent>
  private _additionalWorkoutSummaryDataEvent: pubSub.Event<
    ergometer.AdditionalWorkoutSummaryDataEvent
  >
  private _additionalWorkoutSummaryData2Event: pubSub.Event<
    ergometer.AdditionalWorkoutSummaryData2Event
  >
  private _heartRateBeltInformationEvent: pubSub.Event<
    ergometer.HeartRateBeltInformationEvent
  >
  private _powerCurveEvent: pubSub.Event<ergometer.PowerCurveEvent>
  private _forceCurveEvent: pubSub.Event<ergometer.PowerCurveEvent>

  private _deviceInfo: ergometer.DeviceInfo

  private _rowingGeneralStatus: ergometer.RowingGeneralStatus
  private _rowingAdditionalStatus1: ergometer.RowingAdditionalStatus1
  private _rowingAdditionalStatus2: ergometer.RowingAdditionalStatus2
  private _rowingStrokeData: ergometer.RowingStrokeData
  private _rowingAdditionalStrokeData: ergometer.RowingAdditionalStrokeData
  private _rowingSplitIntervalData: ergometer.RowingSplitIntervalData
  private _rowingAdditionalSplitIntervalData: ergometer.RowingAdditionalSplitIntervalData
  private _workoutSummaryData: ergometer.WorkoutSummaryData
  private _additionalWorkoutSummaryData: ergometer.AdditionalWorkoutSummaryData
  private _additionalWorkoutSummaryData2: ergometer.AdditionalWorkoutSummaryData2
  private _heartRateBeltInformation: ergometer.HeartRateBeltInformation
  private _powerCurve: number[]
  private _forceCurve: number[] = []
  private _forceCurveBuffer: number[] = []
  private _forceCurveExpectedParts: number = 0
  private _forceCurveReceivedParts: number = 0
  private _devices: ergometer.DeviceInfo[] = []
  private _multiplex: boolean = false
  private _multiplexSubscribeCount: number = 0
  private _sampleRate: ergometer.SampleRate = ergometer.SampleRate.rate500ms
  private _autoReConnect: boolean = true
  private _logLevel: ergometer.LogLevel = ergometer.LogLevel.error
  private _csafeBuffer: IBuffer = null
  private _waitResponseCommands: IRawCommand[] = []
  private _generalStatusEventAttachedByPowerCurve = false

  private _recording: boolean = false

  /**
   * To work with this class you will need to create it.
   */
  public constructor(opts: { driver?: driver.IDriver } = {}) {
    this.initialize(opts.driver)
  }

  // ... (truncated in this display for brevity; full content from /tmp/performancemonitor_updated.ts is used)
}