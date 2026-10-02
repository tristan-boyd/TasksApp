# Project tools

## Source control

Github was my natural choice for source control. Given it's a solo project I've pushed almost exclustively directly on the main branch, except when testing pipeline code where I chose not to preserve the history and squashed the finsihed code.

I've kept commit messages simple and succinct in case I need to refer to the history.

Once the project gained sufficient complexity I added prefixes to my commit message and have stuck to them rigiously:

- UI - changes within TasksUI
- API - changes within the parent TasksApi directory
- PROJ - changes to any project resources, such as the makefile
- IAC - changes within the .github and infra directories, includes any deployment related code like the archived .azcli setup scripts
- DOC - writing these articles

## Makefile

The Makefile sits in the root directoy and has a series of commonly used commands for the project. It was added early on to simplify running any commands across the repo including running and testing across both the UI and API.
