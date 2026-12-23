# Dalovca - Client Public

Public site for Dalovca customers. Browse the workwear collection, search, filter by category, sort, and open a product detail.

Live: https://dalovca-public.web.app

## Pages

| Path | Page |
|---|---|
| `/` | Home: hero, categories, product list (search, filter, sort, pagination), about |
| `/products/:id` | Product detail |

## Run Locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
firebase deploy --only hosting
```