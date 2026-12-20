# NETWORK.md — complete after publishing your own live site

**Live URL:** `https://YOUR-USERNAME.github.io/sdg-local-impact/`  
**Date tested:** [enter actual date]  
**Browser:** [enter browser and version]

Do not copy another student's screenshots or values. Capture the Network tab from your own GitHub Pages website.

## 1. Page request

1. Open your live URL.
2. Press F12 → Network → reload the page.
3. Select the document request for `/sdg-local-impact/`.
4. Record the request method, status code, and request URL.
5. Save a screenshot as `images/network-page-request.png`.

- Request method: [GET / other]
- Status code: [actual result]
- Explain: [what the status means]

## 2. data.json request

1. In Network, select `data.json`.
2. Record its request method, status and response size.
3. Save a screenshot as `images/network-data-json.png`.

- Request method: [actual result]
- Status code: [actual result]
- Explain how `fetch("data.json")` retrieves the file.

## 3. Three response headers

Record three headers exactly as shown in your own browser and explain them. Examples you may see include:

| Header | Your observed value | What it means |
|---|---|---|
| `content-type` | [fill] | Describes the format of the response body. |
| `cache-control` | [fill] | Gives caching instructions to the browser and intermediaries. |
| `etag` | [fill] | A validator used to check whether a cached response is still current. |

Your live response may differ. Do not fill in guessed values.

## 4. Second load and cache

Reload the site a second time. Check whether the page or `data.json` request shows status `304`, a memory/disk cache note, or another result. Save a screenshot as `images/network-second-load.png` and explain what actually happened.

## 5. URL anatomy

For your actual live URL, identify:

- Scheme: `https`
- Host: `[YOUR-USERNAME].github.io`
- Path: `/sdg-local-impact/`
- Query string: [none, or record it if you used one]

## 6. DNS lookup

Run this in Command Prompt or terminal:

```bash
nslookup YOUR-USERNAME.github.io
```

Paste your own output below and briefly explain that DNS translates the hostname into IP address information used to reach the GitHub Pages host.

```text
[Paste your actual nslookup output here]
```

## 7. Static or dynamic?

This is a static website hosted by GitHub Pages. The browser downloads HTML, CSS, JavaScript and JSON files. JavaScript changes the page in the browser, and `localStorage` saves favourites and form-added records on the visitor's device. There is no server-side application or shared database in this assignment version, so one visitor's localStorage changes are not automatically sent to other visitors.
