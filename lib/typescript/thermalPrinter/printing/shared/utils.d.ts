/**
 * Shared utility functions
 * Common functions used across the printing module
 */
import { Node } from '../compiler';
/**
 * Convert paper width (mm) to image width (pixels)
 * @param paperWidthMm Paper width in millimeters
 * @returns Image width in pixels
 */
export declare function paperToImageWidth(paperWidthMm: number): number;
/**
 * Convert paper width (mm) to text width (characters)
 * @param paperWidthMm Paper width in millimeters
 * @param font Font type: 'A' (default, 12×24 dots) or 'B' (compact, 9×17 dots)
 * @returns Text width in characters
 *
 * Font A and B may have different typeface designs depending on printer manufacturer.
 * Font B uses smaller character matrix (9×17 vs 12×24), resulting in ~33% more
 * characters per line. Some printers also use condensed/narrow design for Font B.
 */
export declare function paperToTextWidth(paperWidthMm: number, font?: 'A' | 'B'): number;
/**
 * Auto-estimate gap (30mm→2mm, 50mm→3mm, 80mm→4mm)
 */
export declare function estimateLabelGap(labelHeightMm: number): number;
/**
 * Helper: Estimate document height in mm
 * Rough estimation for overflow detection
 * @param nodes Document nodes
 * @param lineSpacingUnits Line spacing in 1/180 inch units
 * @returns Estimated height in mm
 */
export declare function estimateDocumentHeight(nodes: Node[], lineSpacingUnits: number): number;
//# sourceMappingURL=utils.d.ts.map