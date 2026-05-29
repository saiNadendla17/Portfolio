# Leadership Portfolio Redesign — Rationale

## Design goal
Create a career portfolio page that reads like a personal pitch deck, not a metrics dashboard. The redesign leads with narrative and identity, then uses the data as evidence.

## What I changed
- Added a strong executive headline and supporting story block to make the page feel like a career artifact.
- Kept employee identity, month, and UID visible to anchor the document.
- Reduced the emphasis on equal-sized metric panels and instead layered the content by importance:
  - Executive summary as the first impression
  - Contribution story as the main work narrative
  - Capability growth as the progress signal
  - KPI impact, constraints, and trajectory as supporting context.

## Design decisions
1. **Story-first presentation**
   - The top section is a narrative summary, not a dashboard grid.
   - Highlighted three key monthly outcomes with short text pills, so the reviewer sees the story immediately.

2. **Professional visual hierarchy**
   - Strong typography and dark glassmorphism give the page a modern portfolio feel.
   - The most important sections are larger and more descriptive, while secondary sections remain compact.

3. **Data-driven but human**
   - Metrics are present, but they support the story rather than dominate it.
   - The constraint section is honest and factual, framed as learning signals.

## Design challenges solved
- **Dashboard look**: Replaced metric-heavy cards with a narrative hero and story-driven section headings.
- **Personal context**: Added a clear identity block and executive headline so the page feels owned by the employee.
- **Section balance**: Preserved all six required sections while improving readability and reducing visual clutter.

## What I would improve later
- Add a small persona / stakeholder summary line to reinforce who the document is for.
- Use real backend field names from `data-model.ts` and `mock-portfolio-data.json` in the visual copy.
- Add a second page or modal for deeper KPI and constraint-tracking details without crowding the main view.

## Data fidelity
- The layout is built directly from sample portfolio data in `data.js`.
- I also added `mock-portfolio-data.json` and `data-model.ts` to represent the data source and field structure.
- The design remains aligned with the provided fields and keeps the numbers as evidence, not the main story.
