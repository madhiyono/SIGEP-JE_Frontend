/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: process.env.NEXT_PUBLIC_IMAGES_PROTOCOL || "https",
        hostname:
          process.env.NEXT_PUBLIC_IMAGES_HOSTNAME || "server.gpdibangkam.my.id",
        port: process.env.NEXT_PUBLIC_IMAGES_PORT || "",
        pathname: process.env.NEXT_PUBLIC_IMAGES_PATHNAME || "/public/**",
      },
    ],
  },
};

export default nextConfig;
