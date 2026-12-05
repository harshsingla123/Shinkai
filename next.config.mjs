/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // `domains` is deprecated; remotePatterns is the supported way to allow
    // images from another site
    remotePatterns: [{ protocol: "https", hostname: "randomuser.me" }],
  },
};

export default nextConfig;
