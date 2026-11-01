# Deployment steps

deploy to Cloudflare Pages
* deploy from within dev container, port forwarding to host machine is required


## 1. Login via web browser
when deploying from within a container, ensure `callback-host` and `callback-port` are set for browser from host-machine connect to dev-container
```bash
npx wrangler login --callback-host 0.0.0.0 --callback-port 8976
```

## 2. Run Single Deploy Command
Using the configured npm script in [package.json](file:///app/package.json):

```bash
npm run deploy
```

This runs `vite build` followed by `wrangler pages deploy ./dist/`.

### Alternatively: Direct Wrangler CLI command
you must login first, ensure `callback-host` and port are set for browser from host-machine connect to dev-container
```bash
npx wrangler login --callback-host 0.0.0.0 --callback-port 8976
```

```bash
npx wrangler pages deploy ./dist/
```

To specify production branch explicitly:
```bash
npx wrangler pages deploy ./dist/ --branch main
```
