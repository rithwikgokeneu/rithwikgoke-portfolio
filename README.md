# Rithwik Goke — Portfolio

Personal portfolio site. Built on the [masterPortfolio](https://github.com/ashutosh1919/masterPortfolio) template (Create React App, React 16, react-router, styled-components).

## Develop

Requires Node 22 (react-scripts 5.0.1 / webpack 5).

```bash
nvm use            # uses .nvmrc (Node 22)
npm install --legacy-peer-deps
npm start          # http://localhost:3000
npm run build      # production build -> build/
```

## Editing content

All personal data lives in [`src/portfolio.js`](src/portfolio.js). Project cards are in [`src/shared/opensource/projects.json`](src/shared/opensource/projects.json). The GitHub auto-fetch (`git_data_fetcher.mjs`) is intentionally NOT wired into the build — no token needed.
