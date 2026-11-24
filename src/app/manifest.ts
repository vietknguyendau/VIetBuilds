import type { MetadataRoute } from "next";

/**
 * Web app manifest. Lets Viet "install" the full-screen QR page on his Android
 * home screen: one tap opens the code with no browser bar.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Viet's contact QR",
    short_name: "My QR",
    description: "Full-screen QR code: scan to save Viet Nguyen-Dau's contact.",
    start_url: "/qr",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#1F3825",
    theme_color: "#1F3825",
    icons: [
      { src: "/qr/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/qr/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/qr/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
