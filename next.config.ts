import roomPhotos from "./room-photo-redirects.json";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      ...Object.entries(roomPhotos).map(([source, destination]) => ({
        source, destination, permanent: true,
      })),
      {
        source: "/come-arrivare-humanitas",
        destination: "/#come-arrivare",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
