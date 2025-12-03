/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'via.placeholder.com', 'images.unsplash.com', 'cdn.pixabay.com'],
    unoptimized: true,
  },
};

module.exports = nextConfig;
