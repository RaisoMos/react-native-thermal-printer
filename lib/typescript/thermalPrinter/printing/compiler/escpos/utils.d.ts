/**
 * Vietnamese text encoding utilities
 */
/**
 * Remove Vietnamese tones to ASCII
 */
export declare function removeVietnameseTones(text: string): string;
/**
 * Check if encoding lost data (converted to '?')
 */
export declare function isLossy(original: string, encoded: Uint8Array): boolean;
/**
 * Log encoding attempt for debugging
 */
export declare function logAttempt(label: string, encName: string, cp: number, data: Uint8Array, lossy: boolean): void;
//# sourceMappingURL=utils.d.ts.map