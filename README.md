
# playwright-agiblog_web

This project aims to automate user interface tests on the website [blog.agibank.com.br](https://blog.agibank.com.br/), ensuring the quality and correct operation of the main features of the blog.

# Pre-requirements:

| Requirement                   | Version  | Note               |
| :---------------------------- |:---------| :------------------|
| Visual Studio Code            | 1.116.0  | -                  |
| npm                           | 10.9.2   | -                  |
| Playwright                    | 1.59.1   | -                  |
| Playwright Test for VSCode    | 1.1.15   | -                  |          

# Installation:

- See [Visual Studio Code page](https://code.visualstudio.com/) and install the latest VSC stable version. Keep all the prefereced options as they are until you reach the possibility to check the checkboxes below: 
  - :white_check_mark: Add "Open with code" action to Windows Explorer file context menu. 
  - :white_check_mark: Add "Open with code" action to Windows Explorer directory context menu.
Check then both to add both options in context menu.
  Look for Playwright Test for VSCode in the extensions marketplace and install the one from Microsoft.
- See [Node.js page](https://nodejs.org/en) and install the aforementioned Node.js version. Keep all the preferenced options as they are.
- Execute ```npm init playwright@latest``` to start a project.
  - Hit :point_right:**Enter** to Install Playwright on its latests version.
  - Hit :point_right:**Enter** to select TypeScript.
  - Hit :point_right:**Enter** to put your end-to-end tests in \tests.
  - Hit :point_right:**y** to add a GitHub Actions workflow.
  - Hit :point_right:**Enter** to install Playwright browsers.
- Look for Playwright Test for VSCode in the extensions marketplace and install the one from Microsoft.

# Tests:

- Execute ```npx playwright test --ui``` to run your tests with UI Mode. 
- Execute ```npx playwright test``` to execute playwright in headless mode.
- Hit :point_right:**Testing** button on left side bar in VSC and choose the tests you want to execute.

# Support:

- [playwright-mcp](https://github.com/microsoft/playwright-mcp)
- [Playwright docs](https://playwright.dev/docs/intro)
- [Assertions](https://playwright.dev/docs/test-assertions)
- [blog.agibank.com.br](https://blog.agibank.com.br/)

# Tips:

- If you have trouble selecting an element, use the Playwright Recorder/Codegen: run `npx playwright codegen <url>` to interactively capture selectors and actions.

# Known Bugs

- News articles may appear out of order by date. See details in [know_bugs.md](know_bugs.md).
- Sometimes a blue screen overlay blocks the page. See details in [know_bugs.md](know_bugs.md).