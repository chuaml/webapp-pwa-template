# EXAMPLE_APP

<!-- description... -->
todo on new project:
* find and replace all placeholder name `EXAMPLE_APP`
    * on top, in `README.md`
    * in `/index.html`
    * in `package.json`
    * in `wrangler.jsonc`


## Note

To be deployed to Cloudflare Worker --Worker and NOT Cloudflare Pages--
* do NOT deploy to GitHub Pages, which is problematic on resource path issues (absolute path `/**`) due to GitHub using sub-page path as project root


## Cloudflare worker

To test it locally:

```bash
npx wrangler pages dev
```



## Dev commmands

development
```bash
npm install
npm run dev -- --host
npm run build
npm run preview -- --host
```
note: `dev` and `preview` use `-- --host` when running in a docker container, to allow other device in same network to connect

AI vibe coding, use free Google Anti-gravity
```bash
# curl -fsSL https://antigravity.google/cli/install.sh | bash  ## installation 
agy
```
note: Gemini CLI `gemini` is deprecated since 2026-06-19



