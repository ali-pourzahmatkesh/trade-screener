/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  outputFileTracingIncludes: {
    '/api/symbols': ['./symbols.json'],
  },
};

export default nextConfig;
