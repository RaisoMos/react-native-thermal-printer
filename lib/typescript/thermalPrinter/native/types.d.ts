/**
 * Native Bridge Types
 * Type definitions for communication with native modules
 */
import type { TestConnectionResult } from '../connection';
import type { ScanResult } from '../discovery';
import type { NativeImagePrintOptions, NativePrintOptions, NativePrintResult } from '../printing';
export interface INativeModule {
    scanBluetoothDevices(): Promise<ScanResult>;
    stopScanDevices(): Promise<boolean>;
    testConnection(address: string): Promise<TestConnectionResult>;
    printRaw(address: string, data: number[], options?: NativePrintOptions): Promise<NativePrintResult>;
    printImage(address: string, imagePath: string, options?: NativeImagePrintOptions): Promise<NativePrintResult>;
    disconnect(address?: string): Promise<void>;
}
//# sourceMappingURL=types.d.ts.map