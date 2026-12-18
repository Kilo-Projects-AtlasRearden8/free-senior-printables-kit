# Free Senior Printables Kit

Large-print, fillable printable forms for seniors and caregivers: medication list, emergency contacts, appointment tracker, password log, and benefits checklist. No account, no email, no patient portal needed&mdash;just print and fill in at home with a pen.

Credit: **Asdale Dynamics, LLC** &mdash; Copyright (c) 2026 Asdale Dynamics, LLC.

## The problem this kit solves

Standard paperwork uses tiny print&mdash;often 8 or 10 point&mdash;that is hard or impossible to read for people with vision loss. Patient portals and apps require email accounts, passwords, and tech confidence that many seniors and caregivers don't have or don't want to manage. The result: missed medications, missed appointments, lost passwords, and benefits left unclaimed.

This kit is built for the real world: paper you can hold, large print you can actually read, and blank lines you fill in yourself. Nothing is stored online. No one needs to create an account. You just print a page, pick up a pen, and write.

## What is included

| Form | What it tracks |
|------|----------------|
| [Medication List](printables/medication-list.html) | Prescriptions, vitamins, dosages, times of day, allergies, doctor and pharmacy contact |
| [Emergency Contacts](printables/emergency-contacts.html) | People to call in an emergency, key phone numbers, medical alert details, home access |
| [Appointment Tracker](printables/appointment-tracker.html) | Doctor visits, lab tests, rides, what to bring, done checkboxes |
| [Password Log](printables/password-log.html) | Website logins, usernames, passwords, device passcodes |
| [Benefits Checklist](printables/benefits-checklist.html) | Medicare, Medicaid, SNAP, LIHEAP, SSI, property tax relief, local senior programs |

## Design choices, in plain English

- **Large print.** Body text is 18 pt. Headings are 24 pt. Page titles are 28 pt. High-contrast black text on white paper.
- **Fillable.** Every form has ruled lines and boxes so you can write directly on the page with a pen.
- **No account needed.** Nothing asks for an email, a password, or a portal login. Nothing is stored online.
- **Print-ready.** Each page is sized for US Letter paper and hides navigation when you print, so only the form comes out of the printer.
- **Free to share.** Print as many copies as you need. Give them to family, caregivers, senior centers, or clinics.

## Usage

Open any form in your web browser, then print it.

### Step 1: Open a form

Choose one of the forms below and open it in your default web browser.

**macOS:**
```bash
open index.html
```
or open a specific form directly:
```bash
open printables/medication-list.html
```

**Windows:**
```cmd
start index.html
```
or:
```cmd
start printables/medication-list.html
```

**Linux:**
```bash
xdg-open index.html
```
or:
```bash
xdg-open printables/medication-list.html
```

If none of those commands work on your system, just double-click any `.html` file in this folder to open it in your browser.

### Step 2: Print

1. In your browser, choose **File &rarr; Print** (or press **Ctrl+P** / **Command+P**).
2. Set paper size to **Letter**.
3. Set margins to **Default** or **None**.
4. Turn off **Headers and footers** if your browser offers that option.
5. Click **Print**.

### Step 3: Fill in with a pen

The printed page has ruled lines and checkboxes. Write in the information that applies to you or the person you care for. Keep the completed form somewhere easy to find&mdash;for example, post the medication list and emergency contacts on the refrigerator, and keep the password log in a locked drawer at home (never carry it in your wallet).

Update any form whenever information changes: a new medicine, a new phone number, a new password.

## Build and test

This kit is validated with a small Node.js build script and an offline test suite. Node.js 18 or newer is required. No dependencies need to be installed.

```bash
# Run the offline test suite
npm test

# Run the build validation script
npm run build
```

### Expected test output

```
✔ every required page exists and is readable
✔ css/print-kit.css exists
✔ index.html links to all five printable forms
✔ every printable page credits Asdale Dynamics, LLC
✔ index.html credits Asdale Dynamics, LLC
✔ every page links the shared stylesheet
✔ stylesheet sets large print sizes
✔ every page contains fillable fields
✔ no placeholder or stub content anywhere
ℹ tests 9
ℹ pass 9
ℹ fail 0
```

### Expected build output

```
ok: index.html exists
ok: printables/medication-list.html exists
...
ok: CSS uses 18 px body text
ok: CSS uses 24 px h2 headings
ok: CSS includes @media print rules
ok: Scanned 7 files for placeholder content

Build passed: all 7 kit files validated.
```

## Who this is for

Seniors with vision impairment and family caregivers who need paperwork they can actually read. Especially people who are not comfortable with patient portals or apps, and anyone who wants a simple paper backup for important health and life information.

Created by Dylan Asdale, registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Dylan writes AI explanations "like a friend would": plain English, step by step, never condescending. This kit follows that same spirit&mdash;clear, warm, practical, and free.

## Credit and license

Credit: **Asdale Dynamics, LLC** &mdash; Copyright (c) 2026 Asdale Dynamics, LLC.

This kit is released under the MIT License. See [LICENSE](LICENSE) for the full text.

## Important notes

- These forms are for personal organization only. They are not medical, legal, or benefits advice. Always follow your doctor's instructions about your medicines and care.
- Benefit program names (Medicare, Medicaid, SNAP, LIHEAP, SSI, etc.) are U.S.-specific. Eligibility rules change; call your local Area Agency on Aging or benefits office to confirm what you qualify for.
- The password log is paper-only. Store it where only you and someone you trust can reach it. This kit does not store anything online.
