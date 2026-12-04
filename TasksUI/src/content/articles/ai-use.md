# AI use

This was my first time using AI extensively on a coding project. I'd used AI tools in previous roles, but never as a constant companion across a whole build.

Because this project was as much about learning as about the finished app, I wanted to stay hands-on. For most of development I used AI as a pair programmer rather than a code generator. I asked it for suggestions, had it talk through unfamiliar concepts, and had it review code I'd written myself.

Later in the project I started having it write larger pieces of code, such as the first version of the content engine, which I reviewed and rewrote as needed.

## Tools

### Claude

After exploring the options for AI assistants, I opted for the Pro tier of Claude as it looked marginally more in line with the project requirements, although it seemed like any major AI tool would have been adequate for the task.

I originally started with the Claude app solely for back-and-forth discussions, then after a couple of weeks of development added the VS Code extension for direct code analysis and discussion.

### GitHub Copilot

GitHub Copilot was used early on as it came out of the box in VS Code with a modest amount of free credits.

## Usage limits

On Claude Pro, my usage stayed low across the project. Most days I used well under 5% of my daily limit, and the most I recorded was between 10% and 15%.

GitHub Copilot's free tier went the other way. With default settings I used up the whole allowance within a couple of days. By then I'd decided the tool wasn't adding much for me, and I wanted more practice typing out code myself rather than letting it autocomplete, so I disabled it. I never tried the paid version or changed the settings to save autocomplete for when I wanted it.

## Working with Claude

I prioritised hand-writing code for the vast majority of this project, especially in the early stages. When coding in this way I used Claude more as a pair programmer when needed, using it to generate ideas and suggestions and review changes I made.

### Asking for the right kind of help

One of the first techniques I needed to employ was being explicit about the response I wanted from Claude. More often than not when asked a question it would default to building a solution or suggesting in-line changes without discussion, which was at odds with my goal of having hands-on practice coding and prioritising learning over code output.

### Sounding board

I found it an effective sounding board for questions and discussions, and while it often produced inconsistencies and occasional outright inaccuracies I found its input worthwhile in most circumstances. If I had an assumption, I found it useful for validating it, expanding my understanding or finding external sources that discussed the problem in depth.

### Finding resources

I found Claude an upgrade over Google for finding relevant resources. Finding good articles and discussions about a problem or tool often takes a lot of time and effort, and Claude was able to consistently produce results more effectively than manually searching.

### Finding example codebases

Another good use was asking it to find codebases solving similar problems or implementing similar technologies to mine. I've always learned fastest through seeing live examples, so quickly finding relevant public repos which implemented code I was unfamiliar with saved me a lot of time. That said, these were probably the least consistent answers I got from Claude, with the linked codebases often being too dissimilar or outright irrelevant to my problem or the tools I wanted to use.

### Troubleshooting

One of the most useful things I found Claude could do in the project was troubleshooting issues. There were multiple times where I hit a roadblock without any immediate avenues to explore to find a solution. Historically, that meant an open-ended process of building context around the problem, understanding the specifics and validating assumptions. Claude more often than not identified the issues in a matter of minutes, when by hand they might have taken hours to solve.

For example, at one point logging in worked in production on Firefox but not on Chrome, which returned 401s. This was before I'd set up Cloudflare, so the UI and API were on different domains and the HttpOnly auth cookies were set to `SameSite=None`. Claude identified in under a minute that the difference came from how the two browsers handle third-party cookies, and this led me to set up a Cloudflare Worker as a reverse proxy in front of both services.

I see this as a double-edged sword: it lets me jump straight to the solution, learning only the context I need and saving time, but it also means I miss the wider context around a problem, which is where a lot of broader understanding comes from. It also risks dulling troubleshooting skills, as I've always found solving complicated bugs by hand teaches both determination and lateral thinking. This is something I'll continue to be mindful of going forward, spending more time debugging myself when time allows, and keeping a list of areas to come back to and study in more depth when the answer is outside of my understanding.

### Generating code

Later on, when I started to use it to generate code, I found it took a great deal more effort; as the process is basically peer-reviewing it came with the usual effort of building context around unfamiliar code and having to be very intentional to interrogate all choices and styles used. Often the code provided was inconsistent with the conventions I was using, and sometimes even followed outright poor practices like producing hidden side effects on passed-in reference parameters.

I also found I had to resist the urge to accept a solution that worked on the surface but that I didn't fully understand.

Over time I adjusted my approach to make it easier on myself and reduce the risk of missing problems. Breaking problems down into smaller pieces was a big help, and getting fresh conversations to critically review generated code, sometimes with specific lenses such as security or code cleanliness, was often a helpful way to start a review of a larger suggested change.
