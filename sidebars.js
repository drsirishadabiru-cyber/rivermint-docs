export default {
  productSidebar: [
    { type: 'doc', id: 'intro', label: 'Overview' },
    'installing-rivermint',
    'getting-started',
    { type: 'doc', id: 'quickstart', label: 'Quickstart' },
    {
      type: 'category',
      label: 'User guide',
      items: [
        'user-guide/prepare-release-csv',
        'user-guide/review-and-export',
      ],
    },
    { type: 'doc', id: 'faq', label: 'FAQs' },
    {
      type: 'category',
      label: 'Troubleshooting',
      items: [
        { type: 'doc', id: 'troubleshooting/index', label: 'Overview' },
        {
    type: 'doc',
    id: 'troubleshooting/import-missing-columns',
    label: 'Fix missing required CSV columns',
  },
      ],
    },
  ],
};