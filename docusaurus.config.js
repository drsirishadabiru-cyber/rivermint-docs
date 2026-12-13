const owner = process.env.GITHUB_REPOSITORY_OWNER?.toLowerCase();
const repository = process.env.GITHUB_REPOSITORY?.split('/')[1];
const isProjectSite = owner && repository && repository.toLowerCase() !== `${owner}.github.io`;

export default {
  title: 'Rivermint Release Desk',
  tagline: 'Product documentation',
  url: owner ? `https://${owner}.github.io` : 'http://localhost:3000',
  baseUrl: isProjectSite ? `/${repository}/` : '/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
        },
        blog: false,
      },
    ],
  ],
  themeConfig: {
    navbar: {
      title: 'Rivermint Release Desk',
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'productSidebar',
          label: 'Documentation',
          position: 'left',
        },
      ],
    },
  },
};
