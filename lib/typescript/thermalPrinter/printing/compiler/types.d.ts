/**
 * Compiler Types
 * Type definitions for document compilation and ESC/POS protocol
 */
import { ImageOptions } from '../printer';
/**
 * Document Node Types
 * High-level document structure for thermal printing
 */
export type Node = TextNode | LineNode | QRNode | BarcodeNode | ImageNode | FeedNode | CutNode | RawNode | ColumnsNode | TableNode | SpacerNode;
export interface TextNode {
    type: 'text';
    content: string;
    style?: TextStyle;
}
export interface TextStyle {
    align?: PrintAlignment;
    font?: PrintFont;
    size?: PrintSize;
    bold?: boolean;
    underline?: boolean;
    doubleStrike?: boolean;
    reverse?: boolean;
    /** Alias for reverse: white text on black background */
    reverseColor?: boolean;
    strikethrough?: boolean;
    wrap?: boolean;
    maxWidth?: number;
    marginLeft?: number;
    marginRight?: number;
}
export interface LineNode {
    type: 'line';
    style?: 'solid' | 'dashed' | 'double' | 'equals';
    character?: string;
    widthChars?: number;
    marginLeft?: number;
    marginRight?: number;
}
export interface QRNode {
    type: 'qr';
    content: string;
    size?: number;
    errorLevel?: 'L' | 'M' | 'Q' | 'H';
    align?: PrintAlignment;
    marginLeft?: number;
    marginRight?: number;
}
export interface BarcodeNode {
    type: 'barcode';
    content: string;
    format?: 'CODE39' | 'CODE128' | 'EAN13' | 'EAN8' | 'UPC_A';
    heightPx?: number;
    widthPx?: number;
    textPosition?: 'none' | 'above' | 'below' | 'both';
    align?: PrintAlignment;
    marginLeft?: number;
    marginRight?: number;
}
export interface ImageNode {
    type: 'image';
    imagePath: string;
    options?: ImageOptions;
}
export interface FeedNode {
    type: 'feed';
    lines?: number;
}
export interface CutNode {
    type: 'cut';
    partial?: boolean;
    forceCut?: boolean;
}
export interface RawNode {
    type: 'raw';
    data: number[];
}
/**
 * Columns Node for multi-column layout
 */
export interface ColumnsNode {
    type: 'columns';
    columns: ColumnData[];
    separator?: string;
    style?: TextStyle;
}
export interface ColumnData {
    content: string;
    width?: number;
    align?: PrintAlignment;
    style?: TextStyle;
}
/**
 * Border style types for table
 */
export type BorderStyle = 'none' | 'solid' | 'dashed' | 'double';
export type BorderCharSet = 'ascii' | 'utf8';
/**
 * Table border configuration
 */
export interface TableBorderConfig {
    top?: boolean | BorderStyle;
    bottom?: boolean | BorderStyle;
    header?: boolean | BorderStyle;
    between?: boolean | BorderStyle;
    left?: boolean | BorderStyle;
    right?: boolean | BorderStyle;
    columns?: boolean | BorderStyle;
}
/**
 * Custom border characters (for box drawing)
 */
export interface TableBorderChars {
    horizontal?: string;
    vertical?: string;
    topLeft?: string;
    topRight?: string;
    topJunction?: string;
    leftJunction?: string;
    rightJunction?: string;
    cross?: string;
    bottomLeft?: string;
    bottomRight?: string;
    bottomJunction?: string;
}
/**
 * Table Cell - can be simple string or rich object with styling
 *
 * IMPORTANT: Per-cell style has limitations due to ESC/POS hardware:
 * - Font and size apply to the ENTIRE ROW (uses first cell's font/size)
 * - Bold, underline, reverse can vary per-cell (future enhancement)
 * - For different font/size per cell, use multiple text nodes instead of table
 */
export type TableCell = string | {
    text: string;
    strikethrough?: string;
    style?: TextStyle;
};
/**
 * Table Node for structured data (for product lists, reports)
 */
export interface TableNode {
    type: 'table';
    headers?: TableCell[];
    rows: TableCell[][];
    columnWidths?: number[];
    alignments?: PrintAlignment[];
    border?: TableBorderConfig;
    borderCharSet?: BorderCharSet;
    borderChars?: TableBorderChars;
    wrapCells?: boolean;
    headerStyle?: TextStyle;
    cellStyle?: TextStyle;
    marginLeft?: number;
    marginRight?: number;
}
/**
 * Spacer Node for dynamic spacing
 */
export interface SpacerNode {
    type: 'spacer';
    height?: number;
    fill?: string;
}
export type PrintAlignment = 'left' | 'center' | 'right';
export type PrintFont = 'A' | 'B';
/**
 * Print size - controls character size (uniform or width x height multiplier)
 *
 * Maps to ESC/POS GS ! command (1x1 to 8x8)
 *
 * - Number (1-8): uniform scaling, e.g. 2 = 2x2
 * - Tuple [width, height]: asymmetric scaling, e.g. [1, 2] = 1x width, 2x height
 *
 * Examples:
 * - size: 2        → 2x2 (double width and height)
 * - size: [1, 2]   → 1x2 (normal width, double height)
 * - size: [2, 1]   → 2x1 (double width, normal height)
 * - size: "1,2" or "1x2" → parsed as [1, 2] (useful when API sends string)
 */
export type PrintSize = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | [number, number] | string;
/**
 * Compilation Context
 * Runtime context for document compilation
 */
export interface CompileContext {
    paperWidthMm: number;
    paperWidthChars: number;
    encoding: EncodingType;
    codepage?: number;
    marginMm: number;
    lineSpacing: number;
    currentFont: PrintFont;
    printerType?: 'receipt' | 'label';
    labelGapMm?: number;
    labelHeightMm?: number;
    disableCutPaper?: boolean;
}
/**
 * Encoding types: UTF-8 (default) or ASCII (removes Vietnamese tones)
 */
export type EncodingType = 'utf8' | 'ascii';
//# sourceMappingURL=types.d.ts.map