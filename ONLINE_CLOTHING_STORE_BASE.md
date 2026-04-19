# Base Spec: He thong ban quan ao online

Tai lieu nay dung lam nen tang phan tich va trien khai cho mot he thong ban quan ao online. Backend su dung Node.js, frontend su dung React.

## 1. Muc tieu he thong

He thong cho phep khach hang xem san pham thoi trang, tim kiem, loc theo danh muc/kich co/mau sac/gia, them vao gio hang, dat hang va thanh toan. Quan tri vien co the quan ly san pham, ton kho, don hang, khach hang, khuyen mai va noi dung hien thi.

## 2. Vai tro nguoi dung

### 2.1. Khach vang lai

- Xem trang chu, danh sach san pham, chi tiet san pham.
- Tim kiem va loc san pham.
- Xem bai viet, chinh sach, lien he.
- Dang ky tai khoan.
- Them san pham vao gio hang tam thoi.

### 2.2. Khach hang da dang nhap

- Dang nhap, dang xuat, quen mat khau, doi mat khau.
- Quan ly thong tin ca nhan.
- Quan ly dia chi giao hang.
- Them, sua, xoa san pham trong gio hang.
- Dat hang, thanh toan, theo doi trang thai don hang.
- Xem lich su mua hang.
- Huy don hang khi don con o trang thai cho phe duyet.
- Danh gia san pham da mua.
- Quan ly danh sach yeu thich.

### 2.3. Quan tri vien

- Dang nhap trang quan tri.
- Quan ly danh muc, thuong hieu, san pham, bien the san pham.
- Quan ly hinh anh san pham.
- Quan ly ton kho theo size, mau, SKU.
- Quan ly don hang va cap nhat trang thai.
- Quan ly nguoi dung, phan quyen.
- Quan ly ma giam gia, chuong trinh khuyen mai.
- Quan ly banner, landing content, bai viet.
- Xem dashboard thong ke doanh thu, don hang, san pham ban chay.
- Cau hinh phuong thuc thanh toan, van chuyen, thue, phi ship.

## 3. Chuc nang frontend React

### 3.1. Public site

- Trang chu:
  - Banner chinh.
  - Danh muc noi bat.
  - San pham moi.
  - San pham ban chay.
  - San pham dang giam gia.
  - Bo suu tap theo mua hoac chien dich.
- Trang danh sach san pham:
  - Phan trang hoac infinite scroll.
  - Sap xep theo moi nhat, gia tang dan, gia giam dan, ban chay.
  - Loc theo danh muc, thuong hieu, size, mau, khoang gia, chat lieu, gioi tinh.
  - Hien thi trang thai het hang, dang giam gia.
- Trang chi tiet san pham:
  - Gallery hinh anh.
  - Ten, gia, gia khuyen mai.
  - Mo ta ngan va mo ta chi tiet.
  - Chon size, mau, so luong.
  - Bang huong dan chon size.
  - Ton kho kha dung theo bien the.
  - San pham lien quan.
  - Danh gia va binh luan.
- Gio hang:
  - Them, sua so luong, xoa san pham.
  - Kiem tra ton kho.
  - Ap dung ma giam gia.
  - Tinh tam tinh, phi ship, giam gia, tong tien.
- Checkout:
  - Chon dia chi giao hang.
  - Nhap thong tin nguoi nhan.
  - Chon phuong thuc van chuyen.
  - Chon phuong thuc thanh toan.
  - Xac nhan don hang.
- Tai khoan nguoi dung:
  - Ho so ca nhan.
  - So dia chi.
  - Lich su don hang.
  - Chi tiet don hang.
  - San pham yeu thich.
  - Doi mat khau.
- Trang noi dung:
  - Gioi thieu.
  - Lien he.
  - Chinh sach doi tra.
  - Chinh sach bao mat.
  - Dieu khoan su dung.
  - Huong dan mua hang.

### 3.2. Admin dashboard

- Dang nhap admin.
- Dashboard tong quan:
  - Tong doanh thu.
  - Tong don hang.
  - Don hang moi.
  - San pham sap het hang.
  - Bieu do doanh thu theo ngay/thang.
- Quan ly san pham:
  - Them, sua, xoa mem san pham.
  - Quan ly bien the theo size, mau, SKU.
  - Upload va sap xep hinh anh.
  - Bat/tat hien thi san pham.
  - Cau hinh san pham noi bat, san pham moi, san pham khuyen mai.
- Quan ly danh muc:
  - Tao danh muc cha/con.
  - Sap xep thu tu hien thi.
  - Bat/tat danh muc.
- Quan ly don hang:
  - Loc theo trang thai, ngay tao, khach hang, ma don.
  - Xem chi tiet don hang.
  - Cap nhat trang thai xu ly, giao hang, thanh toan.
  - Huy don, hoan tien neu can.
- Quan ly khach hang:
  - Danh sach tai khoan.
  - Xem lich su mua hang.
  - Khoa/mo khoa tai khoan.
- Quan ly khuyen mai:
  - Tao ma giam gia theo phan tram hoac so tien.
  - Gioi han ngay hieu luc, so lan su dung, gia tri don toi thieu.
  - Ap dung cho toan bo don hang, danh muc hoac san pham cu the.
- Quan ly noi dung:
  - Banner.
  - Bai viet.
  - Bo suu tap.
  - Trang tinh.

## 4. Chuc nang backend Node.js

### 4.1. Auth va phan quyen

- Dang ky tai khoan.
- Dang nhap bang email/password.
- Ma hoa mat khau bang bcrypt/argon2.
- Xac thuc bang JWT access token va refresh token.
- Quen mat khau qua email.
- Doi mat khau.
- Middleware kiem tra dang nhap.
- Middleware kiem tra role: customer, staff, admin, super_admin.

### 4.2. Quan ly san pham

- CRUD san pham.
- CRUD danh muc.
- CRUD thuong hieu.
- CRUD bien the san pham.
- Quan ly size, mau, chat lieu.
- Quan ly ton kho theo variant.
- Tim kiem full-text theo ten, mo ta, SKU.
- Loc va sap xep san pham.
- Soft delete san pham.

### 4.3. Gio hang

- Tao gio hang cho user.
- Them san pham vao gio.
- Cap nhat so luong.
- Xoa san pham.
- Kiem tra ton kho truoc khi checkout.
- Dong bo gio hang khach vang lai sau khi dang nhap.

### 4.4. Don hang

- Tao don hang tu gio hang.
- Luu snapshot gia, ten san pham, variant tai thoi diem mua.
- Cap nhat trang thai don hang.
- Huy don hang theo dieu kien.
- Tru ton kho khi tao don hoac khi thanh toan thanh cong tuy theo luong nghiep vu.
- Hoan ton kho khi huy don.
- Tao ma don hang duy nhat.
- Gui email xac nhan don hang.

### 4.5. Thanh toan

- Ho tro COD.
- Ho tro cong thanh toan online nhu VNPay, MoMo, Stripe hoac PayPal tuy thi truong.
- Webhook cap nhat trang thai thanh toan.
- Luu lich su giao dich.
- Xu ly thanh toan that bai, thanh toan thanh cong, hoan tien.

### 4.6. Van chuyen

- Luu dia chi giao hang.
- Tinh phi ship co ban theo tinh/thanh, quan/huyen hoac gia tri don.
- Tich hop don vi van chuyen neu can: GHN, GHTK, Viettel Post.
- Theo doi ma van don.
- Cap nhat trang thai giao hang.

### 4.7. Khuyen mai

- Ap dung ma giam gia.
- Kiem tra dieu kien:
  - Ngay hieu luc.
  - So lan su dung.
  - Gia tri don toi thieu.
  - User duoc phep su dung.
  - San pham/danh muc duoc ap dung.
- Luu lich su su dung voucher.

### 4.8. Danh gia san pham

- Chi user da mua san pham moi duoc danh gia.
- Danh gia theo so sao va noi dung.
- Upload anh danh gia neu can.
- Admin duyet/an danh gia.

### 4.9. Thong bao va email

- Email xac nhan dang ky.
- Email quen mat khau.
- Email xac nhan don hang.
- Email cap nhat trang thai don hang.
- Thong bao trong he thong cho user/admin.

## 5. De xuat tech stack

### 5.1. Backend

- Runtime: Node.js.
- Framework: Express.js hoac NestJS.
- Database: PostgreSQL hoac MySQL.
- ORM: Prisma hoac TypeORM.
- Cache/session/rate limit: Redis.
- Auth: JWT, refresh token, bcrypt/argon2.
- Upload file: Multer ket hop cloud storage.
- Storage: Cloudinary, AWS S3, Google Cloud Storage hoac local storage cho moi truong dev.
- Validation: Zod, Joi hoac class-validator.
- Logging: Winston hoac Pino.
- Test: Jest, Supertest.
- API docs: Swagger/OpenAPI.

### 5.2. Frontend

- React voi Vite hoac Next.js neu can SEO tot hon.
- Routing: React Router neu dung Vite.
- State server: TanStack Query.
- State client: Zustand, Redux Toolkit hoac Context API.
- Form: React Hook Form.
- Validation: Zod/Yup.
- UI: Tailwind CSS, shadcn/ui, MUI hoac Ant Design.
- Payment redirect/webhook flow tuy cong thanh toan.
- Test: Vitest, React Testing Library, Playwright.

## 6. De xuat cau truc thu muc

### 6.1. Backend Node.js

```txt
backend/
  src/
    config/
    modules/
      auth/
      users/
      products/
      categories/
      brands/
      carts/
      orders/
      payments/
      shipping/
      coupons/
      reviews/
      uploads/
      admin/
    middlewares/
    utils/
    jobs/
    emails/
    database/
    app.ts
    server.ts
  prisma/
    schema.prisma
    migrations/
  tests/
  .env.example
  package.json
```

### 6.2. Frontend React

```txt
frontend/
  src/
    app/
    assets/
    components/
      common/
      layout/
      product/
      cart/
      checkout/
      admin/
    pages/
      public/
      account/
      admin/
    routes/
    hooks/
    services/
    stores/
    types/
    utils/
    styles/
    main.tsx
  public/
  .env.example
  package.json
```

## 7. Data model co ban

### 7.1. User

- id
- fullName
- email
- phone
- passwordHash
- role
- status
- avatarUrl
- createdAt
- updatedAt

### 7.2. Address

- id
- userId
- receiverName
- phone
- province
- district
- ward
- detail
- isDefault
- createdAt
- updatedAt

### 7.3. Category

- id
- parentId
- name
- slug
- description
- imageUrl
- sortOrder
- isActive
- createdAt
- updatedAt

### 7.4. Brand

- id
- name
- slug
- description
- logoUrl
- isActive
- createdAt
- updatedAt

### 7.5. Product

- id
- categoryId
- brandId
- name
- slug
- shortDescription
- description
- material
- gender
- status
- isFeatured
- createdAt
- updatedAt

### 7.6. ProductVariant

- id
- productId
- sku
- size
- color
- colorCode
- price
- salePrice
- stockQuantity
- weight
- isActive
- createdAt
- updatedAt

### 7.7. ProductImage

- id
- productId
- variantId
- imageUrl
- altText
- sortOrder
- isPrimary
- createdAt

### 7.8. Cart

- id
- userId
- createdAt
- updatedAt

### 7.9. CartItem

- id
- cartId
- productId
- variantId
- quantity
- createdAt
- updatedAt

### 7.10. Order

- id
- orderCode
- userId
- receiverName
- receiverPhone
- shippingAddress
- subtotal
- discountAmount
- shippingFee
- totalAmount
- paymentMethod
- paymentStatus
- orderStatus
- note
- createdAt
- updatedAt

### 7.11. OrderItem

- id
- orderId
- productId
- variantId
- productName
- sku
- size
- color
- price
- quantity
- totalPrice
- createdAt

### 7.12. PaymentTransaction

- id
- orderId
- provider
- transactionCode
- amount
- status
- rawResponse
- createdAt
- updatedAt

### 7.13. Coupon

- id
- code
- type
- value
- maxDiscountAmount
- minOrderAmount
- startDate
- endDate
- usageLimit
- usedCount
- isActive
- createdAt
- updatedAt

### 7.14. Review

- id
- userId
- productId
- orderId
- rating
- content
- status
- createdAt
- updatedAt

## 8. Trang thai nghiep vu

### 8.1. Order status

- pending: Don moi tao, cho xac nhan.
- confirmed: Admin da xac nhan.
- processing: Dang chuan bi hang.
- shipping: Dang giao hang.
- delivered: Da giao thanh cong.
- completed: Hoan tat.
- cancelled: Da huy.
- refunded: Da hoan tien.

### 8.2. Payment status

- unpaid: Chua thanh toan.
- pending: Dang cho ket qua thanh toan.
- paid: Da thanh toan.
- failed: Thanh toan that bai.
- refunded: Da hoan tien.

### 8.3. Product status

- draft: Ban nhap.
- active: Dang ban.
- inactive: Tam an.
- out_of_stock: Het hang.
- deleted: Da xoa mem.

## 9. API endpoints co ban

### 9.1. Auth

```txt
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/refresh-token
POST   /api/auth/logout
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
GET    /api/auth/me
PATCH  /api/auth/change-password
```

### 9.2. Products

```txt
GET    /api/products
GET    /api/products/:slug
GET    /api/products/:id/related
POST   /api/admin/products
PATCH  /api/admin/products/:id
DELETE /api/admin/products/:id
POST   /api/admin/products/:id/images
DELETE /api/admin/products/:id/images/:imageId
```

### 9.3. Categories va brands

```txt
GET    /api/categories
GET    /api/categories/:slug
POST   /api/admin/categories
PATCH  /api/admin/categories/:id
DELETE /api/admin/categories/:id

GET    /api/brands
POST   /api/admin/brands
PATCH  /api/admin/brands/:id
DELETE /api/admin/brands/:id
```

### 9.4. Cart

```txt
GET    /api/cart
POST   /api/cart/items
PATCH  /api/cart/items/:itemId
DELETE /api/cart/items/:itemId
DELETE /api/cart
```

### 9.5. Orders

```txt
POST   /api/orders
GET    /api/orders
GET    /api/orders/:id
PATCH  /api/orders/:id/cancel

GET    /api/admin/orders
GET    /api/admin/orders/:id
PATCH  /api/admin/orders/:id/status
```

### 9.6. Payments

```txt
POST   /api/payments/create
POST   /api/payments/webhook/:provider
GET    /api/payments/return/:provider
```

### 9.7. Coupons

```txt
POST   /api/coupons/validate
GET    /api/admin/coupons
POST   /api/admin/coupons
PATCH  /api/admin/coupons/:id
DELETE /api/admin/coupons/:id
```

### 9.8. Reviews

```txt
GET    /api/products/:productId/reviews
POST   /api/products/:productId/reviews
PATCH  /api/admin/reviews/:id/status
```

## 10. Yeu cau bao mat

- Hash password, khong luu plain text password.
- Validate tat ca input tu client.
- Sanitize noi dung HTML neu cho phep rich text.
- Rate limit API dang nhap, quen mat khau, thanh toan.
- Su dung HTTPS tren production.
- Cau hinh CORS ro rang.
- Phan quyen route admin.
- Khong tra ve thong tin nhay cam trong API response.
- Luu secret trong bien moi truong, khong commit `.env`.
- Kiem tra webhook signature tu cong thanh toan.
- Audit log cac hanh dong admin quan trong.

## 11. Yeu cau phi chuc nang

- Responsive tren mobile, tablet, desktop.
- SEO co ban: title, meta description, slug than thien.
- Performance:
  - Lazy load hinh anh.
  - Cache danh muc va san pham pho bien.
  - Pagination cho danh sach lon.
- Accessibility:
  - Form co label.
  - Button co trang thai loading/disabled.
  - Anh co alt text.
- Observability:
  - Log loi backend.
  - Theo doi request latency.
  - Luu error boundary frontend.
- Backup database dinh ky.

## 12. Luong nghiep vu dat hang

1. User them san pham vao gio hang.
2. User cap nhat so luong, chon size/mau.
3. He thong kiem tra ton kho.
4. User nhap/chon dia chi giao hang.
5. User ap dung ma giam gia neu co.
6. He thong tinh tong tien.
7. User chon phuong thuc thanh toan.
8. He thong tao don hang.
9. Neu COD, don hang vao trang thai pending/unpaid.
10. Neu thanh toan online, tao payment transaction va redirect sang cong thanh toan.
11. Webhook cong thanh toan cap nhat paymentStatus.
12. Admin xac nhan va xu ly don.
13. Don duoc giao, cap nhat delivered/completed.

## 13. Checklist MVP

- Auth user: dang ky, dang nhap, dang xuat.
- Trang chu.
- Danh sach san pham.
- Chi tiet san pham.
- Loc/tim kiem/sap xep san pham.
- Gio hang.
- Checkout COD.
- Quan ly don hang user.
- Admin dang nhap.
- Admin CRUD danh muc.
- Admin CRUD san pham va variant.
- Admin quan ly don hang.
- Upload hinh anh san pham.
- Ton kho co ban.
- Email xac nhan don hang.

## 14. Checklist sau MVP

- Thanh toan online.
- Voucher nang cao.
- Danh gia san pham.
- Wishlist.
- Dashboard doanh thu.
- Tich hop van chuyen.
- Notification realtime.
- Goi y san pham.
- Blog/bo suu tap.
- Loyalty point hoac membership.

## 15. Bien moi truong de xuat

```txt
NODE_ENV=development
PORT=4000
DATABASE_URL=
JWT_ACCESS_SECRET=
JWT_REFRESH_SECRET=
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
REDIS_URL=
FRONTEND_URL=http://localhost:5173
UPLOAD_PROVIDER=local
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
SMTP_HOST=
SMTP_PORT=
SMTP_USER=
SMTP_PASS=
PAYMENT_PROVIDER=
PAYMENT_SECRET=
```

## 16. De xuat thu tu trien khai

1. Khoi tao monorepo `backend/` va `frontend/`.
2. Thiet lap database, ORM, migration.
3. Xay auth va phan quyen.
4. Xay module danh muc, thuong hieu, san pham, variant.
5. Xay public product listing va product detail.
6. Xay gio hang.
7. Xay checkout COD va order management.
8. Xay admin dashboard cho san pham va don hang.
9. Them upload anh.
10. Them coupon, email, review.
11. Them thanh toan online va webhook.
12. Them test, logging, API docs va hardening truoc production.

