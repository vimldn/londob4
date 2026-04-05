// next.config.ts
import type { NextConfig } from 'next'

const config: NextConfig = {
  experimental: {
    // Next.js 16: dynamicIO enables 'use cache' directive
    dynamicIO: true,
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '*.supabase.co' },
    ],
  },
}

export default config
