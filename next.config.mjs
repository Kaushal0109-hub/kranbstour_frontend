const api = new URL(process.env.LARAVEL_API_URL || "http://127.0.0.1:8000/api/v1");
const mediaPath = api.pathname.replace(/\/api(?:\/v1)?\/?$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,
  images: {
    remotePatterns: ["media", "storage"].map((directory) => ({
      protocol: api.protocol.slice(0, -1), hostname: api.hostname, port: api.port, pathname: mediaPath + "/" + directory + "/**",
    })),
    // The browser fetches the original images directly from the catalog host.
    unoptimized: true,
  },
};

export default nextConfig;
