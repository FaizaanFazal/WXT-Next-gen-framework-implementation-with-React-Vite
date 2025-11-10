export default {
  name: 'My WXT Extension',
  description: 'Example WXT extension set up with WXT framework',
  version: '0.0.1',
  manifest_version: 3,
  action: {
    default_popup: 'popup/index.html',
  },
  permissions: [],
  host_permissions: [],
} satisfies chrome.runtime.ManifestV3;
