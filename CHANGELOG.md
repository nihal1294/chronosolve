# Changelog

## [0.9.1](https://github.com/nihal1294/chronosolve/compare/v0.9.0...v0.9.1) (2026-12-29)

### Security and compatibility

* Updated Papa Parse to 5.7.2 to prevent certain quoted CSV files from freezing the import screen. [Security advisory](https://github.com/advisories/GHSA-2m3w-6mh6-8j3w)
* Updated React Router, Tauri and the bundled solver dependencies. [#54](https://github.com/nihal1294/chronosolve/pull/54), [#55](https://github.com/nihal1294/chronosolve/pull/55)
* Preserved support for empty YAML workspaces and merge keys, and adjusted guided tour and help hint placement. [#55](https://github.com/nihal1294/chronosolve/pull/55)

Existing timetable files need no migration.

## [0.9.0](https://github.com/nihal1294/chronosolve/compare/v0.8.0...v0.9.0) (2026-08-16)


### Features

* **app:** calendar (ICS) export and printable master PDF report ([#40](https://github.com/nihal1294/chronosolve/issues/40)) ([0005358](https://github.com/nihal1294/chronosolve/commit/0005358ce734d104ef5eb06ad08f2bb6e51f9b3a))
* **app:** unplace a session and hand it back to the scheduler ([#46](https://github.com/nihal1294/chronosolve/issues/46)) ([1208e33](https://github.com/nihal1294/chronosolve/commit/1208e335562188694fe02cddbba717e8837cb661))

## [0.8.0](https://github.com/nihal1294/chronosolve/compare/v0.7.0...v0.8.0) (2026-07-19)


### Features

* **app+solver:** Room reassignment, edit persistence, undo/redo ([#37](https://github.com/nihal1294/chronosolve/issues/37)) ([43d3e01](https://github.com/nihal1294/chronosolve/commit/43d3e010ce36566a8743e320e65454662b23799b))
* **app:** M8a manual-edit override model + mirrored conflict checker ([#34](https://github.com/nihal1294/chronosolve/issues/34)) ([39958bf](https://github.com/nihal1294/chronosolve/commit/39958bfc2e3ac0d578e1094cb543bba9e2b7a68f))
* **app:** M8b drag-to-move with live conflict flagging + score refresh ([#36](https://github.com/nihal1294/chronosolve/issues/36)) ([1e7c070](https://github.com/nihal1294/chronosolve/commit/1e7c0701c33853ed18cba63b626bbfaae98e356b))
* **app:** re-run the scheduler around locked and edited sessions ([#38](https://github.com/nihal1294/chronosolve/issues/38)) ([9e75073](https://github.com/nihal1294/chronosolve/commit/9e7507322c27416209db6ca278339351be102d0d))


### Bug Fixes

* **app:** conflict checker keeps every roomless entry visible ([43d3e01](https://github.com/nihal1294/chronosolve/commit/43d3e010ce36566a8743e320e65454662b23799b))
* **app:** palette releases focus before running a command ([43d3e01](https://github.com/nihal1294/chronosolve/commit/43d3e010ce36566a8743e320e65454662b23799b))

## [0.7.0](https://github.com/nihal1294/chronosolve/compare/v0.6.0...v0.7.0) (2026-07-07)


### Features

* **solver+app:** M7.5 score base teacher preferences and expose polish end-to-end ([#32](https://github.com/nihal1294/chronosolve/issues/32)) ([675a760](https://github.com/nihal1294/chronosolve/commit/675a760c5e54028eff10efbd4e2d3da20e516abc))

## [0.6.0](https://github.com/nihal1294/chronosolve/compare/v0.5.0...v0.6.0) (2026-07-06)


### Features

* **solver:** M7.4 scorer advanced-rule awareness ([#30](https://github.com/nihal1294/chronosolve/issues/30)) ([fff3287](https://github.com/nihal1294/chronosolve/commit/fff3287e8ea7524b27d08a86f82b836566b33ac9))

## [0.5.0](https://github.com/nihal1294/chronosolve/compare/v0.4.0...v0.5.0) (2026-07-02)


### Features

* **app:** M7.3b infeasibility panel + one-click soften ([#29](https://github.com/nihal1294/chronosolve/issues/29)) ([8ad7112](https://github.com/nihal1294/chronosolve/commit/8ad7112e13382787d618ff625d20ba2e160ad654))
* **solver:** M7.3a soften-to-preference backend ([#27](https://github.com/nihal1294/chronosolve/issues/27)) ([89775e6](https://github.com/nihal1294/chronosolve/commit/89775e62c36abf31e193ba5c455ed7b7e1ded332))

## [0.4.0](https://github.com/nihal1294/chronosolve/compare/v0.3.0...v0.4.0) (2026-06-29)


### Features

* **app:** M7.2 advanced rule-authoring UI ([#25](https://github.com/nihal1294/chronosolve/issues/25)) ([d245a74](https://github.com/nihal1294/chronosolve/commit/d245a74ac35270a2c20ab95797b8251a7a6fdc86))

## [0.3.0](https://github.com/nihal1294/chronosolve/compare/v0.2.0...v0.3.0) (2026-06-22)


### Features

* **solver:** M7.1 constraint rule engine - 12 advanced rules + assumption naming ([#20](https://github.com/nihal1294/chronosolve/issues/20)) ([2ac0f04](https://github.com/nihal1294/chronosolve/commit/2ac0f04fd48b156cb938b285d40c92565804d011))

## [0.2.0](https://github.com/nihal1294/chronosolve/compare/v0.1.0...v0.2.0) (2026-06-22)


### Features

* desktop app M6 - unified "How to Use" help (guided tour + ambient hints) ([#17](https://github.com/nihal1294/chronosolve/issues/17)) ([6caef0d](https://github.com/nihal1294/chronosolve/commit/6caef0da3f76d5b706d106a60ca9d5ca5a9c8f0d))
