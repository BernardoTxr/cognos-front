# Cognos

![Cognos](src/assets/images/logo_horizontal.png)

A hardware-and-software project developed for **PCS3643 — Software Engineering at Universidade de São Paulo**. Cognos explores how cognitive games, session records, and performance visualizations can support interaction between patients and therapists.

This repository presents the **Expo / React Native frontend**. The backend is deliberately omitted from the public release; the frontend remains available to show the application, its structure, and the course project.

## What we built

- Separate patient and therapist navigation, account, and connection flows.
- Games covering reaction, memory, visual search, and Wisconsin-style card sorting.
- A therapist dashboard with game-specific metrics, averages, standard deviations, and session aggregation.
- A shared wiki with post submission and moderation flows.
- A frontend that forms part of the broader hardware-and-software project.

The application is a **course prototype**, not a clinically validated assessment or treatment tool. The hardware implementation and backend services are outside the scope of this public frontend repository.

## Explore the code

| Path | Contents |
| --- | --- |
| `App.tsx` | Application entry point |
| `src/navegation/` | Authentication, patient, and therapist navigation |
| `src/screens/Jogos/` | Game screens |
| `src/screens/Dashboard/` | Performance dashboard |
| `src/screens/Wiki/` | Wiki and post-submission screens |
| `src/components/` | Shared controls, charts, and connection components |
| `src/context/` | Authentication and application context |
| `src/services/` | HTTP client and backend-service calls |
| `src/themes/` | Colours, fonts, and spacing |

The stack includes TypeScript, Expo, React Native, React Navigation, TanStack Query, Axios, and React Native Chart Kit.

## Start the frontend

Use **Node.js 20.19.4 or newer** and npm. From the repository root:

```sh
npm ci
npm run web
```

This starts the Expo SDK 54 web version. The public introduction and login screens can be viewed without a backend. For an emulator or compatible mobile development build, use `npm start`; native builds and hardware integration have not been validated in this presentation update.

To generate the web bundle:

```sh
npm run export:web
```

Expo writes the static files to `dist/`. The repository does not include the former Mentuca cloud-project identifiers; configuring a new native/EAS build requires your own project settings.

**Backend availability:** starting the frontend does not make the full application available. Authentication, patient–therapist connections, stored game sessions, wiki content, and dashboard data require the private backend. No public backend or standalone mock mode is provided here.

For the original local setup, the backend listens on port `8000` and the frontend development server on port `8081`. The API address is configured in [`src/services/api.ts`](src/services/api.ts), currently as `http://localhost:8000/`. A physical device needs a reachable backend address rather than the device's own `localhost`.

## Checks and current limits

Dependency installation (`npm ci`), TypeScript checking (`npm run typecheck`), and the static web export (`npm run export:web`) have been checked. A successful export validates bundling, not the backend-dependent flows.

The historical lint configuration still reports unused code and environment/global issues; `npm run lint` is not yet clean. Native builds, physical hardware communication, authentication, and patient data flows require their respective environments and have not been tested here.

## Application flows

**Patient:** create a patient account, request a connection with a therapist, choose a game, read its instructions, and complete a session. The implemented course walkthrough includes *Encontre a Bola*, *Jogo da Reação*, *Jogo da Memória*, and *Wisconsin Card Game*.

**Therapist:** connect with a patient, browse or submit wiki posts, and inspect patient/game performance in the dashboard. Wiki publication requires moderator approval.

The *Cognos Math* screen originated in another class and was excluded from the original course testing walkthrough.

## Team

- Bernardo Asztalos Teixeira
- Beatriz Barreto Tavora
- Hugo Spadete Arrivabene
- Caique Granja Maia
