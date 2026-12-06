# Gleiverson Morete | Product engineering portfolio

I build software for people who work in the field and the teams who support them. My background includes 12+ years in industrial reliability, retail operations leadership, and delivery of web, mobile and automation products. I’m based in Groningen, Netherlands.

## Selected projects

| Project | Problem and contribution | Public evidence |
| --- | --- | --- |
| Inovar Service | I develop field-service software for heavy equipment. Technicians can capture a signed record without connectivity; the server must confirm before the work order is marked complete. | [App Store listing and release notes](https://apps.apple.com/br/app/inovar-service/id6835215021) |
| RGIS Netherlands | I independently designed and built a bilingual recruitment and onboarding platform, with separate interfaces for candidates and hiring staff. | [Public recruitment website](https://workatrgis.nl/) |
| VixAI Connect | I developed AI workflow tools, including a connector that separates creating a draft from approving and scheduling publication. | [Public project documentation and examples](https://github.com/vixainlbr1/vixai-connect) |

## Demo: offline work-order sign-off

Open [docs/index.html](docs/index.html) locally, or serve the `docs` directory as a static site. No API credentials, installations or backend are necessary. The local view and a fictional server are simulated in JavaScript. No data leaves the page; the demo resets on reload.

1. Go offline and save the sample sign-off. The order stays pending.
2. Reconnect and enable **Lose the next sync reply**. Sync once. One server write has occurred, but the order stays pending in the UI.
3. Sync again. The same request produces a receipt without a second write.

Run the included model tests with `node --test tests/*.test.cjs`. They cover offline capture, server confirmation, repeated retries and attempts to sync an unsigned draft.

The case studies describe public product behavior and personal contributions. This brand-neutral simulation was written separately; it uses no production code, screenshots, schemas, credentials, or real users' data.
