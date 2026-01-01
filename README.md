# sveltekit-ssr

A small SvelteKit app written in TypeScript. Pages are rendered on the server for every request. There is no database.

## Endpoints

- `GET /`: home page with a link to the request page.
- `GET /request?id=<id>`: renders the id on the server into `<p data-request-id="<id>">`. The id must match `^[A-Za-z0-9_-]{1,64}$`, otherwise the response is 400.
- `GET /health`: JSON `{"app":"sveltekit-ssr","status":"ok","checks":{"build":{"ok":true,...}}}` with status 200. The `build` check fails and the status is 503 when the server runs in development mode. With `?nonce=<value>` (same pattern as above) the nonce is echoed as `"nonce"`; an invalid nonce answers 400 `{"error":"invalid nonce"}`.

## Environment variables

None.
