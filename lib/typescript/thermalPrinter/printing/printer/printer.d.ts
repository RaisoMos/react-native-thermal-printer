/**
 * Thermal Printer - Simplified API
 * Single entry point for all printing operations
 */
import type { MultiPrinterResult, PrintJob } from './types';
/**
 * Main print function - single entry point for all printing
 * Routes to appropriate handler based on printers and documents count
 * Always returns MultiPrinterResult for consistent result parsing
 */
export declare function printReceipt(job: PrintJob): Promise<MultiPrinterResult>;
//# sourceMappingURL=printer.d.ts.map