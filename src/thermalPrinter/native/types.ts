/**
 * Native Bridge Types
 * Type definitions for communication with native modules
 */
import type {TestConnectionResult} from '../connection'
import type {ScanResult} from '../discovery'
import type {NativeImagePrintOptions, NativePrintOptions, NativePrintResult} from '../printing'

export interface INativeModule {
  // Discovery APIs
  scanBluetoothDevices(): Promise<ScanResult>
  stopScanDevices(): Promise<boolean>
  // Connection APIs
  testConnection(address: string): Promise<TestConnectionResult>
  // Printing APIs
  printRaw(address: string, data: number[], options?: NativePrintOptions): Promise<NativePrintResult>
  printImage(address: string, imagePath: string, options?: NativeImagePrintOptions): Promise<NativePrintResult>
  disconnect(address?: string): Promise<void>
}
