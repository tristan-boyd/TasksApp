# Introduction

## Project overview

This is a project management app with a React frontend and ASP.NET backend hosted on Azure. It's a solo project built by [me](https://github.com/tristan-boyd).

## Original purpose and approach

This project started as a simple task/ project managing app as a way to flex my programming muscles and play with some new tech.

The original project plan was to have something that would let me build a React UI, an ASP.NET API as the BFF, implement a bunch of features and functionality with a range of tools, get it running on the cloud, and eventually implement a full CI/CD system.

To help organise the direction of work Claude was used to build out a plan of 10 phases, each an MVP of a major functional milestone.

## Articles overview

These articles serve as project documentation going through the technologies and patterns used and reflecting on the processes and decisions involved. Part devlog, part ADR.

## Project organisation

The API is in a layered structure loosely following [Clean Architecture](https://milanjovanovic.tech/blog/clean-architecture-dotnet) with some liberties taken - all entities and DTOs are grouped together in the Models directory for example. There are improvements that could be made but they're low priority given the small project size.

The UI is largely organised into a feature/ vertical slice layout.
