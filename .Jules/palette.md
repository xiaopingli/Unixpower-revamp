## 2025-02-20 - Maintenance Calculator Accessibility
**Learning:** For inputs with visible labels that include the dynamic value (e.g., "Points: 16"), using a static `aria-label` prevents screen readers from redundantly announcing the value, as the input element handles the value announcement natively.
**Action:** When visible labels contain dynamic values, prioritize `aria-label` with static text for the accessible name.
