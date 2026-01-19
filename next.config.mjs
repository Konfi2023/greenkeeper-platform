/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  i18n: {
    locales: ['de', 'en', 'hr','bs','el','fr'],
    defaultLocale: 'en',
    localeDetection: true, // <--- Das sorgt dafür, dass der Browser automatisch erkannt wird
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'devapi.greenkeeper.eco' },
      { protocol: 'https', hostname: 'api.greenkeeper.eco' },
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
    typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;