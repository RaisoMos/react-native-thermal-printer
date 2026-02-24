"use strict";

import { NativeEventEmitter, NativeModules } from 'react-native';
const {
  BluetoothStateManager: NativeBluetoothStateManager
} = NativeModules;
const bluetoothEventEmitter = new NativeEventEmitter(NativeBluetoothStateManager);
export const BluetoothStateManager = {
  getState: () => NativeBluetoothStateManager.getState(),
  enable: () => NativeBluetoothStateManager.requestToEnable(),
  onStateChange: callback => {
    // Get initial state
    NativeBluetoothStateManager.getState().then(currentState => {
      callback(currentState);
    }).catch(error => {
      console.error('[JS] BluetoothStateManager.subscribe - ERROR: Failed to get current state:', error);
    });

    // Add event listener
    const subscription = bluetoothEventEmitter.addListener('BluetoothStateChanged', callback);

    // Return cleanup function
    return () => {
      subscription.remove();
    };
  }
};
//# sourceMappingURL=index.js.map