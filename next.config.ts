import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["framer-motion", "motion"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "static.wixstatic.com",
      },
      {
        protocol: "https",
        hostname: "assets-global.website-files.com",
      },
    ],
  },
  async redirects() {
    return [
      { source: "/our-history", destination: "/about/history", permanent: true },
      { source: "/our-history-2", destination: "/about/founder", permanent: true },
      { source: "/our-team", destination: "/about/team", permanent: true },
      { source: "/our-ambassadors", destination: "/about/ambassadors", permanent: true },
      { source: "/our-history-1", destination: "/about/reports", permanent: true },
      { source: "/h20cleanwaterproject", destination: "/projects/clean-water", permanent: true },
      { source: "/h20", destination: "/projects/clean-water", permanent: true },
      { source: "/houseofblessings", destination: "/projects/house-of-blessings", permanent: true },
      { source: "/house-of-blessings", destination: "/projects/house-of-blessings", permanent: true },
      { source: "/cdrsbenjiproject", destination: "/projects/animal-welfare", permanent: true },
      { source: "/benji-project", destination: "/projects/animal-welfare", permanent: true },
      { source: "/disasterrelief", destination: "/projects/disaster-response", permanent: true },
      { source: "/healthcare", destination: "/projects/healthcare", permanent: true },
      { source: "/cdrsmaridastarkhwan", destination: "/projects/food-relief", permanent: true },
      { source: "/construction", destination: "/projects/construction", permanent: true },
      { source: "/wipe-out-thirst", destination: "/projects/wipe-out-thirst", permanent: true },
      { source: "/contactus", destination: "/contact", permanent: true },
      { source: "/become-a-volunteer", destination: "/get-involved", permanent: true },
      { source: "/cdrs-team", destination: "/about/team", permanent: true },
      { source: "/our-work", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;
