/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  devIndicators: false,
  async redirects() {
    return [
      { source: '/', destination: '/it', permanent: false },
    ];
  },
};
export default nextConfig;
