# Lajittelu Peli

This project is meant to teach its users especially young students about how to dispose waste materials and to what type of bin a certain waste material belongs too. The app contains different waste materials from different areas. The users can select a category by which waste materials related to the selected category will be loaded one after the other. The user can then try and answer to which type of bin the loaded waste material belongs too.

## The Structure

the overall structure of the project

```
LajitteluPeli
├── README.md
├── backend
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── frontend
│   ├── README.md
│   ├── eslint.config.js
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── public
│   │   ├── Firefly (3).png
│   │   ├── favicon.svg
│   │   ├── hero.png
│   │   ├── icons.svg
│   │   └── logo.svg
│   ├── src
│   │   ├── App.tsx
│   │   ├── AuthProvider.tsx
│   │   ├── ProtectedRoutes.tsx
│   │   ├── admin
│   │   ├── assets
│   │   ├── auth
│   │   ├── components
│   │   ├── css
│   │   ├── main.tsx
│   │   ├── user
│   │   └── utils
│   ├── tsconfig.app.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
└── harjoitus3-aineisto
    ├── graafinen-ohje.html
    ├── rautalanka-etusivu.svg
    ├── rautalanka-hallinta.svg
    ├── rautalanka-peli.svg
    └── tietokanta.sql

```

## Test accounts

These are mock accounts for development and testing only. All accounts share the same password.

**Password for all accounts:** `password123`

### Admins

| Name         | Email                       | Role  |
| ------------ | --------------------------- | ----- |
| Pekka Vihreä | pekka.vihrea@vihreakenno.fi | admin |
| Aino Kasvi   | aino.kasvi@vihreakenno.fi   | admin |

### Users

| Name           | Email                      | Role |
| -------------- | -------------------------- | ---- |
| Matti Virtanen | matti.virtanen@example.com | user |
| Liisa Korhonen | liisa.korhonen@example.com | user |
| Juhani Mäkelä  | juhani.makela@example.com  | user |
| Sari Nieminen  | sari.nieminen@example.com  | user |
| Timo Laine     | timo.laine@example.com     | user |

NB: Passwords are stored as bcrypt hashes in the database.
