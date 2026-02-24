/**
 * Printing Constants
 * Standard values and conversions for thermal printing
 */
/**
 * Paper width constants in millimeters
 */
export declare const PAPER_WIDTH_MM: {
    readonly LABEL_32: 32;
    readonly RECEIPT_58: 58;
    readonly RECEIPT_80: 80;
};
/**
 * Image width in pixels based on paper width
 * Standard DPI for thermal printers: ~203 DPI (8 dots/mm)
 */
export declare const IMAGE_WIDTH_PIXELS: {
    readonly MM_32: 256;
    readonly MM_58: 384;
    readonly MM_80: 576;
};
/**
 * Text width in characters based on paper width and font type
 *
 * Font A (default): 12×24 dots character matrix
 * Font B (compact): 9×17 dots character matrix (~33% more chars per line)
 *
 * Note: Font A and B may have different typeface designs depending on printer.
 * Some printers use the same typeface (only size differs), while others use
 * different designs (e.g., Font A = regular, Font B = condensed/narrow).
 * Font B always allows more text to fit on each line.
 */
export declare const TEXT_WIDTH_CHARS: {
    readonly FONT_A: {
        readonly MM_32: 16;
        readonly MM_58: 32;
        readonly MM_80: 48;
    };
    readonly FONT_B: {
        readonly MM_32: 21;
        readonly MM_58: 42;
        readonly MM_80: 64;
    };
};
/**
 * Default values
 */
export declare const DEFAULTS: {
    readonly PAPER_WIDTH_MM: 58;
    readonly IMAGE_WIDTH_PX: 384;
    readonly TEXT_WIDTH_CHARS: 32;
};
//# sourceMappingURL=constants.d.ts.map