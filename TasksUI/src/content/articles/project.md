# Project tools

## Project development environment

The project has been developed entirely on MacOS and all setup and tools are tailored for it. There is currently no support for developing on other operating systems.

It's been built using VSCode, and requires Docker to host the development database.

The UI is run locally with either the VSCode in-app browser or Firefox, with occasional validation in Chrome.

## Source control

GitHub was my natural choice for source control. Given it's a solo project I've pushed almost exclusively directly on the main branch, except when testing pipeline code where I chose not to preserve the history and squashed the finished code.

I've kept commit messages simple and succinct in case I need to refer to the history.

Once the project gained sufficient complexity I added prefixes to my commit message and have stuck to them rigorously:

- UI - changes within TasksUI
- API - changes within the parent TasksApi directory
- PROJ - changes to any project resources, such as the makefile
- IAC - changes within the .github and infra directories, includes any deployment related code like the archived .azcli setup scripts and the Cloudflare Edge Proxy Worker setup
- DOC - writing these articles

## Makefile

The Makefile sits in the root directory and has a series of commonly used commands for the project. It was added early on to simplify running any commands across the repo including running and testing across both the UI and API.

An all-in-one initial setup step was added to the makefile which creates all local secrets and sets up NSS for developing in Firefox.

## Git pre-commit hooks

A pre-commit hook runs the relevant checks based on which directories the staged changes are in: the .NET tests for API changes, and a type check plus the Vitest suite for UI changes. Since it's a personal project and I'm commit directly to main, this catches failures before they reach the deployment pipeline. The hook is installed as part of make setup step.
