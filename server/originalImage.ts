import sharp from 'sharp';

const imageTypes = {
  'image/jpeg': { format: 'jpeg', extension: '.jpg' },
  'image/png': { format: 'png', extension: '.png' },
  'image/webp': { format: 'webp', extension: '.webp' },
  'image/avif': { format: 'heif', extension: '.avif' },
} as const;

/** Inspect the file without encoding, resizing, rotating, or stripping metadata. */
export async function prepareOriginalImage(input: Buffer, contentType: string) {
  if (!Object.hasOwn(imageTypes, contentType)) throw new Error('Unsupported journal image type.');
  const type = imageTypes[contentType as keyof typeof imageTypes];
  const metadata = await sharp(input, { limitInputPixels: 40_000_000, animated: true }).metadata();
  if (metadata.width * metadata.height > 40_000_000) throw new Error('Input image exceeds pixel limit.');
  if (metadata.format !== type.format || (contentType === 'image/avif' && metadata.compression !== 'av1')) {
    throw new Error('Image contents do not match the uploaded file type.');
  }
  return { body: input, contentType, extension: type.extension };
}
