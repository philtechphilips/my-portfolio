/** @type {import('next').NextConfig} */
const nextConfig = {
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
