import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import adapterSst from 'svelte-kit-sst';
import adapterStatic from '@sveltejs/adapter-static';

const forS3 = process.env.DEPLOY_TARGET === 's3';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),

  kit: {
    adapter: forS3 ? adapterStatic({ fallback: '200.html' }) : adapterSst(),
    prerender: forS3 ? { entries: ['*'], handleHttpError: 'ignore' } : undefined,
  },
};

export default config;
