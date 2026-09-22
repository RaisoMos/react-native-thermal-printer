"use strict";

import { NativeEventEmitter, NativeModules } from 'react-native';
import { NativePrinter } from "../native/index.js";
import { EVENT_BLUETOOTH_NOT_SUPPORT, EVENT_DEVICE_DISCOVER_DONE } from "./types.js";

// For events only - will be refactored later
const eventEmitter = new NativeEventEmitter(NativeModules.RNThermalPrinter);

// Both native sides (Android's BluetoothDiscovery.scanDevices / iOS's
// BluetoothDiscovery.scanDevices) only ever resolve the bridge promise with
// { success, error? } — the real paired/found lists are emitted later via
// EVENT_DEVICE_DISCOVER_DONE once discovery finishes (~12s on Android).
// Android's own discovery process self-terminates and always fires
// EVENT_DEVICE_DISCOVER_DONE, but this timeout is a safety net in case a
// ROM/OS variant doesn't.
const DISCOVERY_TIMEOUT_MS = 15000;

/**
 * Scan for Bluetooth devices (compatible with react-native-bluetooth-escpos-printer)
 * Starts native discovery and resolves once it actually has paired/found
 * devices to report.
 */
export async function scanDevices() {
  return new Promise((resolve, reject) => {
    let settled = false;
    const subscriptions = [];
    const cleanup = () => {
      clearTimeout(timeoutId);
      subscriptions.forEach(subscription => subscription.remove());
    };
    const finish = result => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(result);
    };
    const fail = error => {
      if (settled) return;
      settled = true;
      cleanup();
      reject(error instanceof Error ? error : new Error(String(error)));
    };
    const timeoutId = setTimeout(() => finish({
      paired: [],
      found: []
    }), DISCOVERY_TIMEOUT_MS);
    subscriptions.push(addDiscoveryEventListener(EVENT_BLUETOOTH_NOT_SUPPORT, () => {
      fail(new Error('Bluetooth not supported'));
    }), addDiscoveryEventListener(EVENT_DEVICE_DISCOVER_DONE, data => {
      finish({
        paired: data.paired ? JSON.parse(data.paired) : [],
        found: data.found ? JSON.parse(data.found) : []
      });
    }));

    // Kick off native discovery. Native only tells us here whether discovery
    // *started* — the actual device lists arrive via the events above.
    NativePrinter.scanBluetoothDevices().then(started => {
      const result = started;
      if (result?.success === false) {
        fail(new Error(result.error || 'Failed to start Bluetooth discovery'));
      }
    }).catch(fail);
  });
}

/**
 * Stop scanning for Bluetooth devices
 */
export async function stopScanDevices() {
  return NativePrinter.stopScanDevices();
}

/**
 * Add event listener for Bluetooth events with type safety
 */
export function addDiscoveryEventListener(event, listener) {
  return eventEmitter.addListener(event, listener);
}

/**
 * Remove event listener
 */
export function removeDiscoveryEventListener(subscription) {
  subscription.remove();
}
//# sourceMappingURL=bluetooth.js.map