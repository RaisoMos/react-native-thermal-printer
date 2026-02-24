/**
 * Text Formatting Utilities for Thermal Printers
 * Provides functions to format text for different paper widths and alignments
 */
/**
 * Pad text to the left with spaces
 */
export declare function padLeft(text: string, width: number, char?: string): string;
/**
 * Pad text to the right with spaces
 */
export declare function padRight(text: string, width: number, char?: string): string;
/**
 * Center text within a given width
 */
export declare function padCenter(text: string, width: number, char?: string): string;
/**
 * Truncate text if it exceeds max width
 */
export declare function truncate(text: string, maxWidth: number, suffix?: string): string;
/**
 * Format a line with left and right aligned text
 * @param left Left-aligned text
 * @param right Right-aligned text
 * @param totalWidth Total line width in characters
 */
export declare function formatLine(left: string, right: string, totalWidth: number): string;
/**
 * Format multiple columns with specified widths
 * @param columns Array of column texts
 * @param widths Array of column widths (can be percentages or fixed chars)
 * @param totalWidth Total line width in characters
 * @param alignments Array of alignments for each column
 * @param wrapEnabled Enable text wrapping for long cells (default: false)
 * @returns Array of lines (single line if no wrapping, multiple if wrapping enabled)
 */
export declare function formatColumns(columns: string[], widths: number[], totalWidth: number, alignments?: Array<'left' | 'center' | 'right'>, wrapEnabled?: boolean): string[];
/**
 * Calculate actual column widths from percentages or fixed values
 */
export declare function calculateColumnWidths(widths: number[], totalWidth: number): number[];
/**
 * Wrap text into multiple lines
 * @param text Text to wrap
 * @param maxWidth Maximum width per line
 * @param preserveWords If true, avoid breaking words
 */
export declare function wrapText(text: string, maxWidth: number, preserveWords?: boolean): string[];
/**
 * Format a price with thousand separators and currency
 * @param amount Price amount
 * @param currency Currency symbol (default: 'đ')
 * @param thousandSep Thousand separator (default: '.')
 */
export declare function formatPrice(amount: number, currency?: string, thousandSep?: string): string;
/**
 * Format date/time for receipt
 * @param date Date object
 * @param format Format type: 'date', 'time', 'datetime'
 */
export declare function formatDateTime(date: Date, format?: 'date' | 'time' | 'datetime'): string;
/**
 * Create a line separator
 * @param width Line width
 * @param style Separator style
 * @param char Custom character for separator
 */
export declare function createSeparator(width: number, style?: 'solid' | 'dashed' | 'double' | 'equals', char?: string): string;
/**
 * Create horizontal table border line with junctions
 * @param width Total width
 * @param columnWidths Array of column widths
 * @param borderChars Border characters to use
 * @returns Border line string
 */
export declare function createTableBorder(width: number, columnWidths: number[], borderChars: {
    horizontal: string;
    left?: string;
    right?: string;
    junction?: string;
}): string;
/**
 * Format table data with borders
 * @param headers Table headers
 * @param rows Table rows
 * @param widths Column widths
 * @param totalWidth Total table width
 * @deprecated Use TableNode with compile.ts instead for full border support
 */
export declare function formatTable(headers: string[], rows: string[][], widths: number[], totalWidth: number, alignments?: Array<'left' | 'center' | 'right'>): string[];
/**
 * Create a product line for receipt
 * @param name Product name
 * @param qty Quantity
 * @param price Unit price
 * @param total Total price
 * @param totalWidth Total line width
 */
export declare function formatProductLine(name: string, qty: number, price: number, total: number, totalWidth: number): string;
/**
 * Create a summary line (e.g., "Total: 100.000đ")
 * @param label Label text
 * @param value Value text or number
 * @param totalWidth Total line width
 * @param bold Whether to make it bold (add markers for printer)
 */
export declare function formatSummaryLine(label: string, value: string | number, totalWidth: number): string;
/**
 * Create strikethrough line for text
 * Generates a dash line matching the text length
 * @param text Text to create strikethrough for
 * @param width Available width (if text should be aligned)
 * @param align Alignment of text (affects strikethrough alignment)
 * @returns Strikethrough line string
 */
export declare function createStrikethroughLine(text: string, width?: number, align?: 'left' | 'center' | 'right'): string;
//# sourceMappingURL=formatters.d.ts.map