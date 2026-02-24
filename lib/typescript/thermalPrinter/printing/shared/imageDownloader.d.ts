import { ImageSourcePropType } from 'react-native';
/**
 * Universal image path resolver - Main entry point
 *
 * Supports:
 * - Remote URL: 'https://example.com/logo.png'
 * - Local file: '/path/to/image.png' or 'file:///path/to/image.png'
 * - Bundled asset: require('./assets/logo.png')
 *
 * @param source Image source (URL string, file path, or require() asset)
 * @returns Normalized file:// path ready for printing
 *
 * @example
 * // URL
 * await resolveImagePath('https://example.com/logo.png')
 *
 * // Local file
 * await resolveImagePath('/sdcard/Pictures/logo.png')
 * await resolveImagePath('file:///sdcard/Pictures/logo.png')
 *
 * // Asset
 * await resolveImagePath(require('./assets/logo.png'))
 */
export declare const resolveImagePath: (source: string | ImageSourcePropType) => Promise<string>;
/**
 * Cleanup specific image file after printing
 * @param imagePath File path to cleanup (with or without file:// prefix)
 * @internal Used internally after printing
 */
export declare const cleanupImageFile: (imagePath: string) => Promise<void>;
//# sourceMappingURL=imageDownloader.d.ts.map