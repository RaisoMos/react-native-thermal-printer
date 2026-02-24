/**
 * ESC/POS Document Compiler
 * Converts high-level document nodes into raw ESC/POS byte commands for thermal printers
 */
import type { PrinterOptions } from '../../printer';
import type { Node } from '../types';
/**
 * Compile document nodes to ESC/POS byte commands
 * @param nodes Array of document nodes to compile
 * @param options Printer options with settings (marginMm should be set by caller)
 * @returns Raw ESC/POS command bytes ready for printing
 */
export declare function compileDocument(nodes: Node[], options?: PrinterOptions): Uint8Array;
//# sourceMappingURL=compile.d.ts.map