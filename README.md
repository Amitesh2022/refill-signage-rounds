# Refill Signage Rounds

Keep public refill directions useful by checking the signs along each walking route.

## Live demo

[Watch the walkthrough](docs/demo.webm). To try it yourself, run both services below. No hosted version is provided.

## Screenshots

![Rounds queue](docs/screenshot.png)
![Signage round editor](docs/editor.png)

## Main features

- Search by title, team, reference or notes. Filter by refill setting or stage and sort by date, title or measured value.
- Create and edit records with unique references and two checked quantities.
- Review completed records and export their evidence as CSV.

## Technology used

React, TypeScript, Java 21, Spring Boot, JDBC and H2.

## Installation instructions

Install Node.js 24, Java 21 and Maven. In `backend/`, run `mvn spring-boot:run`. From the project folder, run `npm ci` and `npm run dev`. Open the address printed by the frontend.

## Commercial licensing/contact

Contact [Amitesh2022](https://github.com/Amitesh2022) for commercial licensing.

## Business problem and users

City teams and refill partners have to check that printed directions still match public refill points. [Background](https://www.brussels.be/drink-water).

## Key workflows

Open the queue, add a signage round, then update it after the review. Verify a round when every sign has been checked and the record explains what was updated. This tool does not test water quality or indicate that a fountain is operating. Use Verified routes to read or export completed records.

## Framework highlights

React uses hooks to subscribe to state, update filters and memoise the queue.

## Java backend highlights

`GET /api/records` lists, searches and filters by stage. `POST /api/records` creates, and `PUT /api/records/{id}` updates. `GET /api/health` reports API health. The service checks amounts and completion rules and the database rejects duplicate references.

## Architecture and state flow

The queue, editor, guide and results use separate hash routes. The frontend calls Java through the development proxy and displays the record returned by the API. The controller, service and JDBC storage are separate, and H2 keeps records across reloads.

## Accessibility and responsive behaviour

Inputs are labelled, focus is visible, and save and error messages are announced. Filter controls and records stack on narrow screens.

## Verification commands

- `npm test`, `npm run lint --if-present` and `npm run build`.
- In `backend/`, run `mvn verify`.

## Structure

- `src/`: pages, store and tests.
- `backend/`: Java API, domain validation, database and Java tests.
- `docs/`: screenshots and walkthrough.

## Tradeoffs

This is one local workspace with fictional data. It does not have accounts or live integrations.

## Roadmap

Add route versions and image references for field teams.
