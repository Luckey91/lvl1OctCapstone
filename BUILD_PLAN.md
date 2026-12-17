# Build plan and walkthrough takeaway

**Week 7 preparation: write the plan and brief takeaway here. Do not implement the site yet.** Use the same `level1-capstone` repository in Week 8. Its final deadline, grading rubric, and defense logistics will be announced separately.

## Future implementation order

Put small achievable tasks in dependency order. These are proposed steps, not completed-work claims or a fixed course calendar.

| Order | Planned small result | What I will check before moving on |
| --- | --- | --- |
| 1 | Three-page content/structure and credits; shared paths | home.html/background.html/era.html; credit will be shared from one site for photos |
| 2 | Shared readable layout and navigation | majority of changes will be made in the main elements from html page and width will function on both 320px and 1280px |
| 3 | Three consistent records and pure normalized title search | Bugs bunny shows and the yeara' they debuted/search title will be "decades" |
| 4 | Safe reusable renderer, count, initial all-three display | TODO |
| 5 | Nickname/query form submit, JavaScript validation, normal/invalid paths | everything will be linked or subjected around the word decade or show form tag id=decade-list"|
| 6 | Planned regression, keyboard/layout/Console checks and repairs | making use of Devtools and problems terminal in VS/ keep layout inside 320/1280px |
| 7 | Eventual publication, README evidence, and explanation after Week 8 instructions | Character will be Bugs Bunny with photos showing his personality  |

- One scope risk: form search could cause my array to have to be changed so that results show up appropriately.
- A smaller fallback that preserves the useful core: my html code works but my css won't appear.
- One feature I will postpone: 
my search form will be last as it will take the most time
## Trace the planned valid path

Use your intended element/function names. Explain: form submit/Enter → prevent default → read current nickname/query → trim nickname → valid decision → safe greeting → normalized title search → new returned array → renderer replaces rows → supplied-result count/feedback.

My planned trace: Show/Type/Year

Why empty/spaces-only query with a valid nickname shows all three: that way if no results are entered I don't lose my array off the screen

Where/how I will preserve the three-record source: const decade {show,type,year} first variable in JS easier to find and troubleshoot from

## Trace the planned invalid-nickname path

Explain: current nickname → trim → empty decision → clear old personalized greeting → helpful feedback → render full source/count 3 → leave handler without running query search. The query must not hide records when the required nickname is invalid.

My planned trace: decades/trim/ if/for /render activity/ textContent / length/ results 

Why clear old output and keep form controls usable: so the data isn't stored or built up and new results can be rendered.

## Friday walkthrough — brief takeaway, no separate essay

- Route/date: live teacher walkthrough / shared deck and guides, with date:  https://luckey91.github.io/lvl1OctCapstone/ 12/17/26
- One useful takeaway about a decision or sequence: Be careful with how wide I make text and applying width in css
- How it affects my plan: be mindful of placement when in css and remember row and colum rules 
- Current file or starting point: lvl1octcapstone index.html
- Next concrete implementation step for Week 8: focus on js and the components needed for rendering results
- One question for instructor/TA: a second pair of eyes to view my website from an end user perspective no questions really

If called for Badge 3, save and leave current file, last observed result, and next step. Resume afterward. Keep interview prompts, scores, and other students' information private.

[Back to README](README.md).