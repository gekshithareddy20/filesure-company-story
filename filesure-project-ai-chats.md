# FileSure Company Story

## Technical Development Notes

**Project:** FileSure -- Company Story\
**Demonstration entity:** Tarangini Packaging Private Limited\
**Project category:** Interactive company-filings overview\
**Implementation:** HTML, CSS and client-side JavaScript\
**Hosting:** GitHub Pages\
**Dataset:** Fictional sample records supplied with the assignment

> **Document purpose:** This is supplementary technical documentation
> prepared to explain the project structure, design decisions and
> validation approach. It is not an AI conversation transcript and does
> not replace the original, unedited AI chat exports requested by
> FileSure.

------------------------------------------------------------------------

## 1. Project objective

The objective is to turn a raw collection of company filing records into
a clear, approachable company story. A visitor should be able to
understand the broad financial journey, explore important corporate
events and inspect the underlying filing records without having to
interpret the raw data manually.

The application uses only the fictional dataset supplied for the
assignment. Names, events and financial values are demonstration data
and must not be interpreted as real company information.

## 2. User experience and information architecture

The page is organised so that a first-time visitor can move from a
high-level summary to the underlying evidence:

1.  **Company introduction** -- identifies the demonstration company and
    explains the fictional nature of the dataset.
2.  **At-a-glance summary** -- presents key facts derived from the
    available records.
3.  **Financial journey** -- visualises reported revenue and profit by
    financial year.
4.  **Company timeline** -- groups important filing events into a
    chronological view.
5.  **Record-quality observations** -- calls attention to entries that
    may need review.
6.  **Filing register** -- provides access to the source records with
    search and filtering controls.

This structure is intended to make the page useful both to a visitor who
wants a quick overview and to a reviewer who wants to inspect individual
filings.

## 3. Frontend structure

The published repository contains the following core files:

  -----------------------------------------------------------------------
  File                                Responsibility
  ----------------------------------- -----------------------------------
  `index.html`                        Semantic page structure, content
                                      sections and interactive controls

  `style.css`                         Layout, typography, colour system,
                                      responsive presentation and visual
                                      states

  `app.js`                            Dataset handling, calculations,
                                      rendering and user interactions

  `data.js`                           An additional uploaded file in the
                                      repository; confirm whether it is
                                      referenced by the current HTML
                                      before relying on it
  -----------------------------------------------------------------------

The application is a static frontend hosted through GitHub Pages. No
server-side API or database is part of the demonstrated setup. The
supplied records are processed in the browser.

## 4. Data handling and financial normalisation

The source records express financial amounts in different units. To make
the chart comparable, amounts can be normalised to lakh rupees:

-   **Rupees to lakh:** divide by 100,000.
-   **Crores to lakh:** multiply by 100.
-   **Lakh:** retain the supplied value.

The unit conversion is a presentation step. The original supplied values
and units should remain available in the filing register so that a
reviewer can trace a displayed value back to its source.

For each financial year, the application should avoid treating two
filings as independent years of performance. Where a filing is
explicitly marked as revised, the revised record should be identified in
the year summary, while both records remain visible in the source
register.

## 5. Data-quality review

The supplied sample contains several review points. These should be
described as observations, not definitive findings:

### 5.1 Repeated filing identifier

The identifier `S1081` appears twice for FY 2018--19. The two entries
contain the same financial figures and represent the filing date in
different formats. This may be a duplicate representation of one record.
It should be flagged for review rather than silently removed.

### 5.2 Revised accounts

The sample contains two FY 2021--22 accounts records:

-   `S1166` -- revenue 402.9 lakh and profit 31.5 lakh.
-   `S1171` -- revenue 412.9 lakh and profit 29.8 lakh, marked as
    revised.

A clear presentation should identify the revised filing and preserve
both source entries.

### 5.3 Loan date sequence

The sample lists a loan repayment dated 30 June 2019 and a loan
registration dated 20 January 2020. The repayment date precedes the
registration date in the supplied data. This is an apparent chronology
inconsistency that requires source verification; the application should
not infer what happened.

### 5.4 Large reported revenue movement

The FY 2022--23, FY 2023--24 and FY 2024--25 revenue entries differ
substantially. In particular, the FY 2023--24 value is 8.91 lakh, while
the adjacent years are reported as 6.38 crore and 1,124.6 lakh. Unit
conversion and source records should be checked before interpreting the
movement as a business trend.

### 5.5 Missing financial year

No accounts entry for FY 2020--21 appears in the supplied sample. The
interface should make the gap clear rather than inventing a value.

### 5.6 Shareholder information

The annual-return records show two shareholders for FY 2016--17 and FY
2017--18, and five for FY 2022--23. The available sample does not
establish the shareholder count for every intervening year.

## 6. Interaction design

The main interactions intended for the application are:

-   **Financial-year selection:** lets a visitor inspect the details
    associated with a selected year.
-   **Filing search:** narrows the register using text entered by the
    visitor.
-   **Filing-type filter:** limits the register to a selected category
    of filing.
-   **Financial-year filter:** limits the register to a selected
    reporting period.
-   **Reset control:** clears active search and filter selections.
-   **CSV export:** allows the currently filtered records to be
    downloaded for further inspection.
-   **Theme control:** switches the visual theme, if enabled in the
    current build.

Each control should provide a visible response and remain usable with
keyboard navigation where practical.

## 7. Visual and responsive design

The interface uses a clear hierarchy to distinguish the company
overview, financial information, events and source records. Colour is
used to separate content areas and make important indicators easier to
scan. Layouts should adapt to laptop and mobile screen widths without
requiring horizontal scrolling for ordinary content.

Before submission, review the page at both desktop and mobile widths.
Check that labels remain readable, controls are easy to operate and
charts do not overflow their containers.

## 8. Validation and testing plan

The following checks should be completed against the deployed site. Only
mark a check as complete after manually confirming the result.

-   [ ] The public GitHub Pages URL opens without signing in.
-   [ ] The company name and fictional-data notice are visible.
-   [ ] Summary values are consistent with the supplied records.
-   [ ] Financial amounts use the correct unit conversions.
-   [ ] The financial chart loads and its labels are readable.
-   [ ] Selecting a financial year updates the corresponding details.
-   [ ] Timeline events correspond to supplied filing records.
-   [ ] Duplicate and revised records are presented transparently.
-   [ ] The loan chronology observation is visible and accurately
    worded.
-   [ ] Search returns matching filing records.
-   [ ] Filing-type and financial-year filters work together.
-   [ ] Reset clears the active filters.
-   [ ] CSV export contains the expected filtered records.
-   [ ] Theme switching works, if present in the current build.
-   [ ] The layout remains usable on mobile and desktop.
-   [ ] No unresolved errors appear in the browser developer console.

## 9. Deployment

The source repository is:

`https://github.com/gekshithareddy20/filesure-company-story`

The GitHub Pages site is:

`https://gekshithareddy20.github.io/filesure-company-story/`

The site is configured to deploy from the `main` branch and repository
root. After a code change, the updated files must be committed to GitHub
and the deployment should be checked before sharing the live link.

## 10. Limitations

This demonstration is based on a limited fictional dataset and is a
client-side application. It does not independently verify filings
against official MCA records, provide legal or financial conclusions, or
connect to a live company database. Data-quality observations are
intended to guide review, not to establish misconduct or error.

## 11. Potential future improvements

-   Add automated validation for date formats, duplicate identifiers and
    inconsistent units.
-   Add unit tests for financial conversions and filtering logic.
-   Improve accessibility with semantic landmarks, descriptive control
    labels and visible keyboard focus.
-   Separate the dataset from presentation logic and validate its schema
    on load.
-   Add clearer source-record references to each generated summary and
    timeline event.
-   Add a dedicated explanation for original and revised filing
    versions.

## 12. Closing summary

FileSure Company Story presents the supplied fictional company records
through a structured overview, financial visualisation, event timeline
and searchable filing register. The design aims to make the information
easier to understand while keeping the source data and potential
inconsistencies visible for review.

------------------------------------------------------------------------

**Prepared as supplementary technical project documentation.**


---

## 13. Supplementary professional AI-assisted development discussion

**Document status:** Retrospective project discussion prepared for supplementary explanation.  
**Important distinction:** The following is a professionally organised summary of the project decisions and technical topics. It is not a verbatim or time-stamped transcript of the original AI conversations. It must not be represented as the complete, unedited chat history requested in the assignment.

### Discussion 1 — Understanding the assignment

**Developer:** What is the main purpose of the FileSure Company Story assignment?

**Technical discussion:** The assignment asks for a working page that turns a supplied set of company filings into a short, understandable business story. The page should help a first-time visitor explore the company's financial performance, key events and filing history. The implementation should preserve the distinction between supplied facts and observations that need further checking.

**Developer:** What should the visitor understand first?

**Technical discussion:** The visitor should quickly understand which fictional company is being presented, the period covered by the sample records, the broad financial direction and where to explore the supporting filings. The interface should not require a visitor to read instructions before using it.

### Discussion 2 — Choosing the implementation structure

**Developer:** Why use HTML, CSS and JavaScript for this demonstration?

**Technical discussion:** A static frontend is suitable for a small, self-contained demonstration. HTML provides the page structure, CSS controls the visual presentation and responsive layout, and JavaScript handles calculations and interactions in the browser. This keeps deployment straightforward on GitHub Pages and avoids introducing a backend that the supplied task does not require.

**Developer:** What is the responsibility of each file?

**Technical discussion:** `index.html` contains the page sections and controls. `style.css` defines typography, spacing, colours, responsive behaviour and theme styling. `app.js` handles the supplied records, derived summaries, chart rendering, timeline, search, filters and export behaviour. The repository also contains `data.js`; before relying on it, check whether `index.html` loads it and whether its data duplicates or conflicts with the records in `app.js`.

### Discussion 3 — Presenting financial information accurately

**Developer:** How can values from different units be compared in one chart?

**Technical discussion:** Convert all values to a common display unit while retaining the original source values and units for traceability. For a chart in lakh rupees, divide rupee values by 100,000 and multiply crore values by 100. Values already expressed in lakh can be retained. The displayed unit should be stated clearly so that the visitor understands the scale.

**Developer:** How should revised accounts be handled?

**Technical discussion:** A revised filing should be identified explicitly. The year-level summary can use the revised record where the source marks it as revised, while the filing register should retain both the earlier and revised entries. This avoids hiding the filing history.

### Discussion 4 — Handling data-quality observations

**Developer:** What should happen when the input contains duplicate or inconsistent records?

**Technical discussion:** The application should surface a clear observation and preserve the source entries. For example, the two `S1081` entries have the same financial figures and date represented in different formats, so they may be duplicate representations. The loan repayment date precedes the loan registration date in the supplied sample, which is a chronology issue to verify. These observations should not be presented as proof of an actual filing error or misconduct.

**Developer:** How should unusual financial movements be explained?

**Technical discussion:** First check the original unit, financial year and filing version. The FY 2023–24 revenue entry is supplied in lakh, while FY 2022–23 is supplied in crore and FY 2024–25 is supplied in lakh. The interface should display the converted values with a note and flag the unusually large movement for review rather than inventing an explanation.

### Discussion 5 — Designing useful interactions

**Developer:** Which interactions make the filing data easier to explore?

**Technical discussion:** A visitor should be able to select a financial year, search the filing register, filter by filing type and financial year, reset filters and export the filtered records. Each control should update the visible content clearly. The timeline should connect events to the relevant year and filing details.

**Developer:** What should be checked for mobile use?

**Technical discussion:** Check that the layout fits a narrow screen, text remains readable, controls can be tapped easily, chart labels are not clipped and the filing register does not create unnecessary horizontal scrolling. The same important information should remain available on both laptop and phone.

### Discussion 6 — Testing and deployment

**Developer:** How should the finished application be checked?

**Technical discussion:** Test the live website rather than relying only on the local preview. Check that the public page opens without sign-in, the chart loads, year selection updates the details, search and filters work together, reset clears the filters, CSV export contains the expected records and the layout works at desktop and mobile widths. Check the browser console for unresolved errors.

**Developer:** How is the site published?

**Technical discussion:** The project is stored in a public GitHub repository and deployed through GitHub Pages from the `main` branch and root folder. After each code update, commit the changed files and wait for the Pages deployment to complete before checking the live URL again.

### Discussion 7 — Responsible use of AI assistance

**Developer:** How should AI assistance be used during development?

**Technical discussion:** AI can help explain implementation options, draft code, suggest test cases and investigate errors. Its output should be reviewed against the assignment requirements and the supplied data. Financial conversions, record selection, event dates and the behaviour of interactive controls should be tested rather than accepted solely because an AI tool suggested them.

**Developer:** What should be included in the final AI-chat submission?

**Technical discussion:** The assignment asks for the actual, complete and unedited AI conversations used for the task, saved as Markdown files and accompanied by share links. This supplementary discussion is not a substitute for those original conversations. Export the real chats separately and do not edit or reconstruct them as if they were historical transcripts.

---

**End of supplementary professional discussion.**
