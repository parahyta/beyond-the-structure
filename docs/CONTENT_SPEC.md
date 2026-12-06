# Content specification

## Source and fidelity

The owner-supplied English CV is the sole factual source. Keep the original file and verbatim transcription privately outside the repository until authorized. Normalize only PDF line wrapping and split-word hyphenation, not spelling, punctuation, dates, roles, terms or claims. Do not translate, paraphrase, invent or omit approved facts. UI headings, navigation and illustrative model labels are presentation, not career claims.

| Content | Required structure |
| --- | --- |
| Identity | Exact approved name and location, portrait slot |
| Professional Summary | One complete original paragraph |
| Education | One entry, degree, dates, GPA, honors and focus |
| Professional Experience | Seven entries in original order; bullet counts 6/3/4/4/2/5/2 (26 total) |
| Achievements | Four entries, publication title/DOI and competition topics where given |
| Certifications | Three entries, issuer and original registration field subject to approval |
| Languages | Two entries, exact proficiency descriptions |
| Technical skills | Five groups; item counts 8/2/5/4/1; retain every item |
| Gallery/contact | Approved actual photography and contact/CV actions only |

Separate `profile`, `education`, `experience`, `achievements`, `certifications`, `skills`, `gallery` and contact data from rendering. Use stable section/experience IDs, ordered arrays and typed interfaces. Do not add separate fabricated projects.

## Public data rules

Keep all actual CV content private until permission to publish it is established. Never include unapproved phone, email, LinkedIn, certificate number, raw CV PDF, private photos or original source archives in source, build output, tests, documentation, or Git history. A frontend flag or CSS hiding does not protect committed data. Use null values and explicit unavailable UI until approved. Keep the private source intact and track approval separately. Enable CV download only when an approved public PDF exists. Validate project/worksite photo permissions and captions. Do not use stock/generated evidence; development placeholders are labeled, production has truthful empty states.

## Verification

Compare every visible fact against the private canonical source, not only item counts. Verify punctuation, numbers, dates, title, terminology, ordering and DOI. Have the portfolio owner review technical terms and approve the public version. Counts alone do not prove fidelity. Never claim a completed audit before performing it.
