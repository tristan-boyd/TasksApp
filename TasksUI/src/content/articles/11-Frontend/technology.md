# tech overview

## React + Typescript

I've almost exclusively worked in React front ends professionally besides some early work in ASP.NET Web Forms in VB. Given the continued dominance of React it was an easy choice for me to sharpen my skills in it rather then trying something new.

Typescript was the only choice for me language wise. I first cut my teeth in the strongly-typed .NET world and so it was joyous when Typescript matured and I will always advocate for it ahead of Javascript in all but the most extreme situations.

## Build tools

With Create React App no longer maintained, Vite and Next.js were considered. Ultimately <strong>Vite</strong> was picked for the simplicity and scope of the project as I'd never built a project in either and it was entirely fit for purpose.

For package manager I'd used both npm and yarn extensively so it was nice to try the new popular <strong>pnpm</strong> especially given the reduced storage footprint and rapid install and build speeds.

## Component library

The UI uses components taken from [shadcn/ui](https://ui.shadcn.com/). I was originally only familiar with package-based libraries such as Material UI, ANTD and in-house enterprise component libraries, so a copy-and-own distribution model component type was selected both for experience, and because it strongly aligned with my project - lightweight with features enough to support all my iniital concepts.

Icons came from [Lucide for React](https://lucide.dev/guide/react/) as the natural partner to shadcn/ui.

## CSS framework

Chosing shadcn/ui made the decision to pick Tailwind CSS very straightforward given their close relatonship, and given I'd never used it and how dominant it is across web it was the obvious option.
