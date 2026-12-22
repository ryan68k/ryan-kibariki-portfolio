/** @type {import('next').NextConfig} */
const config = {
  ...(process.env.STATIC_PREVIEW === '1' ? { output: 'export' } : {}),
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  trailingSlash: true,
};
export default config;
