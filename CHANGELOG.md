# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.1.0] - 2025-01-08

### Added
- Comprehensive test suite for core functionality and React components
- Configuration system for customizable behavior (`setConfig`, `getConfig`, `resetConfig`)
- JSDoc comments throughout the codebase for better developer experience
- Debug logging capabilities via configuration
- Type exports for better TypeScript integration
- Coverage reporting in test suite
- Tests added to CI pipeline

### Changed
- **BREAKING**: Minimum Node.js version increased from 16.x to 18.x
- Updated all dependencies to latest versions:
  - Nx packages: 21.0.3 → 22.0.2
  - TypeScript: 5.8.3 → 5.9.3
  - ESLint: 9.26.0 → 9.39.1
  - Jest: 29.7.0 → 30.2.0
  - Prettier: 3.5.3 → 3.6.2
  - And many more (see package.json for full list)
- Improved error handling with more descriptive messages
- Enhanced TypeScript types with stricter null checks
- Better React component prop types

### Fixed
- Jest configuration for ESM modules
- Test setup for React Testing Library
- Type safety improvements across the codebase

### Documentation
- Updated README with latest features
- Added CHANGELOG.md for version history
- Improved inline code documentation with JSDoc
- Better API reference documentation

## [1.0.1] - Previous Release

### Added
- Initial release of WAO library
- Core optimization features
- React integration
- Basic documentation

[1.1.0]: https://github.com/stunt-double/wao/compare/v1.0.1...v1.1.0
[1.0.1]: https://github.com/stunt-double/wao/releases/tag/v1.0.1
