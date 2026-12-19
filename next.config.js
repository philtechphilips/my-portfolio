/** @type {import('next').NextConfig} */
const nextConfig = {
  // Crawlers that ignore the icon link ask for this path.
  async rewrites() {
    return [{ source: '/favicon.ico', destination: '/icon' }]
  },
  images: {
    // 90 keeps the pixel portrait's hard edges clean.
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
      },
      {
        protocol: 'https',
        hostname: 'i.pravatar.cc',
      },
    ],
  },
}

module.exports = nextConfig
