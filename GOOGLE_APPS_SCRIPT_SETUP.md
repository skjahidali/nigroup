# NI Group form integration

The website's homepage lead form, project brochure forms, Paradizia consultation form, careers CV form, and blog newsletter form use one Google Apps Script web app. Submissions are appended to a single `Enquiries` tab.

## Create and deploy the Apps Script

1. Create a standalone project at [script.google.com](https://script.google.com/).
2. Replace its `Code.gs` with [`apps-script/Code.gs`](./apps-script/Code.gs). In Project Settings, enable **Show "appsscript.json" manifest file**, then copy [`apps-script/appsscript.json`](./apps-script/appsscript.json) into the project manifest.
3. Optionally, in Project Settings > Script Properties, set `LEAD_NOTIFICATION_EMAIL` to the address that should receive brochure leads. If unset, notifications go to `sales@nigrouprealty.com`.
4. Run `setup()` from the Apps Script editor and authorize the requested Google Sheets, Drive, and email permissions. The function creates the `NI Group Website Enquiries` spreadsheet and a private `NI Group Website CV Applications` Drive folder, stores their IDs in Script Properties, and writes the column headers. Open the execution log to get the spreadsheet and folder links.
5. Deploy as a **Web app**, executing as your account, with access set to **Anyone** so the public website can submit. Google may label this access option differently depending on the account. Do not share the spreadsheet or CV folder publicly.
6. Copy the deployed URL ending in `/exec` into `GOOGLE_APPS_SCRIPT_URL` in [`forms-config.js`](./forms-config.js), preserving the quotes. Publish the website's static files to the web root, including `forms-config.js`, `form-submissions.js`, `standalone.js`, the HTML/CSS files, and the `Project Photo` assets. This repository does not currently define an `npm run build` script.
7. In Apps Script Project Settings, confirm `ALLOWED_ORIGINS` contains the exact production origins `https://nigrouprealty.com` and `https://www.nigrouprealty.com`. `setup()` adds the localhost origins for Vite (`5173`) and Live Server (`5501`) development; remove them if they are no longer needed. If the script was already set up, run `setup()` again to append these defaults while preserving any custom origins.

After changing Apps Script code or its manifest, run `setup()` again if new permissions are requested, authorize them, and deploy a new web app version. Keep the spreadsheet and CV folder private; the web app writes to them as the deploying account.

The `/dev` test URL is intended only for script editors and uses the latest saved code. Use the deployed `/exec` URL for visitors to the public website.

## Stored columns and form IDs

The sheet includes the requested columns: Submission Date & Time, Customer Name, Email, Phone Number, Company Name, Service Interested In, Message, Form Name, Page URL, and Enquiry Status. It also includes Form ID, CV File URL, and Request ID for routing, CV retrieval, and duplicate protection.

| Form | Form ID | Service |
| --- | --- | --- |
| Homepage lead popup | `homepage_lead` | Selected project |
| All seven project brochure forms | `project_brochure_request` | Selected project brochure request; project is sent separately |
| Paradizia consultation | `paradizia_consultation` | Paradizia and selected property type |
| Careers application | `career_application` | Careers at NI Group |
| Blog newsletter | `blog_newsletter` | Newsletter subscription |

Project brochure forms all use the same `project_brochure_request` ID. The project name is validated and stored separately, so individual projects do not need separate form IDs.

## Brochure requests

Project brochure requests require a name, phone number, and valid email address. Each request is saved to the sheet, sends a confirmation email to the customer, and BCCs the lead details to `LEAD_NOTIFICATION_EMAIL`. INVICTA, IRIS, and IQRA brochure PDFs download in the browser after the form is accepted; for projects without a website PDF, the email tells the customer the sales team will follow up.

Career CV files are restricted to PDF, DOC, or DOCX and 4 MB; they are saved in the private Drive folder and linked from the sheet.

## CORS and public endpoint notes

Apps Script `ContentService` does not expose a supported way to set arbitrary CORS response headers. To provide a readable success or validation error without `no-cors`, the website posts to a hidden iframe and receives a nonce-matched `postMessage` from the web app. The script allows iframe embedding for this response only and targets the configured site origin.

The endpoint must be publicly reachable for a static website. Server-side validation, form-ID allowlisting, a honeypot, rate limiting, request-ID deduplication, and CV type/size checks reduce abuse, but a public endpoint cannot authenticate website visitors or fully prevent spam. The origin allowlist restricts where response messages are sent; it is not authentication because a direct HTTP client can spoof form parameters. Review Apps Script executions and the Sheet periodically.

## Troubleshooting “This form is not recognized”

This message means the deployed `/exec` version does not allow the submitted form ID. The source in [`apps-script/Code.gs`](./apps-script/Code.gs) allows `project_brochure_request`; saving source code does not update an existing deployment. In Apps Script, open **Deploy > Manage deployments**, edit the web app deployment, select **New version**, and deploy it. Keep the existing deployment URL when possible. If you create a new deployment, update `GOOGLE_APPS_SCRIPT_URL` in [`forms-config.js`](./forms-config.js) with its new `/exec` URL and republish the website files. Confirm the deployment executes as your account and allows access to **Anyone**.

The website's legal page is a practical summary of the collection and storage introduced by this integration. Have NI Group review the privacy, disclaimer, and terms text before publishing it as an official legal policy.

## Local checks

Do not test the live endpoint with real customer data; use an explicitly marked test row and remove it afterward if you need to verify a deployed Sheet write.
