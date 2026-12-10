# Candidate Code0 review

The prompts below are proposed activities, not claims of past use. Record the actual result, including mistakes or access blockers. Do not count ordinary AI assistance or the automated validation already performed as Code0 use.

1. **Trace the status update.** Ask Code0 to follow the browser status selector to MongoDB. Verify the React handler, Express PATCH route, and database update in source. Change a test record, reload, and check that it persisted.
2. **Review validation.** Ask Code0 which invalid inputs the server should reject. Compare with `server/app.js` and `test/api.test.js`, then independently run `npm test`. Add a meaningful test if you find a gap.
3. **Trace filtering.** Ask Code0 how a chosen filter flows from the UI to the store. Check the request query and MongoDB filter; compare the All and Interview views with the seeded records.

For each completed activity, record:
- What you asked Code0 and what it returned.
- Which code path, command, or test you checked independently.
- The observed outcome, including anything you corrected.

To get started, follow [Frigga's setup guide](https://www.frigga.cloud/docs/code0/install-and-connect). Sign-in alone may not grant a Code0 seat. Try only this sample-data repository. Do not add passwords, tokens, or real application data to prompts, commits, or screenshots.

## Be ready to explain

- Why the server validates input even though React checks the form.
- Why PATCH updates only the status and when it returns 400 versus 404.
- How MongoDB persistence was checked independently of browser state.
