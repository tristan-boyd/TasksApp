# Retrospective

This project started in July 2026 as a way to build hands-on full-stack experience with a simple React and ASP.NET app. Since then it has grown greatly in scope with deployment to Azure, infrastructure as code (IaC) with Terraform, and CI/CD with GitHub Actions being added along the way. This article looks back on what worked, what didn't, what I'd do differently, and the lessons I'm taking into future projects.

## What went well

### Letting the scope evolve

I'm happy with how the project progressed throughout its development. It grew and changed a lot, but I don't regret starting without first clarifying the long-term direction.

Part of the reason is that this has always been primarily a learning exercise. The journey mattered to me more than the destination, and the occasional wrong turn taught me valuable lessons and exposed me to ideas beyond the project's original scope.

Auth is a good example. I'd never built authentication myself before, having relied on in-house tooling in previous roles. My first implementation returned JWTs for the client to store and send back. Only afterwards when I was reading further and learned the specifics of cross-site scripting (XSS) vulnerabilities did I realise that storing the tokens where JavaScript could read them left my app vulnerable to XSS attacks, and so I moved them into HttpOnly cookies. That detour, while taking longer to get to an appropriate solution, still taught me a lot about JWTs, cookies, and how website storage works in practice.

### Working in small slices

I also took an agile approach, building the project in small working slices rather than trying to do too much at once. As a result, mistakes and course corrections were always small and had little impact on my pace.

My cloud deployment process shows this. I started by deploying with Azure CLI scripts, then built out the Terraform IaC until I could deploy changes with it, and finally added CI/CD with GitHub Actions. Because I finished and polished each step before moving on to the next, the missteps I encountered were minor and cheap to fix.

### Priorities and trade-offs

Working iteratively also let me deliberately under-develop parts of the project so I could focus on the areas that interested me most. The core app is very bare-bones: once it was an adequate slice of functionality, I moved on rather than fleshing it out or building it to production standards. For example, I saw the logic for deleting projects and tasks as lower value than cloud deployment and security, so I put it on the back burner and only added the delete endpoints months after the others.

The result is an app that's only partly functional but covers far more technical ground in the time I've spent on it. Given the project's purposes as a place for me to experiment and learn, I'm very happy with that trade-off.

### Use of AI

I'm happy with how I've used AI on this project. It's given me what I was hoping for: experience with a broad range of ways AI can help across development, and first-hand practice in understanding approaches which are effective and those which aren't. On future projects I'll start with a much clearer picture of my options for using it. For a full breakdown with specific examples, see the [AI use article](./ai-use.md).

## What didn't go well

### Documenting too late

Because the project's scope and purpose kept expanding as I built it, I didn't start recording my processes and decisions until quite late. As a result the process of writing many of these articles has been time consuming, requiring me to dig back through the Git history, re-read documentation, and in some cases repeat work I'd already done. It also means these articles are a reconstruction rather than a first-hand record, so they're likely less accurate and may be missing some significant details and lessons learned along the way.

On future projects I'll keep a running log of decisions, thoughts and lessons learned from day one.

### Avoidable detours

Auth took weeks rather than the week I'd expected. Some of that was useful, as described in Letting the scope evolve: learning about XSS and moving tokens into HttpOnly cookies was valuable to work through myself. But a substantial amount of the work was avoidable. I followed several tutorials that didn't reflect current security practices, and staying within the Azure free tier added constraints I hadn't foreseen.

Working in small slices meant each of these mistakes was cheap to fix on its own, but slices limit the size of a mistake, not the number of them, and a series of small corrections still added up. Looking back, the line I'd draw is between exploring for the sake of learning and not checking my sources. Next time I'll spend longer understanding the problem before building, and check guidance against primary sources like the OWASP cheat sheets and official docs rather than relying on tutorials.

## Next time

### AI-led development

For most of this project I deliberately wrote the code myself, using AI in a supporting role. I only played with the reverse approach (where AI writes most of the code and I act as coordinator and reviewer) on small parts of the project, so I've barely scratched the surface of how best to use it. On a future project I'd like to lean into that approach properly, both to judge how well it works and to refine the process around it.
