"use strict";
/**
 *
 * Created by tijmen on 01-06-15.
 *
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.Event = exports.PubSub = void 0;
class PubSub {
    constructor() {
        this.registry = {};
    }
    pub(name, ...args) {
        if (!this.registry[name])
            return;
        this.registry[name].forEach((x) => {
            try {
                x.func.apply(x.object, args);
            }
            catch (e) {
                console.log(e);
            }
        });
    }
    pubASync(name, ...args) {
        if (!this.registry[name])
            return;
        this.registry[name].forEach((x) => {
            setTimeout(function () { x.func.apply(x.object, args); }, 0);
        });
    }
    sub(applyObject, name, fn) {
        var evnt = this.registry[name];
        var newItem = { object: applyObject, func: fn };
        if (!evnt) {
            this.registry[name] = [newItem];
        }
        else {
            //never subscribe the same function twice
            var funcExists = false;
            evnt.forEach(function (item) { if (item.func == fn)
                funcExists = true; });
            if (!funcExists)
                evnt.push(newItem);
        }
        this.pub("subscribed", name, this.subscribeCount(name));
    }
    unsub(name, fn) {
        var evnt = this.registry[name];
        if (evnt) {
            //remove the function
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
}
exports.PubSub = PubSub;
//new style event using generics
class Event {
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
            }
            catch (e) {
                console.error(e); //one failing subscriber should not stop the others or the caller
            }
        });
    }
    get pub() {
        var pubsub = this;
        var func = (...args) => {
            pubsub.doPub(args);
        };
        return func;
    }
    get pubAsync() {
        var pubsub = this;
        var func = (...args) => {
            setTimeout(() => {
                pubsub.doPub(args);
            });
        };
        return func;
    }
    get count() {
        return this._subscribed.length;
    }
    registerChangedEvent(func) {
        this._subScriptionChangedEvent = func;
    }
}
exports.Event = Event;
