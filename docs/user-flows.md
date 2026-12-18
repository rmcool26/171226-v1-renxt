# Renxt — User Flows and Interaction States

Detailed wireframes and motion states: `docs/07-ux-wireframes-and-states.md` and `docs/09-motion-specification.md`.

| Flow | Frontend behaviour | Service boundary |
|---|---|---|
| Public navigation | Responsive menu, keyboard/Escape dismissal and focus return. | No authentication. |
| Property discovery | Marketplace, detail and investment-review templates with disconnected inventory state. | No live property feed or investment submission. |
| Category exploration | Home hero category controls update local educational copy and illustrative line art. | No live inventory. |
| Owner listing | Seven-step local wizard and review summary. | No saved submission or file upload. |
| Account entry | Local preview feedback. | No authentication, password handling or account creation. |
| Admin review | Queue/detail templates. | No decision persistence or permission enforcement. |
| Transaction lookup | Local ID validation and disconnected response. | No authoritative transaction API. |

Use explicit loading, empty, error, preview and disabled states. High-consequence actions cannot show success without an authoritative service response. Preserve keyboard/touch parity and reduced-motion support.
