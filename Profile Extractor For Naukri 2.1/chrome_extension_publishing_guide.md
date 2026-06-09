# Guide: TeamLeese Profile Extractor 2.o Publishing Manual

This document provides a comprehensive analysis of the project structure and a step-by-step guide on how to package, upload, and publish this Chrome Extension to the **Chrome Web Store**.

---

## 1. Project Analysis & Architecture

The **TeamLeese Profile Extractor 2.o** is a Chrome Extension built using **Manifest V3**. Its main purpose is to automate candidate profile extraction from job portals (primarily **Naukri Resdex**) and sync it with the **White Force CRM**.

### Key Components

```mermaid
graph TD
    A[Job Portal Page: Naukri Resdex] -->|Injected Content Scripts| B(details.js / index.js / contentScript.js)
    B -->|Injects Page-Level Script| C(interceptor.js)
    C -->|Intercepts /download/resume XHR| D[Convert Resume to Base64]
    D -->|window.postMessage| B
    B -->|chrome.runtime.sendMessage| E(service_worker.js)
    E -->|API Request: Store Candidate| F[White Force CRM API]
    E -->|API Request: Login| F
    E -->|Local Storage| G[(chrome.storage.local)]
```

### Core Files
* **[manifest.json](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/manifest.json)**: The extension configuration defining Manifest V3 schema, permissions (`storage`, host permission `https://white-force.com/*`), content scripts matches (`https://resdex.naukri.com/v3/preview*`, `https://resdex.naukri.com/v3/search*`), and background service workers.
* **[contentScript.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/contentScript.js)**: Runs in the context of the job portal. It injects `interceptor.js`, initiates the login process (`templates.login` overlay), and manages the visual status overlay.
* **[details.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/details.js)**: Contains selectors and parsing functions to scrape candidate information from multiple job portals (Naukri, Shine, TimesJobs, Apna, Monster/FoundIt, Hirist, Job Hai, Indeed, WorkIndia, Unstop, LinkedIn).
* **[index.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/index.js)**: Matches the current host and sets up MutationObservers to dynamically detect SPA page shifts.
* **[interceptor.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/interceptor.js)**: Injected directly into the page DOM to intercept network XHR requests matching `/download/resume`. It captures the raw document stream, converts it to base64, and sends it back to the extension scope.
* **[resumePopup.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/resumePopup.js)**: Handles rendering of full resume viewer overlay, warning boxes, and "candidate not found" modals.
* **[service_worker.js](file:///d:/Priyanshu%20Garg/Chrome-Ex-Handover/Chrome-Ex-Handover/Profile%20Extractor%20For%20Naukri%202.0/service_worker.js)**: Handles asynchronous background operations. Communicates with external APIs (`https://white-force.com/plus/api/...`) to login, check candidate existence, and store candidate profile data.

> [!NOTE]
> **Code Fix Applied:**
> A syntax error in `resumePopup.js` (line 378) containing trailing digits (`const iframe = document.getElementById("resumeIframe");88788787888787`) has been fixed to ensure Chrome compiles and loads the extension correctly.

---

## 2. Step-by-Step Guide: Publish to Chrome Web Store

To make your extension live on the Chrome Web Store so your team or public users can install it, follow these steps:

### Step 1: Zip the Extension Files
Before uploading, you must bundle the project files into a single `.zip` file.
1. Create a zip archive containing **only** the required runtime files.
2. **Exclude** folders and developer files that are not used by Chrome:
   - `node_modules/` (Excluding this reduces zip size significantly)
   - `.git/` / `.gitignore`
   - `package.json` & `package-lock.json`
   - Backup files like `details-backup-harsh.js` or draft text files (`Imp.txt`)
3. Ensure the structure of your ZIP file looks like this at the root level (no nested folder wrapping everything):
   ```text
   ├── manifest.json
   ├── contentScript.js
   ├── index.js
   ├── details.js
   ├── interceptor.js
   ├── template.js
   ├── resumePopup.js
   ├── service_worker.js
   ├── profileExtr.png
   └── resume22.png
   ```

### Step 2: Set Up a Chrome Developer Account
1. Open the [Chrome Web Store Developer Console](https://chrome.google.com/webstore/devconsole).
2. Sign in with the Google Account you wish to associate with the publisher identity.
3. Accept the Developer Agreement.
4. Pay the **one-time $5 developer registration fee** required by Google to prevent spam submissions.

### Step 3: Upload Your Zip
1. On the Developer Console dashboard, click the **New Item** button in the top right corner.
2. Drag and drop your `.zip` archive file or click **Browse files** to upload it.
3. Once uploaded, Chrome will parse your `manifest.json` and create a draft store item page.

### Step 4: Fill Out Store Listing Details
Go to the **Store Listing** tab in the sidebar and complete the following fields:
* **Product Details**:
  - **Name**: Prefilled as *TeamLeese Profile Extractor 2.o*.
  - **Summary**: Prefilled as *Extracts Profile from a Job Portal*.
  - **Description**: Add a detailed explanation of what the extension does. E.g.:
    > "TeamLeese Profile Extractor 2.o is a professional utility tool designed for recruiters to extract candidate profile summaries directly from job portal resume views. It integrates with the White Force recruitment CRM to automate database entry, eliminate duplicates, and streamline resume retrieval."
* **Categorization**:
  - **Category**: Select *Productivity* or *Developer Tools*.
* **Graphics Assets**:
  - **Icon**: Upload a 128x128 px icon image (you can use `profileExtr.png`).
  - **Screenshots**: Upload 1 to 5 screenshots demonstrating how the extension operates (dimension must be exactly **1280x800** or **640x400** px). You can generate visual demonstration screens showcasing the login or candidate lookup features.

### Step 5: Declare Privacy Practices & Permissions
Because Manifest V3 requests specific permissions, you must justify them to Google:
1. Navigate to the **Privacy** tab.
2. **Single Purpose**: Explain the tool's sole purpose in a short sentence:
   > "Automates the synchronization of recruiter-accessed candidate profile details into the corporate CRM."
3. **Permission Justification**:
   - **`storage`**: "To persist the user session authentication token and ID locally so that recruiters do not have to log in repeatedly."
   - **`https://white-force.com/*`**: "To verify credentials and communicate profile data securely back to our internal CRM database."
4. **Data Usage**:
   - Certify that the extension does not sell user data to third parties, transfer data for purposes unrelated to the extension's core functionality, or use the data for creditworthiness or lending decisions.

### Step 6: Choose Publishing Visibility
Under the **Distribution** or **Publishing** settings, choose how users can access the extension:
* **Public**: Anyone can find, review, and install the extension from the search store.
* **Unlisted**: Recommended if this is an internal recruiting tool. Only users who have the direct Chrome Web Store link can view and install it. It will not show up in search results.
* **Private**: Only members of your specific Google Group or domain can view and install.

### Step 7: Submit for Review
1. Once all details are filled out and saved, click **Submit for Review**.
2. Google's automated scanner and manual reviewers will check the code. Because the extension injects scripts into third-party sites (`naukri.com`, `linkedin.com`) and requests host permissions, the review may take **between 1 to 5 business days**.
3. You will receive an email once the extension is approved and live!
