# Free Senior Printables Kit

Large-print, fillable printable forms for seniors and caregivers: medication list, emergency contacts, appointment tracker, password log, and benefits checklist. No account, no email, no portal needed&mdash;just print and fill in at home.

Credit: **Asdale Dynamics, LLC** &mdash; Copyright (c) 2026 Asdale Dynamics, LLC.

## What is included

| Form | What it tracks |
|------|----------------|
| [Medication List](printables/medication-list.html) | Prescriptions, vitamins, dosages, times, allergies |
| [Emergency Contacts](printables/emergency-contacts.html) | People to call, key numbers, medical alert details |
| [Appointment Tracker](printables/appointment-tracker.html) | Doctor visits, lab tests, rides, what to bring |
| [Password Log](printables/password-log.html) | Website logins, usernames, device passcodes |
| [Benefits Checklist](printables/benefits-checklist.html) | Medicare, Medicaid, SNAP, LIHEAP, local programs |

Every page uses **18 pt body text**, **24 pt headings**, high-contrast black on white, and fillable lines for pen completion. Print as many copies as you need and share freely.

## Usage

Open any form in your web browser and print it:

```bash
# 1. Open the kit landing page
open index.html

# 2. Or open a form directly, for example the medication list
open printables/medication-list.html

# 3. In your browser, choose File > Print (Ctrl+P / Command+P)
# 4. Set paper size to Letter
# 5. Turn off headers and footers if your browser offers it
# 6. Print and fill in with a pen
```

If `open` is not available on your system, double-click any `.html` file in this folder to open it in your default browser, then print from there.

## Build and test

This kit is validated with a small Node.js build script and offline tests. Node.js 18 or newer is required.

```bash
# Install nothing (no dependencies)
# Run the offline test suite
npm test

# Run the build validation script
npm run build
```

### Test output

```
ok: index.html exists
ok: printables/medication-list.html exists
...
Build passed: all 11 kit files validated.
```

## Design

- Large print: 18 pt body, 24 pt headings, 28 pt page titles
- High contrast: black text on white paper
- Fillable: ruled lines and boxes for pen completion
- Print-ready: `@media print` styles hide navigation and fit US Letter paper
- Local-first: nothing is stored online; no account, email, or internet required

## Who this is for

Seniors with vision impairment and family caregivers who need paperwork they can actually read. Created by Dylan Asdale, registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed October 2026). Plain English, step by step, never condescending.

## License

MIT License. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).
