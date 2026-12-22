/**
 * Demo of Concept 2 ergometer Performance Monitor
 *
 * This will will work with the PM5
 *
 * This unit contains some demo code which can both run on electron and cordova
 *
 * Created by tijmen on 01-06-15.
 * License:
 *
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
import * as ergometer from "../../../api/typescript/ergometer/index.js";
import { CsafeTests } from "../../shared/csafeTests.js";

export class Demo {

    private _performanceMonitor : ergometer.PerformanceMonitorBle;
    public get performanceMonitor(): ergometer.PerformanceMonitorBle {
        return this._performanceMonitor;
    }

    /**
     * Print debug info to console and application UI.
     */
    public showInfo(info : string)
    {
        $("#info").text(info);
    }

    public showData(data : string)
    {
        $("#data").text($("#data").text()+data);
        console.debug(data);
    }

    protected initialize() {
        this._performanceMonitor= new ergometer.PerformanceMonitorBle();
        //this.performanceMonitor.multiplex=true; //needed for some older android devices which limited device capablity. This must be set before ting
        //this.performanceMonitor.logLevel=ergometer.LogLevel.trace; //by default it is error, for more debug info  change the level
        this.performanceMonitor.logEvent.sub(this,this.onLog);
        this.performanceMonitor.connectionStateChangedEvent.sub(this,this.onConnectionStateChanged);
        //connect to the rowing
        this.performanceMonitor.rowingGeneralStatusEvent.sub(this,this.onRowingGeneralStatus);
        this.performanceMonitor.rowingAdditionalStatus1Event.sub(this,this.onRowingAdditionalStatus1);
        this.performanceMonitor.rowingAdditionalStatus2Event.sub(this,this.onRowingAdditionalStatus2);
        this.performanceMonitor.rowingStrokeDataEvent.sub(this,this.onRowingStrokeData);
        this.performanceMonitor.rowingAdditionalStrokeDataEvent.sub(this,this.onRowingAdditionalStrokeData);
        this.performanceMonitor.rowingSplitIntervalDataEvent.sub(this,this.onRowingSplitIntervalData);
        this.performanceMonitor.rowingAdditionalSplitIntervalDataEvent.sub(this,this.onRowingAdditionalSplitIntervalData);
        this.performanceMonitor.workoutSummaryDataEvent.sub(this,this.onWorkoutSummaryData);
        this.performanceMonitor.additionalWorkoutSummaryDataEvent.sub(this,this.onAdditionalWorkoutSummaryData);
        this.performanceMonitor.heartRateBeltInformationEvent.sub(this,this.onHeartRateBeltInformation);
        this.performanceMonitor.additionalWorkoutSummaryData2Event.sub(this,this.onAdditionalWorkoutSummaryData2);
        this.performanceMonitor.powerCurveEvent.sub(this,this.onPowerCurve);

        //the force curve can come from csafe or from the force curve characteristic, it can be switched while connected
        $("#powerCurveSource").val(String(this.performanceMonitor.powerCurveSource));
        $("#powerCurveSource").change(()=>{
            this.performanceMonitor.powerCurveSource=parseInt($("#powerCurveSource").val() as string);
        });
        $("#StartScan").click(()=>{
            this.startScan()
        });
        if (!ergometer.ble.hasWebBlueTooth()) {
            $('#info').text("Your browser does not support web blue tooth or web blue tooth is not enabled.")
            $("#StartScan").hide();
        }

        //csafe command tests, shared with the web usb debug demo (see demos/shared/csafeTests.ts)
        this._tests=new CsafeTests(this.performanceMonitor,(text)=>this.showCsafe(text),true);
        $("#authenticate").click(()=>this.authenticate());
        $("#testPublic").click(()=>this._tests.publicCommands());
        $("#testMonitorInfo").click(()=>this._tests.monitorInfo());
        $("#testWorkoutData").click(()=>this._tests.workoutData());
        $("#testUsersHeartRate").click(()=>this._tests.usersHeartRate());
        $("#testMerged").click(()=>this._tests.merged());
        $("#testProprietaryWorkout").click(()=>this._tests.proprietaryWorkout());
        $("#testSetDateTime").click(()=>this._tests.setDateTime());
        $("#testDisplayString").click(()=>this._tests.displayString(String($("#displayText").val())));
        $("#testMainScreen").click(()=>this._tests.mainScreen());
        $("#testLedOn").click(()=>this._tests.ledBacklight(true));
        $("#testLedOff").click(()=>this._tests.ledBacklight(false));
        $("#testTooBig").click(()=>this._tests.tooBigForBluetooth());
        $("#clearCsafe").click(()=>$("#csafe").empty());
        $("#trace").change(()=>{
            this.performanceMonitor.logLevel=$("#trace").is(":checked")?ergometer.LogLevel.trace:ergometer.LogLevel.error;
        });
    }

    private _tests : CsafeTests;

    public authenticate() {
        //uses the csafe buffer commands getHardwareAddress and setAuthenticationPassword (see demos/shared/csafeTests.ts)
        this._tests.authenticate(String($("#authPassword").val()||"").trim());
    }

    /** csafe test results, newest on top */
    public showCsafe(text : string) {
        $("#csafe").prepend($("<div/>").text(text));
        console.debug(text);
    }

    public onLog(info : string,logLevel : ergometer.LogLevel)
    {   //while tracing show the log next to the csafe test results
        if (this.performanceMonitor.logLevel==ergometer.LogLevel.trace)
            this.showCsafe(info);
        else this.showData(info);
    }

    protected onRowingGeneralStatus(data : ergometer.RowingGeneralStatus) {
        this.showData('RowingGeneralStatus:'+JSON.stringify(data));

    }
    protected onRowingAdditionalStatus1(data : ergometer.RowingAdditionalStatus1) {
        this.showData('RowingAdditionalStatus1:'+JSON.stringify(data));
    }
    protected onRowingAdditionalStatus2(data : ergometer.RowingAdditionalStatus2) {
        this.showData('RowingAdditionalStatus2:'+JSON.stringify(data));
    }
    protected onRowingStrokeData(data : ergometer.RowingStrokeData) {
        this.showData('RowingStrokeData:'+JSON.stringify(data));
    }
    protected onRowingAdditionalStrokeData(data : ergometer.RowingAdditionalStrokeData) {
        this.showData('RowingAdditionalStrokeData:'+JSON.stringify(data));
    }
    protected onRowingSplitIntervalData(data : ergometer.RowingSplitIntervalData) {
        this.showData('RowingSplitIntervalData:'+JSON.stringify(data));
    }
    protected onRowingAdditionalSplitIntervalData(data : ergometer.RowingAdditionalSplitIntervalData) {
        this.showData('RowingAdditionalSplitIntervalData:'+JSON.stringify(data));
    }
    //
    protected onWorkoutSummaryData(data : ergometer.WorkoutSummaryData) {
        this.showData('WorkoutSummaryData'+JSON.stringify(data));
    }
    protected onAdditionalWorkoutSummaryData(data : ergometer.AdditionalWorkoutSummaryData) {
        this.showData('AdditionalWorkoutSummaryData'+JSON.stringify(data));
    }
    protected onAdditionalWorkoutSummaryData2(data : ergometer.AdditionalWorkoutSummaryData2) {
        this.showData('AdditionalWorkoutSummaryData2:'+JSON.stringify(data));
    }

    protected onHeartRateBeltInformation(data : ergometer.HeartRateBeltInformation) {
        this.showData('HeartRateBeltInformation:'+JSON.stringify(data));
    }

    protected onConnectionStateChanged(oldState : ergometer.MonitorConnectionState, newState : ergometer.MonitorConnectionState) {

        if (newState==ergometer.MonitorConnectionState.readyForCommunication) {
            //this.performanceMonitor.sampleRate=SampleRate.rate250ms;
            this.showData(JSON.stringify( this._performanceMonitor.deviceInfo));

            //send two commands and show the results in a jquery way


            this.performanceMonitor.newCsafeBuffer()
                .getStrokeState({
                    onDataReceived: (strokeState : ergometer.StrokeState) =>{
                        this.showData(`stroke state: ${strokeState}`);
                    }
                })
                .getVersion({
                    onDataReceived: (version : ergometer.csafe.IVersion)=> {
                        this.showData(`Version hardware ${version.HardwareVersion} software:${version.FirmwareVersion}`);
                    }
                })
                .setProgram({value:ergometer.Program.StandardList1})
                .send()
                .then(()=>{  //send returns a promise
                    console.log("send done, you can send th next")
                }   );
        }
    }
    protected onPowerCurve(curve : number[]) {
        var source=this.performanceMonitor.powerCurveSourceInUse==ergometer.PowerCurveSource.ble?"bluetooth":"csafe";
        this.showData("Curve from "+source+" ("+curve.length+" points): "+JSON.stringify(curve));
    }


    constructor() {
        this.initialize();


    }

    public startScan() {
        this.performanceMonitor.startScan((device : ergometer.DeviceInfo) => {
            //in web blue tooth the device selection is done by the user
            //just return true to to accept the user selection
            return true;
        });

    }
    public pageLoaded() {

    }
}
