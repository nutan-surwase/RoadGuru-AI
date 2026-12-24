# Batch 13 — API and Upload Security Hardening

## Added
- Exact-origin CORS allow-list controlled by `FRONTEND_ORIGINS`; localhost Vite origins are the development defaults.
- Basic security response headers and removal of the Express `X-Powered-By` header.
- General API request rate limit (180 requests per IP per minute), alongside the existing stricter authentication rate limit.
- JSON request body limit reduced to 256 KB.
- Upload filenames are random UUIDs with server-selected extensions; original filenames are not used in paths.
- Upload size/file-count limits and image signature checks for JPEG, PNG and WEBP, in addition to MIME checks.
- Upload error responses are returned as JSON; uploaded files that fail signature validation are deleted.
- Upload static serving disables directory indexes and dotfiles.

## Configuration
- Set `FRONTEND_ORIGINS` to the exact deployed frontend origin(s), comma-separated, in the backend environment.
- Keep `JWT_SECRET`, database credentials and provider keys only in backend environment variables.

## Limitations
- Rate limiting is in-memory and per process; use a shared store (for example Redis) behind multiple instances.
- Signature checks validate file format headers, not whether an image contains malicious payloads or unsafe content. Consider image re-encoding/scanning before production.
- No full security audit, penetration test, TLS termination validation, or live deployment test was performed.
