#!/usr/bin/env node
/**
 * Build static site, sync to S3 (ewabags), optionally invalidate CloudFront.
 * Set CLOUDFRONT_DISTRIBUTION_ID to invalidate cache after deploy.
 */
import { execSync } from 'child_process';
import { copyFileSync, existsSync } from 'fs';
import { join } from 'path';

const distId = process.env.CLOUDFRONT_DISTRIBUTION_ID;
const buildDir = join(process.cwd(), 'apps', 'web', 'build');
const fallbackHtml = join(buildDir, '200.html');
const indexHtml = join(buildDir, 'index.html');

execSync('pnpm build:s3', { stdio: 'inherit', cwd: process.cwd() });
if (existsSync(fallbackHtml)) {
  copyFileSync(fallbackHtml, indexHtml);
  console.log('Copied 200.html to index.html for root path.');
}

// 1) Sync all files normally
execSync('aws s3 sync apps/web/build s3://ewabags --delete', {
  stdio: 'inherit',
  cwd: process.cwd(),
});

// 2) Apply long-lived cache headers for static assets (best practice)
// HTML: short cache (5 minutes) so deployments propagate quickly
execSync(
  'aws s3 cp apps/web/build s3://ewabags --recursive --exclude "*" --include "*.html" --cache-control "public,max-age=300,must-revalidate" --metadata-directive REPLACE',
  { stdio: 'inherit', cwd: process.cwd() },
);

// Images: cache for 24h, safe for non-versioned assets
execSync(
  'aws s3 cp apps/web/build s3://ewabags --recursive --exclude "*" --include "*.jpg" --include "*.jpeg" --include "*.png" --include "*.webp" --cache-control "public,max-age=86400,immutable" --metadata-directive REPLACE',
  { stdio: 'inherit', cwd: process.cwd() },
);

// Static JS/CSS/fonts/SVG: longer cache since filenames are hashed by SvelteKit or are static assets
execSync(
  'aws s3 cp apps/web/build s3://ewabags --recursive --exclude "*" --include "*.js" --include "*.css" --include "*.svg" --include "*.woff" --include "*.woff2" --cache-control "public,max-age=31536000,immutable" --metadata-directive REPLACE',
  { stdio: 'inherit', cwd: process.cwd() },
);

if (distId) {
  console.log('Creating CloudFront invalidation...');
  execSync(
    `aws cloudfront create-invalidation --distribution-id ${distId} --paths "/*"`,
    { stdio: 'inherit', cwd: process.cwd() }
  );
  console.log('Invalidation created.');
} else {
  console.log('Set CLOUDFRONT_DISTRIBUTION_ID to invalidate CloudFront cache after deploy.');
}
