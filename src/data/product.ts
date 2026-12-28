const repository = 'https://github.com/Ziyadin23/ScreenCompanion';
const releases = `${repository}/releases`;
const stable = 'v0.4.14';
const windowsBeta = 'v0.5.0-beta.16';
const fedoraBeta = 'v0.5.0-beta.23';
const fedoraTag = `fedora-${fedoraBeta}`;

// `bytes` is the size of each edition's main download, as listed on its GitHub release.
export const product = {
  name: 'ScreenCompanion',
  repository,
  stable: {
    version: stable,
    released: '2026-10-23',
    bytes: 173_223_933,
    exe: `${releases}/download/${stable}/SC-${stable}.exe`,
    zip: `${releases}/download/${stable}/SC-${stable}.zip`,
    notes: `${releases}/tag/${stable}`,
    guide: `${repository}/blob/${stable}/docs/USER_GUIDE.md`,
  },
  windowsBeta: {
    version: windowsBeta,
    released: '2026-11-22',
    bytes: 115_171_036,
    installer: `${releases}/download/${windowsBeta}/SC-Setup-${windowsBeta}.exe`,
    exe: `${releases}/download/${windowsBeta}/SC-${windowsBeta}.exe`,
    zip: `${releases}/download/${windowsBeta}/SC-${windowsBeta}.zip`,
    checksums: `${releases}/download/${windowsBeta}/SHA256SUMS.txt`,
    notes: `${releases}/tag/${windowsBeta}`,
    guide: `${repository}/blob/${windowsBeta}/docs/USER_GUIDE.md`,
  },
  fedoraBeta: {
    version: fedoraBeta,
    released: '2026-11-29',
    bytes: 95_891_401,
    rpm: `${releases}/download/${fedoraTag}/SC-${fedoraBeta}-x86_64.rpm`,
    checksums: `${releases}/download/${fedoraTag}/SHA256SUMS.txt`,
    install: [
      'sha256sum --check --ignore-missing SHA256SUMS.txt',
      `sudo dnf install ./SC-${fedoraBeta}-x86_64.rpm`,
    ],
    notes: `${releases}/tag/${fedoraTag}`,
    guide: `${repository}/blob/e2f72a8595dca132e6d1de73ee1fc6660017e108/docs/USER_GUIDE.md#linux-setup-and-controls`,
  },
  issues: `${repository}/issues`,
  discussions: `${repository}/discussions`,
  contributing: `${repository}/blob/main/CONTRIBUTING.md`,
  license: `${repository}/blob/main/LICENSE`,
  providers: ['OpenAI', 'DeepSeek', 'Google Gemini', 'Groq', 'Mistral', 'OpenRouter'],
} as const;
