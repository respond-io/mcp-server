# Changelog

## [4.0.0](https://github.com/respond-io/mcp-server/compare/v3.0.0...v4.0.0) (2026-08-06)


### ⚠ BREAKING CHANGES

* update HTTP mode handling and documentation for RESPONDIO_API_KEY

### Bug Fixes

* update HTTP mode handling and documentation for RESPONDIO_API_KEY ([d2bc6ee](https://github.com/respond-io/mcp-server/commit/d2bc6eeaefe61b9b71d1b0ebbb46b46ca3d31b62))

## [3.0.0](https://github.com/respond-io/mcp-server/compare/v2.0.0...v3.0.0) (2026-05-06)


### ⚠ BREAKING CHANGES

* migrate from axios to Respond.io TypeScript SDK

### Features

* Enhance token verification middleware to support tokens from query parameters ([bda0ee9](https://github.com/respond-io/mcp-server/commit/bda0ee932f249bb0cedfc4c7dcb629794d877fe6))
* expose templateComponents parameter in send_message tool ([e429367](https://github.com/respond-io/mcp-server/commit/e429367439666e1040ae27b808deef09496c2414))
* Integrate API_KEY into token verification and configuration ([70eeb37](https://github.com/respond-io/mcp-server/commit/70eeb37e9277063a8d5857d1c6cb88cf27312cc2))


### Bug Fixes

* Add .npmrc to package.json and update release-dev workflow to set publishConfig for GitHub Packages ([7a3f0e2](https://github.com/respond-io/mcp-server/commit/7a3f0e235639ae37f149380acc661e95b950372c))
* add a blank line for better readability in release-live.yml ([e40c564](https://github.com/respond-io/mcp-server/commit/e40c564121440dcf1c34e6e29d0b6240fa77296d))
* Add postbuild script to copy files and update package.json fields ([f437afe](https://github.com/respond-io/mcp-server/commit/f437afe259d9d6a7727d3b181b01f7deda03d93a))
* Add shebang to index.ts for executable script support ([f638dd8](https://github.com/respond-io/mcp-server/commit/f638dd8a55e9fe7628b7c72e98e51c22f5db8c83))
* Clean up package.json by removing the config field and update postbuild script to streamline bin entry assignment ([fda7ecc](https://github.com/respond-io/mcp-server/commit/fda7ecc3ecf20e8f0b261484d813968139e1802d))
* Configure GitHub Packages for [@respond-io](https://github.com/respond-io) in release workflow ([ddfd7a3](https://github.com/respond-io/mcp-server/commit/ddfd7a31c90d06b76777b238a3bf26e4dfbb3d9a))
* Improve token handling and streamline HttpStreamProtocol initialization ([745662f](https://github.com/respond-io/mcp-server/commit/745662f6db0377903c9cf479c980391efee2868d))
* prevent non-JSON output on stdout for MCP stdio transport ([9a35a37](https://github.com/respond-io/mcp-server/commit/9a35a37cdb2aa5330e1ba1bad0c02973a55e0d8c))
* Remove .config field from package.json in postbuild script ([b959c96](https://github.com/respond-io/mcp-server/commit/b959c969a2531c8ed3ad319cd64e25f9dd87155c))
* Remove postbuild script and update package.json to streamline build process and dependency management ([9df393d](https://github.com/respond-io/mcp-server/commit/9df393d12352452391814916119ed306f1cc6004))
* remove unused MCPServerOptions type casting in HttpStreamProtocol and StdioProtocol; simplify return statements in formatContactIdentifier ([2b41f4e](https://github.com/respond-io/mcp-server/commit/2b41f4efaf6cc3ce38fee35b3199a39d24400852))
* removed spaces ([f9efdb1](https://github.com/respond-io/mcp-server/commit/f9efdb1d9bea8083cffaa4ca0a05e85cd1f6f706))
* Test commit for checking npm publish release flow ([7dd550b](https://github.com/respond-io/mcp-server/commit/7dd550b9a13c14474cf4b1aa1eaf3e8e833ba625))
* Test commit for checking npm publish release flow ([a025262](https://github.com/respond-io/mcp-server/commit/a025262ca6478cca8a5c8637f1e71c7016c80660))
* update axios and its dependencies to latest versions in package-lock.json ([535f360](https://github.com/respond-io/mcp-server/commit/535f36083edaff524a51fd6d063456d6e1ad5fc6))
* update axios and its dependencies to latest versions in package-lock.json ([bde87c6](https://github.com/respond-io/mcp-server/commit/bde87c6e3430ec8af0a86962f793530a32a63f2f))
* update dependencies and devDependencies in package.json and package-lock.json ([3ff1f8b](https://github.com/respond-io/mcp-server/commit/3ff1f8b9dc7c76f29f1dcdbfc86c893051ed160a))
* Update qs package to 6.15.0 for security vulnerability fix ([292880b](https://github.com/respond-io/mcp-server/commit/292880b3b29d38667a7cf4b429a902d9dcc36bce))
* update qs package to version 6.15.0 in package-lock.json ([0e54202](https://github.com/respond-io/mcp-server/commit/0e542021b71806e8d56ad6c63b67d3d852ca462c))
* Update release-dev workflow to correctly publish tarball using package name and version ([52e0d0a](https://github.com/respond-io/mcp-server/commit/52e0d0abe8ac867b931cc33486b463a6918e8d5a))
* Update release-dev workflow to publish tarball to GitHub Packages and set NODE_AUTH_TOKEN environment variable ([1f73931](https://github.com/respond-io/mcp-server/commit/1f7393108ef850dc2f37db85e943f6e02165591f))
* Update release:dev script to use GitHub Packages registry and remove redundant npmrc override ([021d515](https://github.com/respond-io/mcp-server/commit/021d515bf8a724ca1010224474e82d7b30eea9bd))


### Code Refactoring

* migrate from axios to Respond.io TypeScript SDK ([b0bfdbe](https://github.com/respond-io/mcp-server/commit/b0bfdbed4ab5c62746d765c0f88eee5b16d27c54))

## [2.0.0](https://github.com/respond-io/mcp-server/compare/v1.2.0...v2.0.0) (2026-05-06)


### ⚠ BREAKING CHANGES

* migrate from axios to Respond.io TypeScript SDK

### Features

* Enhance token verification middleware to support tokens from query parameters ([bda0ee9](https://github.com/respond-io/mcp-server/commit/bda0ee932f249bb0cedfc4c7dcb629794d877fe6))
* expose templateComponents parameter in send_message tool ([e429367](https://github.com/respond-io/mcp-server/commit/e429367439666e1040ae27b808deef09496c2414))
* Integrate API_KEY into token verification and configuration ([70eeb37](https://github.com/respond-io/mcp-server/commit/70eeb37e9277063a8d5857d1c6cb88cf27312cc2))


### Bug Fixes

* Add .npmrc to package.json and update release-dev workflow to set publishConfig for GitHub Packages ([7a3f0e2](https://github.com/respond-io/mcp-server/commit/7a3f0e235639ae37f149380acc661e95b950372c))
* add a blank line for better readability in release-live.yml ([e40c564](https://github.com/respond-io/mcp-server/commit/e40c564121440dcf1c34e6e29d0b6240fa77296d))
* Add postbuild script to copy files and update package.json fields ([f437afe](https://github.com/respond-io/mcp-server/commit/f437afe259d9d6a7727d3b181b01f7deda03d93a))
* Add shebang to index.ts for executable script support ([f638dd8](https://github.com/respond-io/mcp-server/commit/f638dd8a55e9fe7628b7c72e98e51c22f5db8c83))
* Clean up package.json by removing the config field and update postbuild script to streamline bin entry assignment ([fda7ecc](https://github.com/respond-io/mcp-server/commit/fda7ecc3ecf20e8f0b261484d813968139e1802d))
* Configure GitHub Packages for [@respond-io](https://github.com/respond-io) in release workflow ([ddfd7a3](https://github.com/respond-io/mcp-server/commit/ddfd7a31c90d06b76777b238a3bf26e4dfbb3d9a))
* Improve token handling and streamline HttpStreamProtocol initialization ([745662f](https://github.com/respond-io/mcp-server/commit/745662f6db0377903c9cf479c980391efee2868d))
* prevent non-JSON output on stdout for MCP stdio transport ([9a35a37](https://github.com/respond-io/mcp-server/commit/9a35a37cdb2aa5330e1ba1bad0c02973a55e0d8c))
* Remove .config field from package.json in postbuild script ([b959c96](https://github.com/respond-io/mcp-server/commit/b959c969a2531c8ed3ad319cd64e25f9dd87155c))
* Remove postbuild script and update package.json to streamline build process and dependency management ([9df393d](https://github.com/respond-io/mcp-server/commit/9df393d12352452391814916119ed306f1cc6004))
* remove unused MCPServerOptions type casting in HttpStreamProtocol and StdioProtocol; simplify return statements in formatContactIdentifier ([2b41f4e](https://github.com/respond-io/mcp-server/commit/2b41f4efaf6cc3ce38fee35b3199a39d24400852))
* removed spaces ([f9efdb1](https://github.com/respond-io/mcp-server/commit/f9efdb1d9bea8083cffaa4ca0a05e85cd1f6f706))
* Test commit for checking npm publish release flow ([7dd550b](https://github.com/respond-io/mcp-server/commit/7dd550b9a13c14474cf4b1aa1eaf3e8e833ba625))
* Test commit for checking npm publish release flow ([a025262](https://github.com/respond-io/mcp-server/commit/a025262ca6478cca8a5c8637f1e71c7016c80660))
* update axios and its dependencies to latest versions in package-lock.json ([535f360](https://github.com/respond-io/mcp-server/commit/535f36083edaff524a51fd6d063456d6e1ad5fc6))
* update axios and its dependencies to latest versions in package-lock.json ([bde87c6](https://github.com/respond-io/mcp-server/commit/bde87c6e3430ec8af0a86962f793530a32a63f2f))
* Update clone command in README to use the correct repository URL ([26356c9](https://github.com/respond-io/mcp-server/commit/26356c9e71cd189542313b67a5d9b15a4afa3682))
* update dependencies and devDependencies in package.json and package-lock.json ([3ff1f8b](https://github.com/respond-io/mcp-server/commit/3ff1f8b9dc7c76f29f1dcdbfc86c893051ed160a))
* Update qs package to 6.15.0 for security vulnerability fix ([292880b](https://github.com/respond-io/mcp-server/commit/292880b3b29d38667a7cf4b429a902d9dcc36bce))
* update qs package to version 6.15.0 in package-lock.json ([0e54202](https://github.com/respond-io/mcp-server/commit/0e542021b71806e8d56ad6c63b67d3d852ca462c))
* Update release-dev workflow to correctly publish tarball using package name and version ([52e0d0a](https://github.com/respond-io/mcp-server/commit/52e0d0abe8ac867b931cc33486b463a6918e8d5a))
* Update release-dev workflow to publish tarball to GitHub Packages and set NODE_AUTH_TOKEN environment variable ([1f73931](https://github.com/respond-io/mcp-server/commit/1f7393108ef850dc2f37db85e943f6e02165591f))
* Update release:dev script to use GitHub Packages registry and remove redundant npmrc override ([021d515](https://github.com/respond-io/mcp-server/commit/021d515bf8a724ca1010224474e82d7b30eea9bd))


### Code Refactoring

* migrate from axios to Respond.io TypeScript SDK ([b0bfdbe](https://github.com/respond-io/mcp-server/commit/b0bfdbed4ab5c62746d765c0f88eee5b16d27c54))

## [1.2.0](https://github.com/respond-io/mcp-server/compare/v1.1.0...v1.2.0) (2026-02-27)


### Features

* expose templateComponents parameter in send_message tool ([e429367](https://github.com/respond-io/mcp-server/commit/e429367439666e1040ae27b808deef09496c2414))


### Bug Fixes

* update dependencies and devDependencies in package.json and package-lock.json ([3ff1f8b](https://github.com/respond-io/mcp-server/commit/3ff1f8b9dc7c76f29f1dcdbfc86c893051ed160a))

## [1.1.0](https://github.com/respond-io/mcp-server/compare/v1.0.1...v1.1.0) (2026-02-16)


### Features

* Enhance token verification middleware to support tokens from query parameters ([bda0ee9](https://github.com/respond-io/mcp-server/commit/bda0ee932f249bb0cedfc4c7dcb629794d877fe6))
* Integrate API_KEY into token verification and configuration ([70eeb37](https://github.com/respond-io/mcp-server/commit/70eeb37e9277063a8d5857d1c6cb88cf27312cc2))


### Bug Fixes

* Improve token handling and streamline HttpStreamProtocol initialization ([745662f](https://github.com/respond-io/mcp-server/commit/745662f6db0377903c9cf479c980391efee2868d))
* Update qs package to 6.15.0 for security vulnerability fix ([292880b](https://github.com/respond-io/mcp-server/commit/292880b3b29d38667a7cf4b429a902d9dcc36bce))
* update qs package to version 6.15.0 in package-lock.json ([0e54202](https://github.com/respond-io/mcp-server/commit/0e542021b71806e8d56ad6c63b67d3d852ca462c))

## [1.0.1](https://github.com/respond-io/mcp-server/compare/v1.0.0...v1.0.1) (2026-02-11)


### Bug Fixes

* Test commit for checking npm publish release flow ([7dd550b](https://github.com/respond-io/mcp-server/commit/7dd550b9a13c14474cf4b1aa1eaf3e8e833ba625))
* Test commit for checking npm publish release flow ([a025262](https://github.com/respond-io/mcp-server/commit/a025262ca6478cca8a5c8637f1e71c7016c80660))

## [1.0.0](https://github.com/respond-io/mcp-server/compare/v0.1.0...v1.0.0) (2026-02-11)


### ⚠ BREAKING CHANGES

* migrate from axios to Respond.io TypeScript SDK

### Bug Fixes

* Add .npmrc to package.json and update release-dev workflow to set publishConfig for GitHub Packages ([7a3f0e2](https://github.com/respond-io/mcp-server/commit/7a3f0e235639ae37f149380acc661e95b950372c))
* Add postbuild script to copy files and update package.json fields ([f437afe](https://github.com/respond-io/mcp-server/commit/f437afe259d9d6a7727d3b181b01f7deda03d93a))
* Add shebang to index.ts for executable script support ([f638dd8](https://github.com/respond-io/mcp-server/commit/f638dd8a55e9fe7628b7c72e98e51c22f5db8c83))
* Clean up package.json by removing the config field and update postbuild script to streamline bin entry assignment ([fda7ecc](https://github.com/respond-io/mcp-server/commit/fda7ecc3ecf20e8f0b261484d813968139e1802d))
* Configure GitHub Packages for [@respond-io](https://github.com/respond-io) in release workflow ([ddfd7a3](https://github.com/respond-io/mcp-server/commit/ddfd7a31c90d06b76777b238a3bf26e4dfbb3d9a))
* prevent non-JSON output on stdout for MCP stdio transport ([9a35a37](https://github.com/respond-io/mcp-server/commit/9a35a37cdb2aa5330e1ba1bad0c02973a55e0d8c))
* Remove .config field from package.json in postbuild script ([b959c96](https://github.com/respond-io/mcp-server/commit/b959c969a2531c8ed3ad319cd64e25f9dd87155c))
* Remove postbuild script and update package.json to streamline build process and dependency management ([9df393d](https://github.com/respond-io/mcp-server/commit/9df393d12352452391814916119ed306f1cc6004))
* update axios and its dependencies to latest versions in package-lock.json ([535f360](https://github.com/respond-io/mcp-server/commit/535f36083edaff524a51fd6d063456d6e1ad5fc6))
* update axios and its dependencies to latest versions in package-lock.json ([bde87c6](https://github.com/respond-io/mcp-server/commit/bde87c6e3430ec8af0a86962f793530a32a63f2f))
* Update release-dev workflow to correctly publish tarball using package name and version ([52e0d0a](https://github.com/respond-io/mcp-server/commit/52e0d0abe8ac867b931cc33486b463a6918e8d5a))
* Update release-dev workflow to publish tarball to GitHub Packages and set NODE_AUTH_TOKEN environment variable ([1f73931](https://github.com/respond-io/mcp-server/commit/1f7393108ef850dc2f37db85e943f6e02165591f))
* Update release:dev script to use GitHub Packages registry and remove redundant npmrc override ([021d515](https://github.com/respond-io/mcp-server/commit/021d515bf8a724ca1010224474e82d7b30eea9bd))


### Code Refactoring

* migrate from axios to Respond.io TypeScript SDK ([b0bfdbe](https://github.com/respond-io/mcp-server/commit/b0bfdbed4ab5c62746d765c0f88eee5b16d27c54))
