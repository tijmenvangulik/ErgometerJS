- 1.8.5
  * The data of the Bluetooth events (`RowingGeneralStatus` ... `HeartRateBeltInformation`) has documentation from the Concept2 CSAFE specification for every property: unit, resolution sent by the PM, and when it is null.
  * New fields in the Bluetooth event data:
    * `ergMachineType` in `RowingAdditionalStatus1` and `RowingAdditionalSplitIntervalData`, the last byte of those characteristics. It is null when the PM does not send it (older firmware).
    * `gameId` (new `GameId` enum, the lowest 4 bits of `gameIdentifier`) and `workoutVerified` (the highest 4 bits) in `AdditionalWorkoutSummaryData2`. `gameIdentifier` is unchanged.
  * Added the missing values of the spec: `WorkoutType.fixedCalorieInterval` (12) and `ErgmachineType` `staticSimulator`, `staticSkiSimulator`, `bike`, `bikeArms`, `bikeNoArms`, `bikeSimulator`, `multiErgRow`, `multiErgSki` and `multiErgBike`.
  * New csafe command `getCurrentWorkoutHash` (CSAFE_PM_GET_CURRENT_WORKOUT_HASH, 0x72): the hash of the last logged workout as 16 hex characters.
- 1.8.4
  * Fix `WorkoutDurationType.wattMin`: it is now 0xC0, the watt-minutes value of the Concept2 CSAFE spec (it was 0x60). `WorkoutDurationType.watts` (also 0xC0) is deprecated, the spec has no "watts" duration type.
  * The getters `getHeartRate`, `getCadence`, `getPace`, `getPower`, `getCalories`, `getDistance`, `getHorizontal`, `getWork`, `getWorkoutIntervalCount`, `getWorkoutIntervalRestTime`, `getWorkoutIntervalType`, `getWorkoutState` and `getWorkoutType` are now declared with their own params interface, so the value of `onDataReceived` is typed (it was `any`) and `onDataReceived` is required.
  * Every csafe command has documentation from the Concept2 CSAFE specification: command byte, wrapper, sent and returned bytes, values and limits.
- 1.8.3
  * Cordova (cordova-plugin-ble-central 1.5.0 and later): enabling a notification now waits until the plugin confirms it, so a missing characteristic is reported and the force curve falls back to csafe. Without a confirmation within 2 seconds, and with older plugins, it goes on directly as before.
- 1.8.2
  * Bluetooth force curve: the `powerCurveEvent` of `PerformanceMonitorBle` now comes from the force curve data characteristic (0x003D) of the PM5 instead of the csafe command `getPowerCurve`. Set `powerCurveSource` to `PowerCurveSource.csafe` for the old way. Falls back to csafe when the monitor does not have the characteristic and in multiplex mode. `powerCurveSourceInUse` tells which one is used.
  * The web bluetooth demo can switch between the two.
- 1.8.0
  * The source now uses modules (import/export) instead of namespaces. You can import the library: `import { PerformanceMonitorBle, csafe } from "ergometer-js"`.
  * `require("ergometer-js")` now returns the library, it was an empty object.
  * Bundlers leave out the parts of the library which are not used, like enums.
  * Every csafe command has its own source file, in `api/typescript/ergometer/csafe/commands`.
  * The debug demos and the web bluetooth demo import the library source, `npm run watch:demo -- <demo>` rebuilds them after every change.
  * `ergometer.js`, `ergometer.min.js` and `ergometer.d.ts` are still there with the same `ergometer.*` namespaces, they are now made from the modules.
  * Existing members of the namespaces can not be replaced any more (like `ergometer.ble.hasWebBlueTooth=...`). Adding your own members or csafe commands still works.
  * The enums (like `WorkoutType`) are also available at runtime when you import the library.
  * `npm test` compares the namespace version with version 1.7.2.
  * The debug demos use `ergometer.js` with a source map, they do not compile the source of the library any more.
- 1.7.2
  * Breaking: removed `authenticate()`, `authenticationPassword` and `authenticated` from the monitor classes, and the automatic authentication on connect. Authenticate with the csafe buffer commands `getHardwareAddress` and `setAuthenticationPassword` (see the README), they work over USB and Bluetooth.
  * Demos: the web usb debug and web bluetooth demo authenticate with these csafe buffer commands (password field and Authenticate button).
- 1.7.1
  * Fix usb authentication: the monitor answers 1 for success and 0 for failure (C2 Host Authentication Definition). `authenticate()` treated 0 as success, so an accepted password was reported as rejected.
- 1.7.0
  * Many new csafe buffer commands, based on the Concept2 CSAFE specification (rev 0.25):
    * Public: `getStatus`, `reset`, `goIdle`, `goHaveId`, `goInUse`, `goFinished`, `goReady`, `badId`, `getSerialNumber`, `getUserId`, `getUnits`, `getOdometer`, `getErrorCode`, `getProgram`, `getUserInfo`.
    * Proprietary configuration: `getFirmwareVersion`, `getHardwareVersion`, `getDateTime`, `setDateTime`, `getScreenStateStatus`, `getDisplayType`, `getDisplayUnits`, `getLanguageType`, `setLanguageType`, `getOperationalState`, `getRowingState`, `getBatteryLevelPercent`, `getWorkoutDuration`, `getWorkOther`, `getFlywheelSpeed`, `getErgMachineType`, `setScreenErrorMode`.
    * Proprietary workout data: projected/total/split/last-split times and distances, stroke/split/total average pace, power, calories and stroke rate, average heart rates, `getTargetPaceTime`, `getStrokeRateState`, `getHeartRateState`.
    * Users, heart rate and games: `getUserIdString`, `getUserIdNumber`, `setUserIdNumber`, `getUserProfile`, `setUserProfile`, `getHeartRateMonitor`, `getExtendedHeartRateMonitor`, `setExtendedHeartRateMonitor`, `getHeartbeatData`, `getUIEvents`, `setGameParams`, `getGameScore`.
    * Display: `setDisplayString` (experimental, the PM5 accepts it but no text is shown yet), `setLedBacklight`.
  * Fix response parsing: proprietary get commands 0xE8-0xEF (like workout duration and erg machine type) were read as set commands without data, and the authentication result of `setAuthenticationPassword` was not read.
  * Fix `getStatus`: the PM does not echo this command, the value is now read from the status byte of the response frame (new `onFrameStatus` option on raw commands).
  * Fix merged frames: the PM5 answers a public command that follows a proprietary wrapper inside that wrapper (for example `getSerialNumber` after `getTotalAvgPower`). The response is now matched to the waiting public command.
  * Fix: a buffer that could not be sent (for example too big for one Bluetooth packet) no longer logs a "buffer time out" error later.
  * New `ScreenValueCsafe` enum with the CSAFE screen values (custom screen, main screen, redraw ...) for `setScreenState` with screen type `Csave`.
  * `setDisplayString` only sends the given characters (no padding to 32), so up to 13 characters fit in one Bluetooth packet. `setGameParams` (29 bytes) does not fit in a Bluetooth packet and only works over USB.
  * The proprietary distance values are in whole meters, times in 0.01 seconds (checked on a PM5).
  * Code review fixes (checked against the Concept2 spec rev 0.25):
    * CSAFE parser: replies of public set commands (`setWork`, `setPower`, `setProgram`, `setDistance` ...) are only the command id. They were read as having a length byte, so a get in the same frame was lost.
    * CSAFE parser: a wrapper with byte count 0 (like `1A 00`) and a reply with data length 0 no longer break the rest of the frame.
    * CSAFE encoding: a public long command without data now gets the byte count 0.
    * `getWork` is now sent as public command 0xA0 (hours, minutes, seconds). It was sent in the SETUSERCFG1 wrapper, where 0xA0 means work time, so the value was wrong.
    * An exception in a callback or log subscriber no longer stalls the CSAFE send queue, and a command whose `onDataReceived` throws no longer also gets an error.
    * On (re)connect the waiting and queued CSAFE buffers are rejected ("connection reset") instead of leaving their promises open. Bluetooth now also clears these buffers on reconnect.
    * Bluetooth multiplexed notifications are enabled again after a reconnect.
    * Bluetooth: `RowingAdditionalStatus2.lastSplitTime` is read as 24 bit (was 16 bit, wrong after 1:49:13).
    * Bluetooth: `RowingSplitIntervalData` `intervalAveragePace` was 10 times too small, now in ms.
    * Bluetooth: `WorkoutSummaryData.averagePace` and `AdditionalWorkoutSummaryData2.averagePace` are now in ms like the other paces (were in 0.1 s). Breaking if you converted these yourself.
    * Bluetooth: `logEntryTime` of `AdditionalWorkoutSummaryData` and `AdditionalWorkoutSummaryData2` was read from the wrong bytes.
    * Bluetooth multiplexed: `RowingAdditionalStatus1.averagePower` is now filled, `RowingAdditionalStrokeData.workPerStroke` is now in Joules (was 0.1 J).
    * USB: a command which is not answered in time no longer disconnects the monitor; only a write error is treated as a disconnect. On a disconnect the device is now closed so it can be opened again.
    * Subscribing the same handler and object twice to an event no longer adds it twice, and a failing subscriber no longer stops the other subscribers.
  * Demos: shared CSAFE command tests (`demos/shared/csafeTests.ts`) in the web usb debug and web bluetooth demo, with a trace log option.
- 1.6.0
  * USB authentication: you can now unlock the full proprietary CSAFE command set over USB (and RS485) so setting workouts, intervals and targets works over USB, not only Bluetooth.
    * New `performanceMonitor.authenticate(password?)` on the USB monitor, which reads the hardware address and sends `CSAFE_PM_SET_AUTHENPASSWORD`.
    * New `authenticationPassword` property (8 byte array or 16 character hex string); when set it authenticates automatically on connect.
    * New `authenticated` property.
    * New csafe buffer commands `getHardwareAddress` and `setAuthenticationPassword`.
  * The 8 byte password itself must be obtained from Concept2 (available to qualified developers). Bluetooth does not require authentication.
  * Backwards compatible: without a password, USB behaves exactly as before.
- 1.5.5
  * Fix outgoing frames: the checksum is now byte-stuffed when it has the value of a frame flag (0xF0-0xF3).
  * Fix Bluetooth data: 16-bit and 32-bit fields are now read in the correct byte order, so values like speed, rest distance, drive force and calories change to the correct numbers.
  * Fix the device list: removing a device during a Bluetooth scan no longer drops the other devices.
  * Fix responses over multiple Bluetooth packets: they no longer log a false "wrong csafe frame ending" error or lose the commands that follow.
  * Fix responses to set commands: they are now read as a command id without a length, so they no longer cause a "wrong csafe frame ending" error or lose a get in the same frame.
  * Fix frame parsing: an end-of-frame byte now always ends the frame, so an unexpected response can't leave the parser out of sync.
  * Fix USB: low resolution stroke data is now also updated on time, as intended.
  * Fix USB: polling now also starts when only strokeDataEvent has subscribers.
Warning! if you made workarounds for byte order problems, this release maybe breaking
- 1.5.4
  * Checksum fix
- 1.5.3
  * update typescript compiler and output ES6
  * Update docs
- 1.5.1
  * Fix stuffing
  * Renamed internal split command variable
- 1.5.0
   * fix problem when combining large commands with a detail code. The length was not set correctly which resulted into not executing the commands 
   * Support for creating workouts. Blue tooth supports all features. For USB you need authentication to use all proprietary commands . Please contact concept2 for full USB support.
   * Included documentation and examples for the new workout features
   * Breaking changes
     * Renamed WorkoutType.fixedTimeAplits to WorkoutType.fixedTimeSplits
     * Removed  registerStandardLongGet
     * Moved setWorkoutType 
     * IntervalType renamed dist and cal to distance and calories

- 1.4.8
   New values for usb,:
   * strokeDistance;
   * driveTime;
   * strokeRecoveryTime;
   * strokeCount;
- 1.4.6
  * Fixed PM5 usb communication problem, On some hardware/firmware combinations the buffer size was higher than expected. This gives problems with newer PM5 devices.
- 1.4.5
  * Made a work around for ble central bug for ios (1.3.1) You have run start scan twice to get the scan to work on ios13
- 1.4.4
  * Cordova ios has very late library initialization (even after device ready). Recheck if the driver needs initialization just before connecting 
  * Improved error handling and stop scan when driver could not be found
- 1.4.3
  * Upgrade android to 9.0.0 (api level 29 needed for the android store)
  * Removed obsolete simple cordova demo
  * fix connection issue for usb demo when connecting for the first time
- 1.4.2
  * When multi plexing is enabled on android devices it did not receive any events because a disable was send as last. After this fix connecting with multi plex should also be faster.
- 1.4.1
  * after c2 firmware is updated , the power curve contains often two curve. made a workaround to detect the correct end. 
- 1.4.0
  * Separate blue tooth Heart rate monitor class which makes use of the existing driver infra structure. This is use full for devices like the PM3 which does not support heart rate.
- 1.3.7
  * BLE: fix strokes value
  * BLE: fix power value
  * USB: Fixed time workout EndDuration/time is now correctly set
- 1.3.6
  * fixed breaking change in web hid api
- 1.3.5
  * New Ble central driver for cordova + demo.  Currently bleat + evo things ble was used on cordova. This driver is not supported any more and there where a lot of errors in the log. So I replaced it by the popular ble central.
  * For ble the notification enable/disable was called too many times. This fix can prevent initial connection problems on some ble drivers.
  * Expose the driver property so it can be set.
- 1.3.4
  * added minified version of ergometer.js
  * Merge long config commands when they are directly after each other
  * Added sortCommands property (by default switched off) This sorts the commands so they can be merged for efficiency.
  * Refactored sending commands (added an extra buffer and removed wait state)
  * Reduced calls when not yet rowing  
- 1.3.3
  * Increased accuracy of usb 
- 1.3.2
  * Add missing stuffing
- 1.3.1
  * Added csafe state to the receive buffer and access from the command to the receive buffer
  * more async refactorings for better stabliity
  * Small bug fixes 
- 1.3.0 
  * Refactored internals for better stability of the usb csafe commands (csafe command processing could stop after some time.) 
  * Breaking change: the csafebuffer is not a property of the monitor any more. It is replaced by a function newCsafeBuffer() which creates a new buffer on every call. This prevents potential async problems.
  * the clear function of the csafebuffer is removed. (it is not needed any more because newCsafeBuffer creates every time an empty buffer )
- 1.2.0
  * Cordova android usb support
- 1.1.0
  * Added WebHid support
  * The promise of the send function is now resolved after receiving all the data. (for both usb and ble)
  * Error handling and connection stability enhancements
- 1.0.1
   * Fixed bugs in Usb part
- 1.0.0
   * Added USB support for PM3, PM4, PM5 for electron and node
     I am  anticipating on the next WebHid standard which should add browser support for Usb devices. I will also check if it is possible to support cordova.
   * Make it possible to set the driver
   * Breaking change: the PerformanceMonitor is now named PerformanceMonitorBle
   * Fix: Web blue tooth driver dit not notice when device is disconnected
   * Upgraded Electron demo. The demo does not use web bluetooth instead of noble.
- 0.0.12
    * Web bluetooth Fix: web blue tooth messages stop after some time.
- 0.0.11
    * added web bluetooth support
- 0.0.10
     * ionic 2 example
     * moved readme's
- 0.0.9
     * Upgraded bleat 0.1.0 
        - The bleat bug fixes are not needed any more. 
        - Still use the bleat classic interface
        - The ergometer api is not changed but you will need to include other bleat javascript libraries in your html/javascript.
          See the demo's for the details
     * Upgraded to typescript 1.8.2
     * Made a start with implementing Web-bluetooth. In the future this allows you to run the app from a normal browser. 
       This is still work in progress
- 0.0.8 
     * Record and replay events. This is use full for:
        - Writing code without the constant need of an ergometer 
        - You can test code in an phone emulator (emulators do not have access to bluetooth hardware)
        - Writing unit tests
        - Record issues and send them to some one else to fix.
     * added a demo project for record and replay
- 0.0.7
     * More commands
     * Skipp some strange return values which look like corrupted or undocumented return values
     * Short hand notation for some simple get and set commands
     * Program command , the value now a correct type and the property program is now named value
- 0.0.6
     * Refactored all internal error handling to make use of Promises
     * Made internal driver layer based on Promises which gives some more protection and 
       will make recording easier in the future.
- 0.0.5
    * Improved npm build script and typescript config files
    * Send now returns a Promise. Changed the demo for this.
      I plan to make more use of promises to clean up some internal error handling code.
- 0.0.4
     * Electron demo for desktop apps
    * separated the demo code from the platform code
    * Refactored error handling
    * Renamed project from MobileErgometer to ErgometerJS
- 0.0.3 
 * easy ble is replaced by bleat (still uses the evothings ble drivers)
   Easy ble is replaced by bleat. With some small changes in bleat api my ergometer api is still backwards compatible. 
    
You only need to change the javascript included file

    <script src="libs/evothings/easyble/easyble.js"></script>

   to

    <script src="libs/bleat.js"></script>

 * bleat (https://github.com/thegecko/bleat) will allow multiple platforms

     * Android/iOS/Windows (using Evothings/Cordova/PhoneGap) https://github.com/evothings/cordova-ble/blob/master/ble.js
     * Mac/Linux/Windows (using noble on Node.js) https://github.com/sandeepmistry/noble
     * ChromeOS https://developer.chrome.com/apps/bluetoothLowEnergy
- 0.0.2 New features: 
    * csafe framework 
    * power curve event and csafe command
    * some simple csafe commands
- 0.0.1 First version
