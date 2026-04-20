# Known Bugs

This document describes the main bugs currently observed in the Agi Blog search tool automation. These issues are reproducible and have been validated by automated Playwright tests. Evidence (screenshots and logs) can be found in the `test-results/` folder and Playwright HTML reports.

---

## 1. News Articles with Non-Descending Dates

### Description
When searching for news articles (e.g., with the term "Notícias"), the top results are expected to be ordered by publication date in descending order (most recent first). However, the test consistently finds that the articles are not sorted correctly.

### Example
- **Received order:**
  - `11/12/2024`
  - `07/04/2026`
  - `31/03/2026`
- **Expected order:**
  - `07/04/2026`
  - `31/03/2026`
  - `11/12/2024`

### Evidence
- Console log: `Captured dates: [ '11/12/2024', '07/04/2026', '31/03/2026' ]`
- Test assertion failure: `The news articles are not in descending chronological order.`
- Screenshots and logs: See `test-results/` folder and Playwright HTML report for failed test steps and screenshots.

---

## 2. Blue Screen Overlay ("Empréstimo Consignado")

### Description
Occasionally, when interacting with the page (e.g., clicking any button), a full-screen overlay appears with a prominent "Empréstimo Consignado" button. This overlay blocks all other interactions and prevents the test from proceeding normally.

### Behavior
- The overlay can appear unpredictably, even when clicking unrelated buttons.
- The only way to dismiss the overlay is to click the "Empréstimo Consignado" button, which navigates away from the current context.
- The test implements a recovery mechanism to detect and escape this overlay, but it is a clear sign of UI instability.

### Evidence
- Test logs show repeated attempts to click the "Empréstimo Consignado" button and restart the flow.
- Screenshots in `test-results/` folder capture the overlay state.
- Playwright HTML report details the steps and failures caused by the overlay.

---

**Note:**
Both issues are reproducible and should be addressed to ensure a robust and user-friendly search experience.