/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "20mb",
    },
    proxyClientMaxBodySize: "20mb",
  },
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "suyan.com.np",
      },
      {
        protocol: "http",
        hostname: "192.168.2.249",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // ✅ ADD THIS
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // ✅ ADD THIS
      },
    ],
  },
  async redirects() {
    return [
      {
        source: "/services/jlpt",
        destination: "/services/japanese-language-preparation",
        permanent: true,
      },
      {
        source: "/destinations",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
