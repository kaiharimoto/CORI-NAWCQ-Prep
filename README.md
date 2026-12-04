# labrynth.info

The deck guide kai publishes from Neue Master Tool. Cloudflare builds this repository and serves it at
https://labrynth.info.

- `index.html` is written by Neue (Settings › Your site, and the guide's Publish switch). It is replaced on every
  publish, so don't edit it by hand.
- `service-worker.js` removes the old prep site from browsers that kept a copy offline. Leave it in place.
- `CNAME` names the domain.

The old NAWCQ 2026 prep site is in this repository's history.

`privacy.html`, `terms.html` and `style.css` are Neue Master Tool's privacy policy and terms, copied from
`kai-master-tool/site/`, so a link to them at labrynth.info (Google's sign-in screen for Drive sync) keeps working. The
app's own page is at https://kaiharimoto.github.io/kai-master-tool/.
