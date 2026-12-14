# Roadmap

There's always more I want to do, and often features and improvements I haven't had capacity to finish yep. Some tasks are too big to do casually, and others were passed over for work I felt was more valuable to my own development in the moment. This article is a list of tasks I'd like to complete in the project in no particular order.

## Finish articles

These articles are all a work in progress and have to be expanded, checked and edited before I'm happy to call them complete. There's plenty of specific tasks within this including go through my git history to check I'm not missing anything major, fact-check my statements, and expand many sections.

## Public task board to show project backlog

Another major task as part of finishing up these articles is I'd like to convert my backlog (including the tasks listed in this roadmap and my private backlog) into a public task board using the app components to give a clearer view of my work and progress.

## Article sub-heading links

A specific piece of functionality I'd like to expand is links within the documentation. I'd need to expand the content engine to enable linking to sub-headings, then go through and make links where appropriate. This would benefit a lot of articles, giving direct context to areas covered in other sections.

## Demo project board

Since this is designed first and foremost to be a low-friction demonstration of technology instead of a fully functioning project management application I'd like to add a demo project account. This would be accessible without creating an account to show the app's features more easily.

## Warm database on homepage load

With the current cold-start taking roughly a minute it would be great to get that loading as soon as a user lands on the homepage. The current plan is to add a simple database request to a health endpoint and hit that when the homepage is loaded.

## UI layout

The UI layout is still very plane and barely functional in some circumstances. There are many changes that could be made to improve it, some quick and easy and others much larger. Some tasks include:

- Update the general app styles more generally as the current style is very utilitarian and doesn't have much personality.
- Improve responsiveness over different resolutions and screen sizes. The tasks lists in the project page are handled especially poorly in some resolutions.
- Update the article page for better readability.

## User input field validation

The input fields currently accept entirely invalid data (such as inappropriate passwords) without warning, leading to substandard user experiences. There are multiple TODOs within the code itself marking some of the areas where validation is needed. The react-hook-form library was added for this purpose but has not yet been implemented.

## Dark mode toggle

The page is currently set to run on dark/light based on the browser's settings but this hasn't been validated and a toggle would be a very easy piece of work which would enable both validation and user customisation.

## Increase observability in API

Structured logging and telemetry need to be added. They were not a high priority while the app was simple with easily identifiable problems, however the app has grown to where logging would greatly benefit future work.

## Expand tests

Tests in this app were deprioritised in favour of playing with speed and getting to play with more new tech. I'd be valuable to return to expand the coverage of the tests to bring it more in line with my standards, and add some more tooling like coverage reporting.

## Add accessibility

There's currently no accessibility support across the UI. The app would greatly benefit from an assessment and for at least major issues to be resolved.

## Port the app to AWS

Now that the project's running well on Azure I plan to port it to similarly run on AWS in the future.

## Minimal APIs

I'd like to convert all of my controllers into minimal APIs for practice and to bring the in line with more modern ASP.NET standards. This is also a step required to convert the API to AOT compilation.

## AOT compilation

This is more for practice and the challenge than for the benefit it would provide. Converting the API to Ahead Of Time (AOT) compilation would allow me to deploy it as an Azure Function and ideally drastically reduce the cold start time of the app.

## Fix outstanding todos:

I've added many TODOs through the process of working on this app, often when I find something that needs doing that's lower priority than the current tasks I'm working on. Being a personal project I've often prioritised more interesting work or immediate progress over tasks that would be necessary in a more professional context. Some of the types of tasks I've added TODOs for:

- Improving observability, such as adding logging across unhappy paths
- Adding custom error components within the ErrorBoundary and Routes classes
- Expanding test classes with only partial coverage
