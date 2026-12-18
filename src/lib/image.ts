export type ImageErrorCode = "unsupported" | "decode" | "encode" | "tooComplex";

/** Thrown by processImageToFile; `code` maps to a translated message in the UI. */
export class ImageProcessError extends Error {
  constructor(
    readonly code: ImageErrorCode,
    message: string,
  ) {
    super(message);
    this.name = "ImageProcessError";
  }
}

const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/bmp"];
const TARGET_MIME = "image/jpeg";
const DEFAULT_DIMENSION = 3840;
const DEFAULT_MAX_BYTES = 10 * 1024 * 1024;

/**
 * Resize and compress an image to a JPEG File, in steps:
 * 1. Shrink so the longest side is at most `targetDimension` px (keeping the aspect ratio).
 * 2. Encode at quality 0.95, then lower the quality until it fits in `maxSizeBytes`.
 * Throws ImageProcessError("tooComplex") if it still does not fit.
 *
 * @param dataUrl       Source image as a data URL
 * @param mimeType      Source MIME type
 * @param filename      Source file name (the output keeps the base name, with .jpg)
 * @param originalSize  Source size in bytes, used only to warn when the output is larger
 * @param targetDimension Longest side in px
 * @param maxSizeBytes  Target size in bytes
 */
export async function processImageToFile(
  dataUrl: string,
  mimeType: string,
  filename: string,
  originalSize: number | null = null,
  targetDimension = DEFAULT_DIMENSION,
  maxSizeBytes = DEFAULT_MAX_BYTES,
): Promise<File> {
  const maxSize = Number.isFinite(maxSizeBytes) && maxSizeBytes > 0 ? maxSizeBytes : DEFAULT_MAX_BYTES;
  const maxDim = Number.isFinite(targetDimension) && targetDimension > 0 ? targetDimension : DEFAULT_DIMENSION;

  if (!ALLOWED_MIME_TYPES.includes(mimeType.toLowerCase())) {
    throw new ImageProcessError("unsupported", `Unsupported image format: ${mimeType}`);
  }

  const finalFileName = filename.split(".")[0] + ".jpg";

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new ImageProcessError("decode", "Failed to decode the image."));
    image.src = dataUrl;
  });

  // Only shrink, never enlarge.
  const scale = Math.min(maxDim / Math.max(img.width, img.height), 1);
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new ImageProcessError("encode", "Canvas 2D context is unavailable.");
  ctx.drawImage(img, 0, 0, width, height);

  const toBlob = (quality: number) =>
    new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => (blob ? resolve(blob) : reject(new ImageProcessError("encode", "Failed to encode the image."))),
        TARGET_MIME,
        quality,
      );
    });

  // 0.95 rather than 1.0: quality 1.0 tends to make the file much larger.
  let finalBlob = await toBlob(0.95);

  if (finalBlob.size > maxSize) {
    for (let q = 0.9; q >= 0.4; q -= 0.05) {
      finalBlob = await toBlob(q);
      if (finalBlob.size <= maxSize) break;
    }
  }

  if (finalBlob.size > maxSize) {
    throw new ImageProcessError("tooComplex", "The file is too complex to fit the target size.");
  }

  // Can happen when no resize was needed and only the quality changed.
  if (originalSize && finalBlob.size > originalSize) {
    console.warn("The converted image is larger than the original.");
  }

  return new File([finalBlob], finalFileName, {
    type: TARGET_MIME,
    lastModified: Date.now(),
  });
}

export function formatBytes(bytes: number | null | undefined): string {
  if (bytes === 0) return "0 B";
  if (!bytes) return "-";

  const units = ["B", "KB", "MB", "GB"];
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  const precision = value >= 10 || unitIndex === 0 ? 0 : 1;
  return `${value.toFixed(precision)} ${units[unitIndex]}`;
}
