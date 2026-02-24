/**
 * Printer types
 * Type definitions for printer operations
 */
import type { EncodingType, Node } from '../compiler';
import type { PrintError } from '../shared';
/**
 * Printer configuration for each printer
 */
export interface PrinterConfig {
    address: string;
    copies?: number;
    delayBetweenCopies?: number;
    options?: PrinterOptions;
}
/**
 * Printer-specific options
 */
export interface PrinterOptions {
    encoding?: EncodingType;
    codepage?: number;
    paperWidthMm?: number;
    marginMm?: number;
    lineSpacing?: number;
    printerType?: 'receipt' | 'label';
    labelHeightMm?: number;
    labelGapMm?: number;
    disableCutPaper?: boolean;
    keepAlive?: boolean;
}
/**
 * Main print job configuration
 */
export interface PrintJob {
    printers: PrinterConfig[];
    documents: Node[][];
    options?: JobOptions;
}
/**
 * Job-level options
 */
export interface JobOptions {
    concurrent?: boolean;
    continueOnError?: boolean;
    onJobComplete?: (address: string, success: boolean, error?: PrintError) => void;
    onProgress?: (completed: number, total: number) => void;
}
/**
 * Native print result with detailed error info
 */
export interface NativePrintResult {
    success: boolean;
    error?: {
        code: string;
        message: string;
        step?: 'connect' | 'send' | 'disconnect' | 'test' | 'unknown';
        retryable?: boolean;
        suggestion?: string;
    };
}
/**
 * Print result for single operations
 */
export interface PrintResult {
    success: boolean;
    error?: PrintError;
}
/**
 * Native print options
 */
export interface NativePrintOptions {
    keepAlive?: boolean;
    timeout?: number;
}
/**
 * Native image print options (internal - passed to native bridge)
 * Extends ImageOptions (which already extends NativePrintOptions)
 */
export interface NativeImagePrintOptions extends ImageOptions {
    paperWidthMm?: number;
    alignNum?: number;
}
/**
 * Image options (public API - used for both document nodes and direct print)
 * Replaces ImageNodeOptions from compiler/types.ts
 */
export interface ImageOptions extends NativePrintOptions {
    widthPx?: number;
    align?: 'left' | 'center' | 'right';
    marginMm?: number;
    isCutPaper?: boolean;
}
/**
 * Multi-printer result
 */
export interface MultiPrinterResult {
    success: boolean;
    results: Map<string, PrinterResult>;
    totalDuration: number;
}
/**
 * Individual printer result
 */
export interface PrinterResult {
    success: boolean;
    error?: PrintError;
    duration?: number;
}
//# sourceMappingURL=types.d.ts.map