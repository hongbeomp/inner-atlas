# Inner Atlas

A Truity / 16Personalities-style Big Five report. Take the Johnson 120 IPIP-NEO, import a [bigfive-test.com](https://bigfive-test.com) result link, or open the two featured portraits.

## Run locally

```bash
cd ~/Products/inner-atlas
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). Use the EN / 한국어 toggle in the header.

```bash
npm run build
npm start
```

## Featured results

- [RLOAI · The Careful Idealist](/result/6a8fdfa692740cec54360b70)
- [RCOAN · The Steady Steward](/result/6a8fe2c592740cec54360ba6)
- [Compare](/compare)

Import any other `bigfive-test.com/result/...` link from the home page. Shareable result URLs encode the 30 facet scores.

## Stack

Next.js, TypeScript, Tailwind, shadcn/ui, `@alheimsins/b5-johnson-120-ipip-neo-pi-r`.
