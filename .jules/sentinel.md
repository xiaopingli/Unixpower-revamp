## 2025-05-24 - Unused API Key Configuration in Build Tool
**Vulnerability:** Found `GEMINI_API_KEY` defined in `vite.config.ts` via `process.env` injection, despite being completely unused in the application source code.
**Learning:** Boilerplate or template code often includes placeholder configurations for external services (like Gemini) that are not actually used, creating a false sense of dependency and potential for accidental key exposure if developers fill them in without checking usage.
**Prevention:** Audit build configuration files (`vite.config.ts`, `webpack.config.js`) for unused environment variable definitions and remove them to reduce attack surface and confusion.
