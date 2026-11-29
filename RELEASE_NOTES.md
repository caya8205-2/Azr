## Azr 0.3.1

Changes since [v0.3.0](https://github.com/caya8205-2/Azr/releases/tag/v0.3.0).

### Packages

- `Azr-Setup-Windows11-x64.exe` for Windows 11 x64 (build 22000 or later).
- `Azr-Setup-Windows10-x64.exe` Windows 10 22H2 x64 compatibility preview.
- `Azr-Windows-x64-Portable.zip` contains both executables, DLLs, fonts, and branding.
- `SHA256SUMS.txt` to verify your download.

### Added

- Add two Quick Search actions (`cbfa067`)
- Add an Indonesian README (`2aa8a58`)

### Fixed

- Keep the hover-only reveal zone at the edge (`9504d0e`)
- Keep the active settings page listed while searching (`d97dc59`)

### Changed

- Group tray rows by app instead of by executable path (`666c04f`)
- Publish releases from CI when the workspace version changes (`a997d99`)

### Other

- Check for updates through a release manifest (`3e5dcd5`)

The installers install for the current user in `%LOCALAPPDATA%\Programs\Azr` and
bundle the required Visual C++ runtime. Executables are unsigned.
