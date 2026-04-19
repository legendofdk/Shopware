# Shop

Monorepo demo cho he thong ban quan ao online.

## Chay du an

Backend:

```bash
npm run dev:backend
```

Frontend:

```bash
npm run dev
```

Mo web:

```txt
http://localhost:5173/
```

API backend:

```txt
http://127.0.0.1:4000
```

## Tai khoan admin mau

```txt
Email: admin@shop.local
Password: admin123
```

## Chuc nang hien co

- Dang ky tai khoan.
- Dang nhap bang JWT.
- Luu user vao database dev dang JSON file.
- Lay san pham tu backend API.
- Gio hang theo user dang nhap.
- Dat hang that tu gio hang.
- Tru ton kho khi dat hang.
- Admin them/xoa mem san pham.
- Admin upload anh local.
- Mock thanh toan online.
- Mock tinh phi van chuyen.
- Frontend React ket noi backend API.

## Luu y database

Hien tai backend dang dung file `backend/data/database.json` lam database dev de chay nhanh tren may local. Khi can len production, thay lop database bang PostgreSQL/MySQL/MongoDB thong qua Prisma hoac ORM tuong ung.

