# Contribution Guidelines
<!-- markdownlint-disable required-headers -->

## Development Environment

Use Node.js 20.19+, 22.13+, or 24+. Install dependencies and run the validation
suite with:

````sh
npm ci
npx playwright install chromium
npm run lint
npm run format:check
npm test
````

The test command runs browser-based unit tests with coverage in headless
Chromium. To run only the linters:

````sh
npm run lint
````

## npm Releases

Releases are for maintainers. Configure npm trusted publishing for this
repository and the release workflow, then grant that workflow `id-token: write`
so it can authenticate with GitHub Actions OIDC. Do not use a long-lived npm
token in repository secrets. Review the
[trusted publishing setup](../README.md#trusted-publishing) before configuring
or running a release.

## Issues

Found a bug? Got a question? Want some enhancement?<br>
First place to go is the repository issues section, and I'll try to help as much as possible.

## Pull Requests

Fixed a bug or just want to provided additional functionality?<br>
Simply fork this repository, implement your changes and create a pull request.<br>
Few guidelines regarding pull requests:

* This repository is integrated with github actions for continuous integration.<br>

Your pull request build must pass (the build will run automatically).<br>
You can run the following command locally to ensure the build will pass:

````sh
npm test
````

* This library is using multiple code inspection tools to validate certain level of standards.<br>The configuration is part of the repository and you can set your favorite IDE using that configuration.<br>You can run the following command locally to ensure the code inspection passes:

````sh
npm run lint
````

* There are many automatic unit tests as part of the library which provide full coverage of the functionality.<br>Any fix/enhancement must come with a set of tests to ensure it's working well.
