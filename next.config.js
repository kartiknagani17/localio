/** @type {import('next').NextConfig} */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '/localio';

const nextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  // Prevent webpack from bundling this in the RSC layer (fixes 500 in /api/publish)
  serverExternalPackages: ['@supabase/supabase-js'],
};

module.exports = nextConfig;
