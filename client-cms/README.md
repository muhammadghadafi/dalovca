# Dalovca - Client CMS

Internal CMS for Dalovca Admin and Staff. Customers can not access this site.

Live: https://dalovca-cms.web.app

## Pages

| Path | Page | Access |
|---|---|---|
| `/login` | Login | Guest |
| `/dashboard` | Product list (search, filter, sort, pagination, delete) | Admin, Staff |
| `/categories` | Category list | Admin, Staff |
| `/products/add` | Add product | Admin, Staff |
| `/products/edit/:id` | Edit product | Admin, owner Staff |
| `/products/upload/:id` | Upload product image | Admin, owner Staff |
| `/add-staff` | Register new staff | Admin |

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