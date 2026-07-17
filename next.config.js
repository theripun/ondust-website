/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    NEXT_PUBLIC_SSH_PASSWORD: process.env.SSH_PASSWORD,
  },
};

module.exports = nextConfig; 
