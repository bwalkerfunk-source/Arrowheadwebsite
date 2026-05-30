import { writeFile, mkdir } from 'fs/promises';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');

const assets = [
  // Logo
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2022/05/patewood-logo-300x110-1.png', dest: 'images/patewood-logo.png' },
  // Hero
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2026/02/patewood-front-1800.jpg', dest: 'images/patewood-front-1800.jpg' },
  // Video section background
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2026/02/patewood-lobby-1800.jpg', dest: 'images/patewood-lobby-1800.jpg' },
  // Google review icon
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2025/11/google.png', dest: 'images/google.png' },
  // Medicare badges
  { url: 'https://west.pacs.com/wp-content/uploads/2026/02/CMS-2026-4-star-overall-ratings-1024x1024.png', dest: 'images/CMS-2026-4-star-overall-ratings.png' },
  { url: 'https://west.pacs.com/wp-content/uploads/2026/02/CMS-2026-5-star-QM-ratings-1024x1024.png', dest: 'images/CMS-2026-5-star-QM-ratings.png' },
  // Feature photos
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2022/05/patewood-1200x800-4.jpg', dest: 'images/patewood-1200x800-4.jpg' },
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2022/05/patewood-1200x800-12.jpg', dest: 'images/patewood-1200x800-12.jpg' },
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2022/05/patewood-300x200-1.jpg', dest: 'images/patewood-300x200-1.jpg' },
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2022/06/patewood-300x200-21.jpg', dest: 'images/patewood-300x200-21.jpg' },
  // Greeting section
  { url: 'https://patewoodpa.com/wp-content/uploads/sites/71/2025/11/greeting-card-4.jpg', dest: 'images/greeting-card-4.jpg' },
  // Review listing Google icon
  { url: 'https://patewoodpa.com/wp-content/themes/pacs/assets/src/blocks/review-listing/review-module-icon-google.png', dest: 'images/review-module-icon-google.png' },
  // Fonts
  { url: 'https://patewoodpa.com/wp-content/themes/pacs/assets/src/fonts/source-sans-pro/SourceSansPro.woff2', dest: 'fonts/SourceSansPro.woff2' },
  { url: 'https://patewoodpa.com/wp-content/themes/pacs/assets/src/fonts/source-sans-pro/SourceSansProBold.woff2', dest: 'fonts/SourceSansProBold.woff2' },
  { url: 'https://patewoodpa.com/wp-content/themes/pacs/assets/src/fonts/source-sans-pro/SourceSansProSemibold.woff2', dest: 'fonts/SourceSansProSemibold.woff2' },
];

async function downloadAsset(url, dest) {
  const fullDest = join(PUBLIC, dest);
  await mkdir(dirname(fullDest), { recursive: true });
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!res.ok) { console.error(`FAILED ${url} → ${res.status}`); return; }
    const buf = await res.arrayBuffer();
    await writeFile(fullDest, Buffer.from(buf));
    console.log(`✓ ${dest}`);
  } catch (e) {
    console.error(`ERROR ${url}: ${e.message}`);
  }
}

// Batch 4 at a time
for (let i = 0; i < assets.length; i += 4) {
  await Promise.all(assets.slice(i, i + 4).map(a => downloadAsset(a.url, a.dest)));
}
console.log('Done.');
