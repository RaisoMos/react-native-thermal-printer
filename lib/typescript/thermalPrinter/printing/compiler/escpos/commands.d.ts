/**
 * Thermal printer commands
 * Create ESC/POS commands for thermal printers
 */
/**
 * Initialize printer
 * Reset printer to default settings
 */
export declare function init(): Uint8Array;
/**
 * Set print area width with margins subtracted
 * IMPORTANT: GS W command expects width in DOTS, not characters!
 * Use with setLeftMargin() to create symmetric margins
 * @param paperWidthMm - Paper width in millimeters (any value, common: 32, 40, 50, 58, 60, 80)
 * @param marginMm - Margin in millimeters for BOTH sides (will be subtracted from width)
 */
export declare function setPrintAreaWidth(paperWidthMm: number, marginMm?: number): Uint8Array;
/**
 * Change text size
 * @param width - Width multiplier (1-8 times)
 * @param height - Height multiplier (1-8 times)
 *
 * Example: setCharSize(2, 1) = double width, normal height
 */
export declare function setCharSize(width?: number, height?: number): Uint8Array;
/**
 * Set text alignment
 * @param mode - 'left', 'center', or 'right'
 */
export declare function align(mode: 'left' | 'center' | 'right'): Uint8Array;
/**
 * Make text bold
 * @param on - true = enable bold, false = disable bold
 */
export declare function bold(on: boolean): Uint8Array;
/**
 * Move to next line
 * @param n - Number of lines to move down (default: 1)
 */
export declare function lf(n?: number): Uint8Array;
/**
 * Select character set
 * @param n - Character set number (27 = Vietnamese CP1258, 0 = English)
 */
export declare function selectCodepage(n: number): Uint8Array;
/**
 * Underline text
 * @param on - true = enable underline, false = disable underline
 */
export declare function underline(on: boolean): Uint8Array;
/**
 * Strike through text (for old prices)
 * @param on - true = enable strike, false = disable strike
 */
export declare function doubleStrike(on: boolean): Uint8Array;
/**
 * Reverse text (white text on black background)
 * @param on - true = enable reverse, false = disable reverse
 */
export declare function reverse(on: boolean): Uint8Array;
/**
 * Select character font (ESC M n)
 * @param font - Font type: 'A' (default) or 'B' (compact)
 *
 * Font specifications:
 * - Font A: 12×24 dots character matrix → ~32 chars/line on 58mm paper
 * - Font B: 9×17 dots character matrix → ~42 chars/line on 58mm paper (~33% more text)
 *
 * Important: Font A and B may have different typeface designs depending on printer.
 * - Some printers: Same typeface, only size differs (Font B = scaled down Font A)
 * - Other printers: Different designs (e.g., Font A = regular, Font B = condensed/narrow)
 *
 * Font B always uses smaller character matrix and allows more characters per line.
 *
 * Use Font B when you need to fit more information on a single line while
 * maintaining readability (e.g., long product names, detailed receipts).
 */
export declare function selectFont(font?: 'A' | 'B'): Uint8Array;
/**
 * Set line spacing
 * @param spacing - Line spacing (1-255, default: 30)
 */
export declare function setLineSpacing(spacing?: number): Uint8Array;
/**
 * Set left margin
 * @param marginMm - Left margin in millimeters (default: 0)
 */
export declare function setLeftMargin(marginMm?: number): Uint8Array;
/**
 * Print barcode
 * @param content - Barcode content (e.g. "123456789")
 * @param format - Barcode type ('CODE128', 'EAN13', 'CODE39', etc.)
 * @param height - Barcode height (1-255, default: 100)
 * @param width - Bar width (2-6, default: 2)
 * @param textPosition - Text position ('none', 'above', 'below', 'both')
 */
export declare function barcode(content: string, format?: 'CODE39' | 'CODE128' | 'EAN13' | 'EAN8' | 'UPC_A', height?: number, width?: number, textPosition?: 'none' | 'above' | 'below' | 'both'): Uint8Array;
/**
 * Feed paper and cut
 * @param feedLines - Number of lines to feed before cutting (default: 3)
 */
export declare function feedAndCut(feedLines?: number): Uint8Array;
/**
 * Cut paper
 * @param mode - 'full' (complete cut), 'partial' (partial cut)
 */
export declare function cut(mode: 'full' | 'partial'): Uint8Array;
/**
 * Print QR code
 * @param data - QR data (as Uint8Array)
 * @param size - Cell size (1-16, default: 6)
 * @param ecc - Error correction level ('L' low, 'M' medium, 'Q' high, 'H' very high)
 */
export declare function qrNative(data: Uint8Array, size?: number, ecc?: 'L' | 'M' | 'Q' | 'H'): Uint8Array[];
//# sourceMappingURL=commands.d.ts.map