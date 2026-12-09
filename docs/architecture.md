# Architecture notes

- The UI is hosted inside SharePoint. The host page sets `window.__WOH_USER__` to the signed-in user's e-mail,
  and every API call sends it as `X-User-Email`. The API trusts this header because it only accepts traffic
  from the SharePoint proxy.
- The work order API owns work orders, approvals, invoices and audit history. It calls the parts service for
  prices and reservations using a service token.
- Lists are loaded once and filtered in the browser. Server-side reports exist for finance exports that span
  all requesters.
- Notifications are written to a table; a separate sender job (not in this repo) delivers them.
