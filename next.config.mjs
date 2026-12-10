import { prunedRedirects } from './lib/pruned-redirects.mjs';

/** @type {import('next').NextConfig} */
import('@opennextjs/cloudflare').then((module) => module.initOpenNextCloudflareForDev());

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return prunedRedirects;
  },
  async headers() {
    const noindexHeader = [{ key: 'X-Robots-Tag', value: 'noindex' }];
    return [
      { source: '/manifest.webmanifest', headers: noindexHeader },
      { source: '/favicon.ico', headers: noindexHeader },
      { source: '/icon.png', headers: noindexHeader },
      { source: '/apple-icon.png', headers: noindexHeader },
    ];
  },
};

export default nextConfig;
