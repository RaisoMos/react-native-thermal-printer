/**
 * Unified Error System for Thermal Printer
 * Standardized error codes and messages across all platforms
 */
export declare enum PrintErrorCode {
    DEVICE_NOT_FOUND = "E1001",// Device/printer not found
    CONNECTION_TIMEOUT = "E1002",// Connection attempt timed out
    CONNECTION_REFUSED = "E1003",// Connection refused by printer
    CONNECTION_FAILED = "E1004",// Connection failed (other reasons)
    BLUETOOTH_DISABLED = "E2001",// Bluetooth is disabled
    BLUETOOTH_NOT_PAIRED = "E2002",// Device not paired
    BLUETOOTH_PERMISSION = "E2003",// Missing Bluetooth permission
    BLUETOOTH_NOT_SUPPORTED = "E2004",// Bluetooth not supported on device
    NETWORK_UNREACHABLE = "E3001",// Network is unreachable
    INVALID_IP_ADDRESS = "E3002",// Invalid IP address format
    PORT_UNAVAILABLE = "E3003",// Port is not available
    INVALID_HOST = "E3004",// Cannot resolve hostname
    SEND_FAILED = "E4001",// Failed to send data to printer
    PRINTER_OFFLINE = "E4002",// Printer is offline
    PAPER_OUT = "E4003",// Printer is out of paper
    COVER_OPEN = "E4004",// Printer cover is open
    PRINT_HEAD_ERROR = "E4005",// Print head error
    INVALID_ADDRESS = "E5001",// Invalid address format
    INVALID_DATA = "E5002",// Invalid data format
    ENCODING_ERROR = "E5003",// Text encoding error
    IMAGE_DECODE_ERROR = "E5004",// Failed to decode image
    NO_PRINTERS = "E9001",// No printers specified
    NO_DOCUMENTS = "E9002",// No documents to print
    NATIVE_MODULE_ERROR = "E9003",// Native module error
    UNKNOWN_ERROR = "E9999"
}
export declare const ErrorMessages: Record<PrintErrorCode, string>;
export type ErrorStep = 'connect' | 'send' | 'disconnect' | 'test' | 'unknown';
export declare class PrintError extends Error {
    readonly code: PrintErrorCode;
    readonly step?: ErrorStep;
    readonly retryable: boolean;
    readonly suggestion?: string;
    readonly originalError?: Error | unknown;
    constructor(code: PrintErrorCode, message?: string, options?: {
        step?: ErrorStep;
        retryable?: boolean;
        suggestion?: string;
        originalError?: Error | unknown;
    });
    private isRetryable;
    private getSuggestion;
    toJSON(): {
        code: PrintErrorCode;
        message: string;
        step: ErrorStep | undefined;
        retryable: boolean;
        suggestion: string | undefined;
    };
}
export declare const PrintErrors: {
    fromNativeResult: (result: {
        success: boolean;
        error?: any;
    }) => PrintError;
    deviceNotFound: (address: string, step?: ErrorStep) => PrintError;
    connectionTimeout: (address: string, timeoutMs: number, step?: ErrorStep) => PrintError;
    connectionRefused: (address: string, step?: ErrorStep) => PrintError;
    connectionFailed: (address: string, reason?: string, step?: ErrorStep) => PrintError;
    bluetoothDisabled: () => PrintError;
    bluetoothNotPaired: (address: string) => PrintError;
    bluetoothPermission: () => PrintError;
    networkUnreachable: (host: string) => PrintError;
    invalidIpAddress: (ip: string) => PrintError;
    sendFailed: (address: string, reason?: string) => PrintError;
    printerOffline: (address: string) => PrintError;
    paperOut: (address: string) => PrintError;
    invalidAddress: (address: string) => PrintError;
    invalidData: (reason: string) => PrintError;
    invalidConfig: (reason: string) => PrintError;
    noPrinters: () => PrintError;
    noDocuments: () => PrintError;
    nativeError: (operation: string, error?: Error) => PrintError;
    unknown: (error: unknown) => PrintError;
};
export declare function parseNativeError(nativeError: any, address?: string): PrintError;
export { parseNativeError as normalizeError };
//# sourceMappingURL=errors.d.ts.map