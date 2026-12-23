# Columbus School admissions portal

A bilingual registration and sign-in prototype for the Lương Yên campus in Hanoi. The frontend uses HTML, CSS, JavaScript and inline SVG. It runs without a build step.

## Run locally

From the repository root, run the following command with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory frontend
```

Open [the local preview](http://127.0.0.1:8000). All fonts and illustrations are served locally.

## Try the demo

Use fictional details only. Enter a sample name, an address such as `demo@example.org` and a test number such as `0000000000`. Accept the preview consent checkbox and enter `123456` at the verification step.

- Try the VI / EN switch, day and night modes, motion toggle, lighthouse and sailboat.
- Check that the three portholes light up as each field passes its local validation.
- Select Gmail, Facebook or VNeID. Each displays a local message without submitting the form.
- Repeat on the sign-in screen. The password and reset flows are simulated.

## Source map

| File | Responsibility |
| --- | --- |
| `frontend/index.html` | Page structure, inline SVG map, provider icons and preview content security policy |
| `frontend/style.css` | Responsive form layout, colours, background position and animations |
| `frontend/app.js` | Vietnamese and English copy, demo form state, validation, provider placeholders and scene controls |

The form holds temporary values in memory. No email is sent, no credentials are verified, and no student records, payments or accounts are created. Reloading clears the demo.

## Future integrations

The provider buttons call `startProviderSignIn(id)` in `frontend/app.js` with `gmail`, `facebook` or `vneid`. The VNeID badge is a temporary visual marker. Replace the placeholder handler when backend authentication is ready. Keep provider secrets on the server. Review the page's restrictive content security policy when adding real endpoints.

The local fonts include their SIL Open Font License files. School and provider marks belong to their respective owners.
