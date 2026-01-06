/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for SiteGround shared hosting
  output: 'export',
  
  // Disable image optimization (not available in static export)
  images: {
    unoptimized: true,
  },
  
  // Disable trailing slash for cleaner URLs
  trailingSlash: false,
}

module.exports = nextConfig

