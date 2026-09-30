# Change: Restore the French accents in the news page text

severity: patch
changelog: Restore the French accents in the news page's empty-state line and "Restez informé" call to action

## Why

The French news page's empty-state line and "Stay Updated" call to action were written without accents: "bientot", "mises a jour", "informe", "activites", "evenements". 0.14.5 moved them verbatim into `news.checkBackSoon`, `news.stayUpdated` and `news.stayUpdatedText`. They breach the spec's "Language-specific diacritics" scenario, which allows no plain-ASCII substitutions (REQ-CYCL-025).

## What Changes

- French values only:
  - `news.checkBackSoon`: "Revenez bientôt pour les mises à jour du projet !"
  - `news.stayUpdated`: "Restez informé"
  - `news.stayUpdatedText`: "Suivez l'avancement du projet CYCLOS et recevez des mises à jour sur nos activités, événements et ressources."
- I checked the other French strings added or changed this sprint (news UI labels, guide download labels, Resources description, paragraph and heading), and all of them already carry their accents
- No other language changes

## Impact

- Affected specs: `website` (Multilingual Support: the "Language-specific diacritics" scenario, which this change obeys rather than alters, gains French examples)
- Affected files: `src/i18n/translations.ts` (fr block)

## Request Source

- **Request**: REQ-CYCL-025 (sprint 2026-S1), follow-up from REQ-CYCL-010, decided 2026-09-30
