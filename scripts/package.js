import fs from 'fs';
import path from 'path';
import archiver from 'archiver';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const OUT_DIR = path.resolve(__dirname, '../zip');
const DIST_DIR = path.resolve(__dirname, '../dist');

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR);
}

const browsers = ['chrome', 'firefox', 'edge'];

browsers.forEach(browser => {
  const output = fs.createWriteStream(path.join(OUT_DIR, `${browser}.zip`));
  const archive = archiver('zip', {
    zlib: { level: 9 } // Sets the compression level.
  });

  output.on('close', function() {
    console.log(`${browser}.zip created: ${archive.pointer()} total bytes`);
  });

  archive.on('error', function(err) {
    throw err;
  });

  archive.pipe(output);

  // We pack everything from the dist folder.
  // In a real advanced setup, you'd have browser-specific builds in /dist/chrome, /dist/firefox, etc.
  // We'll assume the unified manifest and polyfills handle this dynamically, or Vite builds them separately.
  archive.directory(DIST_DIR, false);
  
  archive.finalize();
});
