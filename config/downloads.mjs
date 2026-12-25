// Which release assets the site offers, and under which platform.
//
// The patterns follow the published asset contract in vicrodh/chilpa,
// scripts/release_platform.py (linux_assets and macos_assets). An asset that
// matches no pattern is not offered: checksums, manifests, the AppImage zsync
// file, the macOS ZIP the updater uses and install.sh stay out.
//
// A platform is listed only when the latest release has at least one asset for
// it, so a new platform shows up by adding it here with its formats; the page
// code does not change. Each pattern captures the architecture as `arch`.
// Platforms are listed in this order unless the visitor's system goes first.
//
// `requirement` is what the latest release's packages need, as measured on
// them: Windows from the application manifest, macOS from the deployment
// target, Linux from the newest glibc symbol the binary links.

export const platforms = [
  {
    id: 'linux',
    icon: 'device-desktop',
    label: 'Linux',
    // The architecture the download buttons offer when the visitor's is unknown.
    defaultArch: 'x86_64',
    requirement: {
      es: 'x86_64 y arm64 · glibc 2.39 o posterior, salvo el Flatpak',
      en: 'x86_64 and arm64 · glibc 2.39 or later, except the Flatpak',
    },
  },
  {
    id: 'windows',
    icon: 'brand-windows',
    label: 'Windows',
    defaultArch: 'x86_64',
    requirement: { es: 'Windows 10 u 11, 64 bits', en: 'Windows 10 or 11, 64-bit' },
    notice: {
      es: 'Todavía sin firma de código: la primera vez, SmartScreen pide confirmación. Elige "Más información" y luego "Ejecutar de todas formas". Necesita el runtime de Microsoft Visual C++: el instalador avisa si falta y dice dónde obtenerlo; el ZIP portable no lo incluye.',
      en: 'Not code-signed yet: SmartScreen asks the first time. Choose "More info", then "Run anyway". Needs the Microsoft Visual C++ runtime: the installer says so when it is missing and where to get it; the portable ZIP does not include it.',
    },
  },
  {
    id: 'macos',
    icon: 'brand-apple',
    label: 'macOS',
    defaultArch: 'arm64',
    requirement: { es: 'macOS 14 o posterior · Apple Silicon e Intel', en: 'macOS 14 or later · Apple Silicon and Intel' },
    // Used while every macOS asset of the release is arm64.
    requirementArm64Only: { es: 'macOS 14 o posterior · Apple Silicon', en: 'macOS 14 or later · Apple Silicon' },
    labelArm64Only: 'macOS (Apple Silicon)',
    // Commands that clear the quarantine flag, by how the app got there.
    quarantine: [
      { id: 'dmg', command: 'xattr -d com.apple.quarantine ~/Downloads/Chilpa-*.dmg' },
      { id: 'installer', command: 'xattr -dr com.apple.quarantine ~/Applications/Chilpa.app' },
      { id: 'manual', command: 'xattr -dr com.apple.quarantine /Applications/Chilpa.app' },
    ],
    notice: {
      es: 'Sin notarizar por Apple: la primera vez, macOS bloquea la apertura. Ve a Ajustes del Sistema › Privacidad y seguridad y elige "Abrir de todos modos".',
      en: 'Not notarized by Apple: macOS blocks the first launch. Go to System Settings › Privacy & Security and choose "Open Anyway".',
    },
  },
]

export const formats = [
  {
    id: 'appimage',
    platform: 'linux',
    label: 'AppImage',
    recommended: true,
    pattern: /^Chilpa-.+-(?<arch>x86_64|aarch64)\.AppImage$/,
    description: { es: 'Un archivo, cualquier distribución', en: 'One file, any distribution' },
  },
  {
    id: 'deb',
    platform: 'linux',
    label: '.deb',
    pattern: /^chilpa_.+_(?<arch>amd64|arm64)\.deb$/,
    description: { es: 'Debian, Ubuntu', en: 'Debian, Ubuntu' },
  },
  {
    id: 'rpm',
    platform: 'linux',
    label: '.rpm',
    pattern: /^chilpa-.+-\d+\.(?<arch>x86_64|aarch64)\.rpm$/,
    description: { es: 'Fedora, openSUSE', en: 'Fedora, openSUSE' },
  },
  {
    id: 'tarball',
    platform: 'linux',
    label: '.tar.gz',
    pattern: /^chilpa-.+-linux-(?<arch>x86_64|aarch64)\.tar\.gz$/,
    description: { es: 'Binario genérico', en: 'Generic binary' },
  },
  {
    id: 'msi',
    platform: 'windows',
    label: '.msi',
    recommended: true,
    pattern: /^Chilpa-.+-windows-(?<arch>x86_64|aarch64)\.msi$/,
    description: { es: 'Instalador por usuario, sin permisos de administrador', en: 'Per-user installer, no administrator rights' },
  },
  {
    // The pattern requires "-windows-": the macOS ZIP the updater uses stays out.
    id: 'zip',
    platform: 'windows',
    label: '.zip',
    pattern: /^Chilpa-.+-windows-(?<arch>x86_64|aarch64)\.zip$/,
    description: { es: 'Portable, sin instalar', en: 'Portable, no install' },
  },
  {
    id: 'dmg',
    platform: 'macos',
    label: '.dmg',
    recommended: true,
    pattern: /^Chilpa-.+-macos-(?<arch>x86_64|aarch64)\.dmg$/,
    description: { es: 'Firma propia (self-signed)', en: 'Self-signed' },
  },
]

// Repositories and stores. An entry is shown only with `enabled: true` and a
// `command` to copy. `recommended: true` moves the "Recommended" label from the
// platform's recommended package to the store.
export const stores = [
  { id: 'flathub', platform: 'linux', label: 'Flathub', icon: 'package', command: null, enabled: false },
  {
    id: 'flatpak',
    platform: 'linux',
    label: 'Flatpak',
    icon: 'package',
    // Through pkgs.chilpa.app, which counts the request and redirects to flatpak.chilpa.app.
    command: 'flatpak install --user https://pkgs.chilpa.app/flatpak/app.chilpa.Chilpa.flatpakref',
    enabled: true,
  },
  { id: 'snap', platform: 'linux', label: 'Snap', icon: 'box', command: null, enabled: false },
  { id: 'aur', platform: 'linux', label: 'AUR', icon: 'terminal-2', command: 'yay -S chilpa-bin', enabled: true },
  {
    id: 'apt',
    platform: 'linux',
    label: 'APT',
    icon: 'server',
    command: [
      'sudo curl -fsSL https://pkgs.chilpa.app/chilpa.gpg -o /usr/share/keyrings/chilpa.gpg',
      "echo 'deb [signed-by=/usr/share/keyrings/chilpa.gpg] https://pkgs.chilpa.app/apt stable main' | sudo tee /etc/apt/sources.list.d/chilpa.list",
      'sudo apt update && sudo apt install chilpa',
    ].join('\n'),
    enabled: true,
  },
  {
    id: 'dnf',
    platform: 'linux',
    label: 'DNF',
    icon: 'server',
    command: [
      'sudo curl -fsSL https://pkgs.chilpa.app/chilpa.repo -o /etc/yum.repos.d/chilpa.repo',
      'sudo dnf install chilpa',
    ].join('\n'),
    enabled: true,
  },
  {
    id: 'gentoo',
    platform: 'linux',
    label: 'Gentoo',
    icon: 'terminal-2',
    command: [
      'eselect repository add chilpa git https://github.com/vicrodh/chilpa-overlay.git',
      'emerge --sync chilpa && emerge media-sound/chilpa-bin',
    ].join('\n'),
    enabled: true,
  },
  { id: 'homebrew', platform: 'macos', label: 'Homebrew', icon: 'terminal-2', command: null, enabled: false },
]

export const archAliases = { x86_64: 'x86_64', amd64: 'x86_64', aarch64: 'arm64', arm64: 'arm64' }
export const archOrder = ['x86_64', 'arm64']
