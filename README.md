# Randa

Web front end for Randa, a tool for Rwandan merchants to manage sales, stock and EBM invoices.
The interface is in Kinyarwanda, English and French. Translations are in `src/i18n/translations.js`.

## Run

```bash
npm install
npm run dev
```

## Pages

| Address | Page |
| --- | --- |
| `#top` | Landing page |
| `#/login` | Log in |
| `#/signup` | Create account |
| `#/contact` | Contact |

## Before launch

- Login, signup and contact forms have no backend. They tell the visitor nothing was sent.
- EBM invoicing is not built. It needs RRA certification before it is offered as live.
- Replace the placeholder details in `src/contact.js` and add a WhatsApp link.
- Sales figures on the landing page are sample data.
