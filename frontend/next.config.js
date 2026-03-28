/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['placekitten.com', 'images.unsplash.com', 'img.youtube.com'],
  },
  allowedDevOrigins: ['192.168.31.56'],
};

module.exports = nextConfig;
