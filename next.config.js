const securityHeaders = [
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

module.exports = () => {
  const localeSubpaths = {};

  const publicRuntimeConfig = {
    localeSubpaths,
  };

  const pageExtensions = ['page.tsx', 'page.ts', 'page.jsx', 'page.js'];

  const webpack = (cfg) => {
    const originalEntry = cfg.entry;
    // eslint-disable-next-line no-param-reassign
    cfg.entry = async () => {
      const entries = await originalEntry();
      if (entries['main.js'] && !entries['main.js'].includes('./client/polyfills.js')) {
        entries['main.js'].unshift('./client/polyfills.js');
      }
      return entries;
    };

    cfg.module.rules.push({
      test: /\.(jpe?g|png|gif|svg|mp3)$/,
      loader: 'file-loader',
      options: {
        name: '[name]_[hash].[ext]',
        publicPath: `/_next/static/files`,
        outputPath: 'static/files',
      },
    });
    return cfg;
  };

  const env = {
    APP_MODE: process.env.APP_MODE,
    ROOT_URL: process.env.ROOT_URL,
    API_URL: process.env.API_URL,
    APP_ID: process.env.APP_ID,
    SENTRY_DSN: process.env.SENTRY_DSN,
    SHOW_LANGUAGE_SWITCH: process.env.SHOW_LANGUAGE_SWITCH,
  };

  return {
    publicRuntimeConfig,
    webpack,
    env,
    pageExtensions,
    output: 'standalone',
    swcMinify: true,
    images: {
      disableStaticImages: true,
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'bootdey.com',
        },
      ],
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
      ];
    },
  };
};
