# Changelog

## [0.5.0](https://github.com/respond-io/mcp-server/compare/v0.4.2...v0.5.0) (2026-08-06)


### ⚠ BREAKING CHANGES

* update HTTP mode handling and documentation for RESPONDIO_API_KEY

### Bug Fixes

* update HTTP mode handling and documentation for RESPONDIO_API_KEY ([d2bc6ee](https://github.com/respond-io/mcp-server/commit/d2bc6eeaefe61b9b71d1b0ebbb46b46ca3d31b62))

## [0.4.2](https://github.com/respond-io/mcp-server/compare/v0.4.1...v0.4.2) (2026-05-06)


### Bug Fixes

* remove unused MCPServerOptions type casting in HttpStreamProtocol and StdioProtocol; simplify return statements in formatContactIdentifier ([2b41f4e](https://github.com/respond-io/mcp-server/commit/2b41f4efaf6cc3ce38fee35b3199a39d24400852))

## [0.4.1](https://github.com/respond-io/mcp-server/compare/v0.4.0...v0.4.1) (2026-05-06)


### Bug Fixes

* add a blank line for better readability in release-live.yml ([e40c564](https://github.com/respond-io/mcp-server/commit/e40c564121440dcf1c34e6e29d0b6240fa77296d))
* removed spaces ([f9efdb1](https://github.com/respond-io/mcp-server/commit/f9efdb1d9bea8083cffaa4ca0a05e85cd1f6f706))

## [0.4.0](https://github.com/respond-io/mcp-server/compare/v0.3.0...v0.4.0) (2026-02-27)


### Features

* expose templateComponents parameter in send_message tool ([e429367](https://github.com/respond-io/mcp-server/commit/e429367439666e1040ae27b808deef09496c2414))


### Bug Fixes

* update dependencies and devDependencies in package.json and package-lock.json ([3ff1f8b](https://github.com/respond-io/mcp-server/commit/3ff1f8b9dc7c76f29f1dcdbfc86c893051ed160a))
* Update qs package to 6.15.0 for security vulnerability fix ([292880b](https://github.com/respond-io/mcp-server/commit/292880b3b29d38667a7cf4b429a902d9dcc36bce))
* update qs package to version 6.15.0 in package-lock.json ([0e54202](https://github.com/respond-io/mcp-server/commit/0e542021b71806e8d56ad6c63b67d3d852ca462c))

## [0.3.0](https://github.com/respond-io/mcp-server/compare/v0.2.11...v0.3.0) (2026-02-16)


### Features

* Enhance token verification middleware to support tokens from query parameters ([bda0ee9](https://github.com/respond-io/mcp-server/commit/bda0ee932f249bb0cedfc4c7dcb629794d877fe6))
* Integrate API_KEY into token verification and configuration ([70eeb37](https://github.com/respond-io/mcp-server/commit/70eeb37e9277063a8d5857d1c6cb88cf27312cc2))


### Bug Fixes

* Improve token handling and streamline HttpStreamProtocol initialization ([745662f](https://github.com/respond-io/mcp-server/commit/745662f6db0377903c9cf479c980391efee2868d))
* Resolve Claude Desktop compatibility issues with token handling ([b71a157](https://github.com/respond-io/mcp-server/commit/b71a157359cdf5554b230a2d75c4359cbf263b61))
* Test commit for checking npm publish release flow ([7dd550b](https://github.com/respond-io/mcp-server/commit/7dd550b9a13c14474cf4b1aa1eaf3e8e833ba625))
* Test commit for checking npm publish release flow ([a025262](https://github.com/respond-io/mcp-server/commit/a025262ca6478cca8a5c8637f1e71c7016c80660))
* update axios and its dependencies to latest versions in package-lock.json ([535f360](https://github.com/respond-io/mcp-server/commit/535f36083edaff524a51fd6d063456d6e1ad5fc6))
* update axios and its dependencies to latest versions in package-lock.json ([bde87c6](https://github.com/respond-io/mcp-server/commit/bde87c6e3430ec8af0a86962f793530a32a63f2f))

## [0.2.11](https://github.com/respond-io/mcp-server/compare/v0.2.10...v0.2.11) (2026-02-05)


### Bug Fixes

* prevent non-JSON output on stdout for MCP stdio transport ([9f73c00](https://github.com/respond-io/mcp-server/commit/9f73c00a8c574fa8fae0dcf66e774c14ad1ddfa7))
* prevent non-JSON output on stdout for MCP stdio transport ([9a35a37](https://github.com/respond-io/mcp-server/commit/9a35a37cdb2aa5330e1ba1bad0c02973a55e0d8c))

## [0.2.10](https://github.com/respond-io/mcp-server/compare/v0.2.9...v0.2.10) (2026-02-05)


### Bug Fixes

* Add shebang to index.ts for executable script support ([ccff54c](https://github.com/respond-io/mcp-server/commit/ccff54c76950711eabd1fafbc18c0bae7c3432bf))
* Add shebang to index.ts for executable script support ([f638dd8](https://github.com/respond-io/mcp-server/commit/f638dd8a55e9fe7628b7c72e98e51c22f5db8c83))

## [0.2.9](https://github.com/respond-io/mcp-server/compare/v0.2.8...v0.2.9) (2026-02-05)


### Bug Fixes

* Remove postbuild script and update package.json to streamline build process and dependency management ([0284d4a](https://github.com/respond-io/mcp-server/commit/0284d4a197bd6f2442efd3f8a4aecc384a6495c9))
* Remove postbuild script and update package.json to streamline build process and dependency management ([9df393d](https://github.com/respond-io/mcp-server/commit/9df393d12352452391814916119ed306f1cc6004))

## [0.2.8](https://github.com/respond-io/mcp-server/compare/v0.2.7...v0.2.8) (2026-02-05)


### Bug Fixes

* Update release-dev workflow to correctly publish tarball using package name and version ([c02869f](https://github.com/respond-io/mcp-server/commit/c02869f83329a4d06503a5a2714a6f78f53d55cc))
* Update release-dev workflow to correctly publish tarball using package name and version ([52e0d0a](https://github.com/respond-io/mcp-server/commit/52e0d0abe8ac867b931cc33486b463a6918e8d5a))

## [0.2.7](https://github.com/respond-io/mcp-server/compare/v0.2.6...v0.2.7) (2026-02-05)


### Bug Fixes

* Update release-dev workflow to publish tarball to GitHub Packages and set NODE_AUTH_TOKEN environment variable ([9420063](https://github.com/respond-io/mcp-server/commit/9420063309c1a3a72e2afb4c44fea7fe5c14efb8))
* Update release-dev workflow to publish tarball to GitHub Packages and set NODE_AUTH_TOKEN environment variable ([1f73931](https://github.com/respond-io/mcp-server/commit/1f7393108ef850dc2f37db85e943f6e02165591f))

## [0.2.6](https://github.com/respond-io/mcp-server/compare/v0.2.5...v0.2.6) (2026-02-05)


### Bug Fixes

* Add .npmrc to package.json and update release-dev workflow to set publishConfig for GitHub Packages ([926cd2b](https://github.com/respond-io/mcp-server/commit/926cd2bcd6a54a03ea098a870d95b2a20147dfee))
* Add .npmrc to package.json and update release-dev workflow to set publishConfig for GitHub Packages ([7a3f0e2](https://github.com/respond-io/mcp-server/commit/7a3f0e235639ae37f149380acc661e95b950372c))

## [0.2.5](https://github.com/respond-io/mcp-server/compare/v0.2.4...v0.2.5) (2026-02-05)


### Bug Fixes

* Clean up package.json by removing the config field and update postbuild script to streamline bin entry assignment ([0198554](https://github.com/respond-io/mcp-server/commit/01985544dcc3ace90cf20c406683cb82cfae3930))
* Clean up package.json by removing the config field and update postbuild script to streamline bin entry assignment ([fda7ecc](https://github.com/respond-io/mcp-server/commit/fda7ecc3ecf20e8f0b261484d813968139e1802d))

## [0.2.4](https://github.com/respond-io/mcp-server/compare/v0.2.3...v0.2.4) (2026-02-05)


### Bug Fixes

* Remove .config field from package.json in postbuild script ([929ab73](https://github.com/respond-io/mcp-server/commit/929ab733f98f5edd2acb8f51956f289d57aa6e8c))
* Remove .config field from package.json in postbuild script ([b959c96](https://github.com/respond-io/mcp-server/commit/b959c969a2531c8ed3ad319cd64e25f9dd87155c))

## [0.2.3](https://github.com/respond-io/mcp-server/compare/v0.2.2...v0.2.3) (2026-02-05)


### Bug Fixes

* Update release:dev script to use GitHub Packages registry and remove redundant npmrc override ([cf198e0](https://github.com/respond-io/mcp-server/commit/cf198e04d6546a373041193c030111c6d93a3362))
* Update release:dev script to use GitHub Packages registry and remove redundant npmrc override ([021d515](https://github.com/respond-io/mcp-server/commit/021d515bf8a724ca1010224474e82d7b30eea9bd))

## [0.2.2](https://github.com/respond-io/mcp-server/compare/v0.2.1...v0.2.2) (2026-02-05)


### Bug Fixes

* Configure GitHub Packages for [@respond-io](https://github.com/respond-io) in release workflow ([3990ea6](https://github.com/respond-io/mcp-server/commit/3990ea6602e0cb244fd8022c77b601fcdad20d0d))
* Configure GitHub Packages for [@respond-io](https://github.com/respond-io) in release workflow ([ddfd7a3](https://github.com/respond-io/mcp-server/commit/ddfd7a31c90d06b76777b238a3bf26e4dfbb3d9a))

## [0.2.1](https://github.com/respond-io/mcp-server/compare/v0.2.0...v0.2.1) (2026-02-05)


### Bug Fixes

* Add postbuild script to copy files and update package.json fields ([f437afe](https://github.com/respond-io/mcp-server/commit/f437afe259d9d6a7727d3b181b01f7deda03d93a))

## [0.2.0](https://github.com/respond-io/mcp-server/compare/v0.1.0...v0.2.0) (2026-02-05)


### ⚠ BREAKING CHANGES

* migrate from axios to Respond.io TypeScript SDK

### Bug Fixes

* Update clone command in README to use the correct repository URL ([26356c9](https://github.com/respond-io/mcp-server/commit/26356c9e71cd189542313b67a5d9b15a4afa3682))


### Code Refactoring

* migrate from axios to Respond.io TypeScript SDK ([b0bfdbe](https://github.com/respond-io/mcp-server/commit/b0bfdbed4ab5c62746d765c0f88eee5b16d27c54))
