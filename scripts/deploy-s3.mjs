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
execSync('aws s3 sync apps/web/build s3://ewabags --delete', { stdio: 'inherit', cwd: process.cwd() });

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
