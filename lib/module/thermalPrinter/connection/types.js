"use strict";

// SPDX-License-Identifier: MIT

/**
 * Connection types, errors, and events
 * Centralized type definitions for connection operations
 */

// ============================================
// Connection Events
// ============================================

// Connection event constants
export const EVENT_CONNECTION_STATE_CHANGED = 'EVENT_CONNECTION_STATE_CHANGED';

// Connection event type

// Connection state type

// Event payload interfaces

// ============================================
// Connection Errors
// ============================================

/**
 * Connection error codes - matches native error codes
 */
export let ConnectionErrorCode = /*#__PURE__*/function (ConnectionErrorCode) {
  ConnectionErrorCode["BLUETOOTH_NOT_ENABLED"] = "BLUETOOTH_NOT_ENABLED";
  ConnectionErrorCode["BLUETOOTH_NOT_SUPPORTED"] = "BLUETOOTH_NOT_SUPPORTED";
  ConnectionErrorCode["DEVICE_NOT_FOUND"] = "DEVICE_NOT_FOUND";
  ConnectionErrorCode["DEVICE_BUSY"] = "DEVICE_BUSY";
  ConnectionErrorCode["CONNECTION_FAILED"] = "CONNECTION_FAILED";
  ConnectionErrorCode["CONNECTION_LOST"] = "CONNECTION_LOST";
  ConnectionErrorCode["WRITE_FAILED"] = "WRITE_FAILED";
  ConnectionErrorCode["PERMISSION_DENIED"] = "PERMISSION_DENIED";
  ConnectionErrorCode["TIMEOUT"] = "TIMEOUT";
  ConnectionErrorCode["INVALID_ADDRESS"] = "INVALID_ADDRESS";
  ConnectionErrorCode["UNSUPPORTED_DEVICE"] = "UNSUPPORTED_DEVICE";
  ConnectionErrorCode["NETWORK_ERROR"] = "NETWORK_ERROR";
  return ConnectionErrorCode;
}({});

/**
 * Connection error class
 */
export class ConnectionError extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = 'ConnectionError';

    // Maintains proper stack trace for where error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, ConnectionError);
    }
  }

  /**
   * Helper to create error from native error object
   */
  static fromNative(error) {
    // Extract error code from native error
    const nativeCode = error.userInfo?.code || error.code || 'CONNECTION_FAILED';

    // Map to ConnectionErrorCode
    const code = Object.values(ConnectionErrorCode).includes(nativeCode) ? nativeCode : ConnectionErrorCode.CONNECTION_FAILED;

    // Extract message
    const message = error.userInfo?.message || error.message || 'Connection failed';
    return new ConnectionError(code, message);
  }
}

// ============================================
// Connection Types
// ============================================

/**
 * Test connection result
 */
//# sourceMappingURL=types.js.map