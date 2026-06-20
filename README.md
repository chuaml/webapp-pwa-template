# EXAMPLE_APP

<!-- description... -->
<!-- description... -->


todo on new project:
* find and replace all placeholder name `EXAMPLE_APP`
    * on top, in `README.md`
    * in `/index.html`
    * in `package.json`
    * in `wrangler.jsonc`


## Note

To be deployed to Cloudflare "Pages" --Worker and NOT the Cloudflare Worker--
* do NOT deploy to GitHub Pages, which is problematic on resource path issues (absolute path `/**`) due to GitHub using sub-page path as project root


## Deployment | Cloudflare Pages

To test (Cloudflare Pages) locally:
```bash
npx wrangler pages dev
```

To deploy to Cloudflare Pages (Cloudflare "Pages", NOT "Workers"):
```bash
export CLOUDFLARE_API_TOKEN="API_TOKEN"  ## login via token (if from dev-container)
npm run build && npx wrangler pages deploy dist/
```
Note: create API_TOKEN from Cloudflare account | ( Manage account -> Account API tokens )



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
