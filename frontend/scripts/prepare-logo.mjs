import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';

// Run again after replacing the original logo to refresh all branded assets.
const root = fileURLToPath(new URL('../', import.meta.url));
const original = resolve(root, 'public/images/techjaguar-logo.png');
const resize = size => sharp(original).resize(size, size, {
  fit: 'contain', background: '#ffffff',
});

await resize(192).webp({ quality: 88 }).toFile(resolve(root, 'public/images/techjaguar-logo.webp'));
await resize(256).png().toFile(resolve(root, 'public/images/techjaguar-logo-og.png'));
await resize(256).png().toFile(resolve(root, 'src/app/icon.png'));
await resize(180).png().toFile(resolve(root, 'src/app/apple-icon.png'));

const png = await resize(64).ensureAlpha().png().toBuffer();
const header = Buffer.alloc(22);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(1, 4);
header[6] = 64;
header[7] = 64;
header.writeUInt16LE(1, 10);
header.writeUInt16LE(32, 12);
header.writeUInt32LE(png.length, 14);
header.writeUInt32LE(22, 18);
await writeFile(resolve(root, 'src/app/favicon.ico'), Buffer.concat([header, png]));
console.log('Prepared website logo, sharing image logo, favicon and Apple icon.');
