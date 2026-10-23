# Testing strategy

Testing was originally planned extensively for this app but my priorities moved to working with new tools and code faster once I saw the time testing extensively added.

As my goals with this project have been balancing best practices with efficiency I decided to drastically reduce the amount of test writing in order to get the app off the ground first, then return to apply best practice testing down the line if I sought the practice.

Additionally there wasn't much complicated logic that I identified as benefiting form tests to ensure function and prevent regressions as I developed it.

That said, there's still tests across the project.

TODO: flesh out all of the below

## API tests

- Stored in test project
- Cover controllers, services and TokenService

## UI tests

- Uses Vitest, Testing Library, jsdom and

FSEvents enables Vitest watch mode.
Mock Service Worker (MSW) is used to mock API responses in front end tests.

- Unit tests
- Render tests

## Testing during CI

- passing tests are required for both API and UI to build
- TODO: does TF validation count as testing? Check, it also post results to PR
