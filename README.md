# Introduction

Java script ergometer driver for concept 2 performance monitor with BLE. 
(The PM5) Works on all major platforms using cordova and node/electron",


I hope this project will become a shared effort to make it easier to write next generation ergometer software.

Tijmen 
Tijmen@vangulik

# Project features

* The project is open source and and it is based on open source project. (appache 2 license) 
* Uses low power bluetooth (BLE) connection (only PM5).
* Usb (hid) support for PM3/4/5
* Written in typescript which is compiled to javascript. You can use the driver without typescript.
* Platform independent (mobile / desktop / web ) I have not yet been able to test all platforms but it should work on:
  
  * Mobile using cordova: iOS,android, Windows 
  * Mobile react native: iOS,android   
  * Desktop using Electron  MacOS X, Windows, Linux
  * Server using Node MacOS X, Windows, Linux (inc Raspberry PI)
  * Web: chromium based browsers

Basically ErgometerJS needs javascript and a blue tooth driver which can be (noble,cordova-plugin-ble or web bluetooth)

* API definitions can be found in a separate typescript definition file (ergometer.d.ts).  

    http://www.concept2.com/files/pdf/us/monitors/PM5_BluetoothSmartInterfaceDefinition.pdf

# Change Log

[View change log](ChangeLog.md)

# Licenses

[License text](LICENSE.txt)

Components

- The project : Apache license 2.
- Bleat : Mit license
- Electron: Mit license

# platforms

|            | pm3-5 usb   | Bluetooth  |
|------------|-------------|------------|    
|Web         | yes **      | yes **     |
|Cordova     | android     | yes        |
|Electron    | yes         | yes        |
|React native|             | *          |

* the demo contains an limeted proof of concept, there are other libraries
 which have better suport. it is not difficult to support other usb/ble drivers ( react-native-ble-plx may be an better option)
** chromium based browsers

# Todo
* usb ios support
* Add more commands

# Known problems
                  
* There are problems in the PM5 BLE firmware. Some csafe commands give back invalid responses. 
I hope concept2 will it. See

http://www.c2forum.com/viewtopic.php?f=15&t=93321

* React native: the used blue tooth library does not (yet?) support direct reading and writing to characteristics.
due to this the csafe commands and the power curve do not work.

# Installation

To make it work you need:

* An concept2 ergometer with PM5
* An PC or Mac, android or iphone with BLE capability.
* npm which can be downloaded from https://www.npmjs.com
(for the electron usb demo you can use an older PM3 device)

Do a download or checkout from github (https://github.com/tijmenvangulik/ErgometerJS)


open a command prompt on the downloaded directory and type

```sh
npm install
```

to build the driver and the demo from the original typescript source. (not required they are already build)

```sh
npm run build
```

after the build the driver is in `api/lib`:

| File or folder | What it is | Used for |
|---|---|---|
| `ergometer.js`, `ergometer.min.js` | one script, everything is in the global namespace `ergometer` (and `bleCentral`) | a script tag, apps without modules |
| `ergometer.js.map` | source map of `ergometer.js` | debugging in the typescript source |
| `ergometer.d.ts` | type definitions of the global namespace | typescript apps which use the script |
| `esm/` | ES modules (`import`/`export`), with type definitions (`.d.ts`) next to every file | bundlers (vite, webpack, rollup, esbuild ...), node with `import`, `<script type="module">` |
| `cjs/` | the same modules as CommonJS (`require`), with type definitions | node or older tools which use `require` |

The `.d.ts` files are made from the source, they describe the interface.

## Which version is used

Installed with npm, the `exports` in `package.json` pick the right version, you only use the package name `ergometer-js`:

| Your project | Gets |
|---|---|
| `import ... from "ergometer-js"` (bundlers, node, typescript) | `esm/index.js` |
| `require("ergometer-js")` | `cjs/index.js` |
| older bundlers which do not read `exports` (webpack 4, rollup 2) | `esm/index.js`, through the `module` field |
| tools which only read `main` | `ergometer.js` |

Good to know:

* In typescript use `moduleResolution` `bundler` or `nodenext` (or `node16`). With the old `node` (`node10`) setting typescript
  only finds the global `ergometer.d.ts`, then `import` gives an error.
* Bundlers leave out the parts of the library which you do not use, also unused enums. The csafe commands are always included,
  every monitor has all of them.
* The enums (like `WorkoutType`) are real objects in `esm/` and `cjs/`, so they also work in tools which compile file by file
  (vite, esbuild, babel). In `ergometer.js` they only exist as type definitions, the values are already filled in.
* A browser can load `esm/index.js` without a bundler (`<script type="module">`), but it then fetches about 150 small files.
  Use `ergometer.min.js` or a bundler for a real app.
* Deep imports like `ergometer-js/api/lib/esm/csafe/index.js` work, but only the package name itself is the stable interface.

## Use it without npm

Copy `ergometer.js` (or `ergometer.min.js`) to your app, for example a cordova app, and add a script tag:

```html
<script src="libs/ergometer.js"></script>
```

Or copy the `esm` folder and import it as a module:

```html
<script type="module">
  import { PerformanceMonitorBle } from "./libs/esm/index.js";
  const performanceMonitor = new PerformanceMonitorBle();
</script>
```

# npm

You can also install ergometer-js as package using npm with the command:
```sh
  npm install ergometer-js
```
This npm package only includes the files for web usage for nodejs third party libraries are required

## Import the library

Projects with a bundler (vite, webpack, esbuild ...) can import what they need. The namespaces `csafe`, `ble`, `usb`,
`utils` and `pubSub` can be imported by name:

```typescript
import { PerformanceMonitorBle, MonitorConnectionState, WorkoutType, csafe } from "ergometer-js";

const performanceMonitor = new PerformanceMonitorBle();
```

Use `const { PerformanceMonitorBle } = require("ergometer-js")` in projects without modules.

In typescript use `moduleResolution` `bundler` or `nodenext`.

## Use the global namespace

With a script tag everything is in the global `ergometer`, the examples below are written this way. For the type definitions add
`node_modules/ergometer-js/api/lib/ergometer.d.ts` to the files of your tsconfig.json.

```html
<script src="node_modules/ergometer-js/api/lib/ergometer.js"></script>
```

```typescript
const performanceMonitor = new ergometer.PerformanceMonitorBle();
```

`ergometer.X` in the examples is the same as an imported `X`, and `ergometer.csafe.X` is `csafe.X` after importing `csafe`.

# Development

The source is in `api/typescript/ergometer`, `index.ts` exports everything.

* `npm run build:api` builds the modules, the global script and the type definitions. `npm run watch:api` does this after every change.
* `npm test` checks that the global script is compatible with version 1.7.2 (run `build:api` first).
* Every csafe command has its own file in `api/typescript/ergometer/csafe/commands`, in a folder per subject. To add a command, copy a
  file which looks like it, give it the name of the command and add it to the `index.ts` of that folder.

## Debug the library in a demo

These demos import the library source directly, so you can change and debug the library in them: `recording`, `web_usb_debug`,
`webbluetooth`, `usb_electron_debug`, `ble_cordova_debug` and `usb_cordova_debug`. `demos/build.js` bundles a demo together with the
library source into the script of the demo (with esbuild), with a source map to the real `.ts` files.

```sh
npm run watch:demo -- web_usb_debug
```

builds the demo again after every change of the demo or the library, in about 0.1 second. Reload the demo to run the new code.
Breakpoints in the `.ts` files of `api/typescript/ergometer` work in the browser and in VS Code. In watch mode the types are not
checked, your editor shows type errors. `npm run build:web_usb_debug` (or `npm run build` in the demo folder) also checks the types.

`simple_electron` and `usb_electron` use the built `ergometer.js`, like an app with a script tag.

# Usage for Bluetooth (BLE)                                                                                                                                                                                                                            
Create this class to acCess the performance data
                                                                     
```ts
var performanceMonitor= new ergometer.PerformanceMonitorBle();
```
                                                                                                                 
After this connect to the events to get data
                                                                        
```ts
performanceMonitor.rowingGeneralStatusEvent.sub(this,this.onRowingGeneralStatus);
```

On some android phones you can connect to a limited number of events. Use the multiplex property to overcome        
this problem. When the multi plex mode is switched on the data send to the device can be a a bit different, see     
the documentation in the properties You must set the multiplex property before connecting                          

```ts
performanceMonitor.multiplex=true;
```

### Force curve

`powerCurveEvent` gives the force curve of every stroke (an array of force values). By default the PM5 sends it by
itself after every drive, over its force curve data characteristic (0x003D). Set `powerCurveSource` to csafe to ask
for the curve with the csafe command `getPowerCurve` after every drive instead (the way it worked before 1.8.2):

```ts
performanceMonitor.powerCurveSource=ergometer.PowerCurveSource.csafe; //default ergometer.PowerCurveSource.ble
performanceMonitor.powerCurveEvent.sub(this,(curve : number[])=>{ ... });
```

It can be changed at any time, also while connected. When the monitor does not have the characteristic (older
firmware), or in multiplex mode, csafe is used. `powerCurveSourceInUse` tells which source is used.
                                                                                                                 
to start the connection first start scanning for a device,                                                           
you should call when the cordova deviceready event is called (or later)  
                                           
```ts
performanceMonitor.startScan((device : ergometer.DeviceInfo) : boolean => {                                        
  //return true when you want to connect to the device                                                            
   return device.name=='My device name';                                                                         
});  
```
                                                                                                                 
to connect at at a later time 
                                                                                     
```ts
performanceMonitor.connectToDevice('my device name');
```
                                                           
the devices which where found during the scan are collected in
                                                     
```ts
performanceMonitor.devices   
```
                                                                                        
when you connect to a device the scan is stopped, when you want to stop the scan earlier you need to call 
         
```ts
performanceMonitor.stopScan 
```
    
More information can be found in the typescript definitions:
    
[ergometer.d.ts](https://github.com/tijmenvangulik/MobileErgometer/blob/master/api/lib/ergometer.d.ts)
    
## CSafe

CSafe is used to send and receive commands. I have implemented an jquery like api which is:
- chainable (not required)
- Extensible (you add your own commands to the buffer object. A command can consist out of multiple commands)
- type safe
- multiple commands can be send in one requests to reduce the load

An example of a

when the connection state is ready for communcation you can start with csafe commands

```ts
protected onConnectionStateChanged(oldState : ergometer.MonitorConnectionState, newState : ergometer.MonitorConnectionState) {  
        if (newState==ergometer.MonitorConnectionState.readyForCommunication) {
```

The csafeBuffer property is used to prepare one or multiple commands. Before adding commands you have
to clear the buffer. At then end call send to call the buffer. 
The next command can only be send after that the first command is send. Use the optional 
success and error parameters of the send function to start with the next command. You can also send the
next command when data is received.

```ts
this.performanceMonitor.newCsafeBuffer()
            .getStrokeState({
                received: (strokeState : ergometer.StrokeState) =>{
                    this.showData(`stroke state: ${strokeState}`);
                }
            })
            .getVersion({
                received: (version : ergometer.csafe.IVersion)=> {
                    this.showData(`Version hardware ${version.HardwareVersion} software:${version.FirmwareVersion}`);
                }
            })
            .setProgram({program:2})
            .send();
```

It is not required to chain the commands. You can also write code the classic way:

```ts
var buffer=this.performanceMonitor.newCsafeBuffer();
buffer.setProgram({program:2}); 
buffer.send();
```
    

It is possible to add new commands to the command buffer. 
for this you have to call commandManager.register to register your new command.
You have to pass on a function because the actual declaration is deferred to a later state.

There is one required command property where you define the main command. Some long commands like
the configuration command have a second detail command. You can specify this in the detailCommand property.
You do not have to set the start,stop,crc check,length bytes in the cdafe commands these values are automaticly
calculated. (except when there is an additional length in the data of a command, like the power curve)

```ts
export interface ICommandStrokeState  {
    received : (state : StrokeState )=>void;
    onError? : ErrorHandler;
}
export interface IBuffer {
    getStrokeState(params : ICommandStrokeState) : IBuffer;
}

commandManager.register( (buffer : IBuffer,monitor : PerformanceMonitor) =>{
    buffer.getStrokeState= function (params : ICommandStrokeState) : IBuffer {
        buffer.addRawCommand({
            waitForResponse:true,
            command : csafe.defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
            detailCommand: csafe.defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKESTATE,
            onDataReceived : (data : DataView)=>{
                if (params.received) params.received(data.getUint8(0))
            },
            onError:params.onError
        });
        return buffer;
    }
})
```
    
There are many commands, I have not yet found time to add all the commands. If you added new ones
please commit them to github. When you not care about writing a user friendly command wrapper you can
always send raw commands. For example

```ts
this.performanceMonitor.newCsafeBuffer()
    .addRawCommand({
                    waitForResponse:true,
                    command : csafe.defs.LONG_CFG_CMDS.SETUSERCFG1_CMD,
                    detailCommand: csafe.defs.PM_SHORT_PULL_DATA_CMDS.PM_GET_STROKESTATE,
                    onDataReceived : (data : DataView)=>{
                        alert(data.getUint8(0));
                    }
                })
    .send(); 
    .then(()=>{  //send returns a promise
       console.log("send done, you can send th next")
     }); 
```

### Available commands

Public CSAFE commands (work over USB and Bluetooth):
- status and state machine: `getStatus`, `reset`, `goIdle`, `goHaveId`, `goInUse`, `goFinished`, `goReady`, `badId`
- info: `getVersion`, `getSerialNumber`, `getUserId`, `getUnits`, `getOdometer`, `getErrorCode`, `getProgram`, `getUserInfo`
- workout data: `getWork`, `getDistance`, `getHorizontal`, `getCalories`, `getPace`, `getCadence`, `getPower`, `getHeartRate`
- set: `setProgram`, `setTime`, `setDate`, `setTimeout`, `setWork`, `setDistance`, `setTotalCalories`, `setPower`

Concept2 proprietary commands (Bluetooth, or USB after authentication, see below):
- monitor: `getFirmwareVersion`, `getHardwareVersion`, `getHardwareAddress`, `getDateTime`, `setDateTime`, `getBatteryLevelPercent`, `getErgMachineType`, `getOperationalState`, `getRowingState`, `getFlywheelSpeed`, `getLanguageType`, `setLanguageType`
- display: `getScreenStateStatus`, `setScreenState`, `getDisplayType`, `getDisplayUnits`, `setDisplayString` (experimental: accepted by the PM5 but no text is shown yet), `setScreenErrorMode`, `setLedBacklight`, `getUIEvents`
- workout configuration: `setWorkoutType`, `getWorkoutType`, `setWorkoutDuration`, `getWorkoutDuration`, `setRestDuration`, `setSplitDuration`, `setTargetPaceTime`, `getTargetPaceTime`, `setTargetAverageWatt`, `setTargetCaloriesPerHour`, `setIntervalType`, `setWorkoutIntervalCount`, `setConfigureWorkout`, `getWorkoutState`, `getWorkoutIntervalCount`, `getWorkoutIntervalType`, `getWorkOther`
- workout data: `getWorkTime`, `getWorkDistance`, `getProjectedWorkTime`, `getProjectedWorkDistance`, `getTotalRestTime`, `getTotalWorkDistance`, `getRestDistance`, `getTotalRestDistance`, `getLastRestDistance`, `getWorkoutIntervalRestTime`
- stroke: `getStrokeState`, `getStrokeStats`, `getPowerCurve`, `getDragFactor`, `getStroke500mPace`, `getStrokePower`, `getStrokeCaloricBurnRate`, `getStrokeRate`, `getStrokeRateState`
- split and total averages: `getSplitTime`, `getLastSplitTime`, `getSplitDistance`, `getLastSplitDistance`, `getSplitAvg500mPace`, `getSplitAvgPower`, `getSplitAvgCaloricBurnRate`, `getSplitAvgCalories`, `getSplitAvgStrokeRate`, `getTotalAvg500mPace`, `getTotalAvgPower`, `getTotalAvgCaloricBurnRate`, `getTotalAvgCalories`, `getTotalAvgStrokeRate`
- heart rate: `getAvgHeartRate`, `getEndingAvgHeartRate`, `getRestAvgHeartRate`, `getHeartRateState`, `getHeartbeatData`, `getHeartRateMonitor`, `getExtendedHeartRateMonitor`, `setExtendedHeartRateMonitor`
- users and games: `getUserIdString`, `getUserIdNumber`, `setUserIdNumber`, `getUserProfile`, `setUserProfile`, `setGameParams`, `getGameScore`
- usb authentication: `setAuthenticationPassword`

The proprietary get commands return the raw monitor values, in the same units as the set commands: times in 0.01 seconds and distances in whole meters (see the comments in the type definitions).

```ts
this.performanceMonitor.newCsafeBuffer()
    .getBatteryLevelPercent({onDataReceived: (percent)=> console.log(`battery ${percent}%`)})
    .getSerialNumber({onDataReceived: (serial)=> console.log(`serial ${serial}`)})
    .getTotalAvgPower({onDataReceived: (watts)=> console.log(`avg ${watts} watt`)})
    .send();
```

Command merging
Long config commands can be merged into one command for efficency when they are directly after each other in the buffer.

When you set sortCommands to true the commands are sorted so they can be merged without caring about the the order in which you add the commands. 

### Creating workouts

#### public commands

setProgram,setDistance,setWorkoutType, setScreenState and setConfigureWorkout are public and work fine for USB and bluetooth. 

Web bluetooth has only a small packet size of 20 bytes, so we need to split the commands to make it work on the web.

##### distance

Use the following code to set a distance and go to the workout screen: 

```ts
await performanceMonitor.newCsafeBuffer()
    .setDistance({value:3000,unit:ergometer.Unit.distanceMeter})
    .setProgram({value:ergometer.Program.Programmed})
    .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})
    .send();
```

##### Configure JustRow
```ts
    await this.performanceMonitor.newCsafeBuffer()
       .setWorkoutType({value: ergometer.WorkoutType.justRowSplits})
       .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})
       .send();
```

##### Configure 2000m/400m splits

```ts
await performanceMonitor.newCsafeBuffer()
    .setWorkoutType({value: ergometer.WorkoutType.fixedDistanceSplits})
    .setWorkoutDuration({value:2000,durationType:ergometer.WorkoutDurationType.distance})        
    .send()
await this.performanceMonitor.newCsafeBuffer()
    .setSplitDuration({value:400,durationType:ergometer.WorkoutDurationType.distance})
    .setConfigureWorkout({programmingMode:true})
    .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})        
    .send()
```

#### proprietary commands

The following examples work over Bluetooth without any extra steps. Over Bluetooth the proprietary commands are available without authentication.

Over USB (and RS485) the full proprietary command set is locked until the host authenticates. You need the 8 byte authentication password of the monitor. Each monitor has its own password, calculated from its hardware address (`getHardwareAddress`); Concept2 makes the way to calculate it available to qualified developers (contact Concept2 to request it). Keep that calculation confidential, for example on a server. Once you have the password, authenticate with two csafe buffer commands:

```ts
// 1. read the hardware address of the monitor
let hwAddress: number[] = null;
await performanceMonitor.newCsafeBuffer()
    .getHardwareAddress({ onDataReceived: (value: number[]) => hwAddress = value })
    .send();

// 2. send the hardware address together with the 8 byte password
let result: number = null;
await performanceMonitor.newCsafeBuffer()
    .setAuthenticationPassword({
        hwAddress: hwAddress.slice(0, 4),
        password: [0x00, 0x11, 0x22, 0x33, 0x44, 0x55, 0x66, 0x77],//(dummy password not a real one)
        onDataReceived: (value: number) => result = value
    })
    .send();
const authenticated = result === 1;
```

The monitor answers 1 when the password is accepted (`CSAFE_PM_SET_AUTHENPASSWORD`). After that, all the proprietary workout commands below also work over USB. A monitor locks again after it was asleep, so authenticate again after every new connection. The commands work over USB and Bluetooth; over Bluetooth the request is 19 bytes, which fits in one 20 byte packet unless byte stuffing makes it longer (then `send()` rejects with a "does not fit" error). Without authentication, USB keeps working for the public commands exactly as before.

##### Configure fixe time
 
20:00/4:00 splits, power goal of 100 watts

```ts
await this.performanceMonitor.newCsafeBuffer()
    .setWork({hour:0,minute:20,second:0})
    .setProgram({value:ergometer.Program.Programmed})
    .send();
await this.performanceMonitor.newCsafeBuffer()
    .setSplitDuration({value:400,durationType:ergometer.WorkoutDurationType.distance})
    .send();
await this.performanceMonitor.newCsafeBuffer()
    .setPower({value:100,unit:ergometer.Unit.powerWatts})
    .setProgram({value:ergometer.Program.Programmed})
    .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})
    .send();
```

##### Configure 20:00/4:00 splits

```ts
await performanceMonitor.newCsafeBuffer()
    .setWorkoutType({value: ergometer.WorkoutType.fixedTimeSplits})
    .setWorkoutDuration({value:20*60*100,durationType:ergometer.WorkoutDurationType.time})        
    .send();

await performanceMonitor.newCsafeBuffer()
    .setSplitDuration({value:4*60*100,durationType:ergometer.WorkoutDurationType.time})
    .setConfigureWorkout({programmingMode:true})
    .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})        
    .send();
```

##### Configure Fixed Time Interval 2:00/:30 rest

```ts
await performanceMonitor.newCsafeBuffer()
   .setWorkoutType({value: ergometer.WorkoutType.fixedTimeInterval})
   .setWorkoutDuration({value:2*60*100,durationType:ergometer.WorkoutDurationType.time})        
   .send();
   
await performanceMonitor.newCsafeBuffer()
   .setRestDuration({value:30})
   .setConfigureWorkout({programmingMode:true})
   .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})                
   .send();
```

##### Configure variable interval v500m/1:00r…4

Interval 1: 500m/1:00r, target pace of 1:40
Interval 2: 3:00/0:00r, target pace of 1:40

```ts
await performanceMonitor.newCsafeBuffer()
    .setWorkoutIntervalCount({value:0}) //start set workout interval #1
    .setWorkoutType({value: ergometer.WorkoutType.variableInterval})
    .setIntervalType({value: ergometer.IntervalType.distance})
    .send()

await performanceMonitor.newCsafeBuffer()
    .setWorkoutDuration({value:500,durationType:ergometer.WorkoutDurationType.distance})        
    .setRestDuration({value:60})
    .send();
    
await performanceMonitor.newCsafeBuffer()
    .setTargetPaceTime({value:(1*60+40)*100})
    .setConfigureWorkout({programmingMode:true})
    .send();

//Interval 2: 3:00/0:00r, target pace of 1:40
await performanceMonitor.newCsafeBuffer()
    .setWorkoutIntervalCount({value:1}) //start set workout interval #2
    .setIntervalType({value: ergometer.IntervalType.time})
    .send()

await performanceMonitor.newCsafeBuffer()
    .setWorkoutDuration({value:3*60*100,durationType:ergometer.WorkoutDurationType.time})        
    .setRestDuration({value:0})
    .send();

await this.performanceMonitor.newCsafeBuffer()
    .setTargetPaceTime({value:(1*60+40)*100})
    .setConfigureWorkout({programmingMode:true})
    .send();

//go to screen
await this.performanceMonitor.newCsafeBuffer()
    .setScreenState({screenType:ergometer.ScreenType.Workout,value:ergometer.ScreenValue.PrepareToRowWorkout})                
    .send();
```

# Usage for Usb

An usb device has a quicker way of finding devices but does not have all the concept2 BLE events. So the api is a bit different. The csafe part is exactly the same as for the ble device.

To create an Usb monitor:

```ts
var performanceMonitor= new ergometer.PerformanceMonitorUsb();  
```

```ts
//to find out which concept2 devices are connected
var foundDevice;
this.performanceMonitor.requestDevics().then(devices=>{
    //here a list of concept 2 devices are returned
    //you can loop the devices
    devices.forEach( (device) => {
        console.log(device.productName);
        foundDevice=device;
    })
});
//to connect to an device you can use the connectToDevice
if (foundDevice)
    performanceMonitor.connectToDevice(foundDevice);
```

to disconnect from the performance monitor call the disconnect method.

```ts
performanceMonitor.disconnect()
```

you can retreive data from the monitor by connecting to events. when you do not subscribe 
to any of the training/stroke/power curve events then the monitor will not do any csafe commands
to get data. You have to do your own csafe calls to get data.

## logEvent
returns error, info and trace messages. (same event as in the blue tooth ergometer)

## connectionStateChangedEvent
Get info on the connection state.  (same event as in the blue tooth ergometer)

```ts
performanceMonitor.connectionStateChangedEvent.sub(this,(oldState,newState)=>{
    console.log("new connection state="+newState.toString());       
});
```

## strokeStateEvent
Using this event you can see if the rower is doing is rowing and you can see in which phase he is.

```ts
performanceMonitor.strokeStateEvent.sub(this,(oldState : ergometer.StrokeState,newState : ergometer.StrokeState)=>{
    console.log("New state:"+newState.toString());
})
```

## trainingDataEvent
Information on the selected training and the state of the training.

```ts
performanceMonitor.trainingDataEvent.sub(this,(data :ergometer.TrainingData)=>{
    console.log("training data :"+JSON.stringify(data,null,"  "));
});
```

## strokeDataEvent
Data on the last stroke.

```ts
performanceMonitor.strokeDataEvent.sub(this,(data: ergometer.StrokeData)=>{
    console.log("stroke data:"+JSON.stringify(data,null,"  "));
});
```

## powerCurveEvent
The power curve. When you connect to this event the data will be retreived. (same event as in the blue tooth ergometer)

```ts
performanceMonitor.powerCurveEvent.sub(this,(data : number[])=>{
    console.log("stroke data:"+JSON.stringify(data,null,"  "));
})
```

## csafe comnunication

Csafe communication is done the same way as the ble commnunication.
See the csafe paragraph of the previous chapter how to do csafe commands.

```ts
this.performanceMonitor.newCsafeBuffer()
```

# heart rate

When the end user has an PM5 he will normally connect a heart rate device to the concept2 performance monitor and the
```ts
  performanceMonitor.heartRateBeltInformationEvent.sub(this,(data : ergometer.HeartRateBeltInformation)=>{
    //do some thing with the data
  });
```
device will send the heart rate to ergometerjs. However older devices like the PM3 do not have heart rate support. For
this I have included a class HeartRateMonitorBle which can directly to a blue tooth heart rate device. 

HeartRateMonitorBle makes use of the same driver infra structure as the ergometer PerformanceMonitorBle class. The inter face of the heart rate monitor is similar to the blue tooth class the main difference is that this class has a heartRateDataEvent for reading the heart rate.

To start the connection first start scanning for a device,                                                           
you should call when the cordova deviceready event is called (or later)  
                                           
```ts
var heartRateMonitor=new ergometer.HeartRateMonitorBle();
heartRateMonitor.startScan((device : ergometer.HeartRateDeviceInfo) : boolean => {                                        
  //return true when you want to connect to the device                                                            
   return device.name=='My device name';                                                                         
});  
```
                                                                                                                 
to connect at at a later time 
                                                                                     
```ts
heartRateMonitor.connectToDevice('my device name');
```
                                                           
the devices which where found during the scan are collected in
                                                     
```ts
heartRateMonitor.devices   
```
                                                                                        
when you connect to a device the scan is stopped, when you want to stop the scan earlier you need to call 
         
```ts
heartRateMonitor.stopScan()
```

To disconnect call

```ts
heartRateMonitor.disconnect()
```
to receive the heart rate information you have to subscribe to the heartRateDataEvent event

```ts
heartRateMonitor.heartRateDataEvent.sub(this,this.hearRateData);
```

An demo of the api is in included in the electron usb debug example.
         
# Examples
            

## Electron

Use this when you want tow write a desktop app using html 5. ErgometerJS can connect
using noble to an PM5 device or using.

[demos/simple_electron](demos/simple_electron/README.md)                 


## Record an replay

Record and replay the bluetooth communication. Handy for debugging without
 having to row on an ergometer. This demo is written using electron, this makes it ideal for
 debugging the communication because you can do not need to place it on a phone to make it worrk.
 
[demos/recording](demos/recording/README.md)                 
                 
## Ionic 2

Popular GUI frame work for writing hml5 apps for mobile apps. Since it is html 5
the app is re-usable in web or electron.

[demos/ionic_test](demos/ionic_test/README.md)

## React native

Write mobile apps using native components in react using javascript.

Know problem: the used blue tooth library does not (yet?) support direct reading and writing to characteristics.
due to this the csafe commands and the power curve do not work.

[demos/react_native](demos/react_native/README.md)

## Web bluetooth
This is for web application. Directy access the ergometer from the webbrowser. This feature
is at the point of writing only works in the latest chrome on a mac and linux.

[demos/webbluetooth](demos/webbluetooth/README.md)

## Node/electron Usb (hid device)

An example how to connect to an older PM3-4 monitor using usb. Blue tooth native library is not installed, but it can still make use of blue tooth using chrome web ble in electron.

[demos/usb_electron](demos/usb_electron/README.md)

Version with the source map of ergometer.js, so you can debug the typescript source of the library.

[demos/usb_electron_debug](demos/usb_electron_debug/README.md)


## Web hid example

With this you can connect using usb to your pm5 directly from chromium based browsers. 

https://github.com/robatwilliams/awesome-webhid#status

[demos/web_usb_debug](demos/web_usb_debug/README.md)

## cordova usb example (includes ble heart rate samle).

for cordova I have created an usb hid plugin which needs to be installed

  https://github.com/tijmenvangulik/cordova-usb-hid

The demo includes ergometer.js with its source map, so you can debug the typescript source of the library.

This sample also includes an example how to connect to an heart rate device directly using the HeartRateMonitorBle class. This is usefull for connecting to a PM3 device which does not have heart rate support.

[demos/usb_cordova_debug](demos/usb_cordova_debug/ReadMe.md)

# cordova ble example

Blue tooth example using cordova for mobile platforms.

[demos/ble_cordova_debug](demos/ble_cordova_debug/README.md)
