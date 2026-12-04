# 📋 PLAN.md - Kế hoạch Chuyển đổi Dữ liệu từ Hardcode sang Supabase DB & Admin Portal

Tài liệu chi tiết phân chia công việc (Task Breakdown) cho 2 pha chuyển đổi dữ liệu từ hardcode sang Supabase Database và tích hợp giao diện Quản trị (Admin Portal) cho hệ thống **Sulley Bán Hoa**.

---

## 🟢 PHA 1: Chuyển đổi Quản lý Sản phẩm (Products DB & Admin Portal)

### 1.1 Database & Supabase Storage Setup

- [x] **Task 1.1.1:** Tạo file Migration SQL `supabase/migrations/01_create_products_table.sql` cho bảng `products`.
- [x] **Task 1.1.2:** Thiết lập Storage Bucket `product-images` với chính sách công khai.
- [x] **Task 1.1.3:** Tạo file SQL Seed Data `supabase/seed_products.sql` chứa 24 sản phẩm mẫu.

---

### 1.2 Service Layer & Data Hooks

- [x] **Task 1.2.1:** Cập nhật TypeScript types trong [src/types/product.d.ts](file:///Users/tanthanh/Documents/sulleybanhoa/src/types/product.d.ts).
- [x] **Task 1.2.2:** Tạo Service layer [src/services/productService.ts](file:///Users/tanthanh/Documents/sulleybanhoa/src/services/productService.ts) (CRUD & Upload ảnh).
- [x] **Task 1.2.3:** Tạo React Query custom hooks [src/hooks/useProducts.ts](file:///Users/tanthanh/Documents/sulleybanhoa/src/hooks/useProducts.ts).

---

### 1.3 Admin Portal Product Management (`/admin/products`)

- [x] **Task 1.3.1:** Đăng ký route `/admin/products` trong [src/app/router/routes.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/app/router/routes.tsx) và bổ sung menu link trong [src/components/app-sidebar.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/components/app-sidebar.tsx).
- [x] **Task 1.3.2:** Tạo trang [src/pages/product/ProductListPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/product/ProductListPage.tsx) sử dụng `DataTable` và công cụ bật/tắt nhanh status.
- [x] **Task 1.3.3:** Tạo Dialog Form [src/pages/product/components/ProductFormDialog.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/product/components/ProductFormDialog.tsx) tích hợp Upload ảnh Drag-Drop.
- [x] **Task 1.3.4:** Tích hợp Confirm Dialog xóa sản phẩm an toàn.

---

### 1.4 Chuyển đổi Public Storefront từ Mock sang Supabase DB

- [x] **Task 1.4.1:** Thay thế `MOCK_PRODUCTS` trong [src/pages/shop/ShopPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/shop/ShopPage.tsx) bằng `useProductsQuery()`.
- [x] **Task 1.4.2:** Thay thế `MOCK_PRODUCTS` trong [src/pages/shop/ProductDetailPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/shop/ProductDetailPage.tsx) bằng `useProductDetailQuery(id)`.
- [x] **Task 1.4.3:** Cập nhật [src/pages/landing/LandingPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/landing/LandingPage.tsx) và [src/components/landing/OccasionShowcase.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/components/landing/OccasionShowcase.tsx).

---

## 🟢 PHA 2: Chuyển đổi Nội dung động Landing Page & Store Settings (`store_settings`)

### 2.1 Database Setup cho Cấu hình Tiệm Hoa

- [x] **Task 2.1.1:** Tạo file Migration SQL `supabase/migrations/02_create_store_settings_table.sql`.
- [x] **Task 2.1.2:** Tạo Seed Data ban đầu cho các keys (hero text, banners, faqs, store contact) trong `supabase/seed_store_settings.sql`.

---

### 2.2 Service & Hooks Cấu hình

- [x] **Task 2.2.1:** Tạo [src/services/storeSettingService.ts](file:///Users/tanthanh/Documents/sulleybanhoa/src/services/storeSettingService.ts).
- [x] **Task 2.2.2:** Tạo [src/hooks/useStoreSettings.ts](file:///Users/tanthanh/Documents/sulleybanhoa/src/hooks/useStoreSettings.ts).

---

### 2.3 Mở rộng Admin Portal (`/admin/setting`)

- [x] **Task 2.3.1:** Tạo [StoreConfigPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/setting/components/StoreConfigPage.tsx) cho phép Admin cập nhật thông tin tiệm hoa, hotline, địa chỉ và hero banner trong [src/pages/setting/SettingPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/setting/SettingPage.tsx).

---

### 2.4 Chuyển đổi Landing Page & Storefront Công Khai

- [x] **Task 2.4.1:** Cập nhật [ShopPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/shop/ShopPage.tsx) & [ContactPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/contact/ContactPage.tsx) đọc dữ liệu từ `useStoreSettingsQuery()`.

---

## 🟢 PHA 3: Nâng cấp Bảng Điều Khiển Admin (Admin Dashboard Stats & Financial Tracking)

### 3.1 Tích hợp Card Thống kê Thanh toán & Dư nợ Đơn hàng

- [x] **Task 3.1.1:** Bổ sung `totalPaid` và `totalDue` vào types, service layer và RPC schema.
- [x] **Task 3.1.2:** Cập nhật `StatCard` và `OrderStats` hiển thị 2 thẻ **"Đã thanh toán"** và **"Số tiền cần thu hồi"** với giao diện đồng bộ trang Đơn hàng.
- [x] **Task 3.1.3:** Nâng cấp UI chọn loại hoa (Autocomplete Multi-Select, sắp xếp A-Z) và khắc phục lỗi khởi tạo ngày giao dịch thu chi trong `FinanceTransactionFormDialog.tsx`.
- [x] **Task 3.1.4:** Tích hợp tính năng xoá khoản thanh toán đã nhập trong Chi tiết đơn hàng (`PaymentInfo.tsx`) kèm hộp thoại xác nhận `ConfirmDialog`.
- [x] **Task 3.1.5:** Chuyển đổi bộ lọc thời gian Dashboard (`DashboardFilter.tsx`) từ chọn khoảng ngày sang chọn theo tháng (mặc định tháng hiện tại), tích hợp chọn nhanh năm và nút chuyển tháng tiện lợi.

---

### 3.2 Lịch điều phối giao hoa & Tiến độ cắm hoa (Delivery Calendar & Florist Timeline - Multi View)

- [x] **Task 3.2.1:** Thiết lập kiến trúc Multi-View trong [src/pages/order/OrderListPage.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/order/OrderListPage.tsx) hỗ trợ chuyển đổi 3 chế độ xem (Bảng dữ liệu `table`, Lịch giao hoa `calendar`, Tiến độ trong ngày `timeline`) đồng bộ URL.
- [x] **Task 3.2.2:** Xây dựng component [src/pages/order/components/OrderDeliveryCalendar.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/order/components/OrderDeliveryCalendar.tsx) hiển thị lịch tháng, badge tổng đơn, thống kê trạng thái theo ngày và tương tác chuyển sang xem ngày chi tiết.
- [x] **Task 3.2.3:** Xây dựng component [src/pages/order/components/OrderFloristTimeline.tsx](file:///Users/tanthanh/Documents/sulleybanhoa/src/pages/order/components/OrderFloristTimeline.tsx) hiển thị tiến độ theo khung giờ trong ngày, thẻ đơn chi tiết cho Florist/Shipper, đổi nhanh trạng thái và in hoá đơn.
- [x] **Task 3.2.4:** Kiểm thử đồng bộ Multi-View, đảm bảo toàn vẹn dữ liệu và giữ nguyên 100% tính năng của Table view hiện tại.

---

## 🟢 PHA 4: Quản lý Loại Hoa Đơn Hàng & Kế Hoạch Nhập Hoa Theo Ngày (Flower Order Tracking & Import Planning)

### 4.1 Database Migration & SQL Setup

- [x] **Task 4.1.1:** Tạo file Migration SQL `supabase/migrations/03_add_lead_days_and_order_flowers.sql`.
- [x] **Task 4.1.2:** Thực thi SQL an toàn trên Supabase (thêm cột `lead_days` vào bảng `flower_types` và cột `flowers` vào bảng `orders`).

---

### 4.2 Service Layer & TypeScript Types

- [x] **Task 4.2.1:** Cập nhật TypeScript types trong [src/types/catalog-metadata.d.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/types/catalog-metadata.d.ts) (`leadDays`) và [src/types/order.d.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/types/order.d.ts) (`flowers`).
- [x] **Task 4.2.2:** Cập nhật [src/services/flowerTypeService.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/services/flowerTypeService.ts) và [src/services/orderService.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/services/orderService.ts) để map các trường mới.

---

### 4.3 Quản lý Số Ngày Nhập Trước Loại Hoa (`/admin/categories`)

- [x] **Task 4.3.1:** Cập nhật [FlowerTypeFormDialog.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/category/components/FlowerTypeFormDialog.tsx) bổ sung field nhập số ngày cần nhập trước (`leadDays`, mặc định 0).
- [x] **Task 4.3.2:** Cập nhật bảng Loại hoa trong [CategoryManagementPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/category/CategoryManagementPage.tsx) hiển thị cột số ngày nhập trước trực quan.

---

### 4.4 Nhập Loại Hoa trong Đơn Hàng (`/admin/orders`)

- [x] **Task 4.4.1:** Xây dựng component `OrderFlowerPicker.tsx` hỗ trợ autocomplete chọn nhiều loại hoa từ danh mục, badge tag, thêm nhanh loại hoa mới.
- [x] **Task 4.4.2:** Tích hợp picker vào form tạo đơn [OrderFormDialog.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderFormDialog.tsx).
- [x] **Task 4.4.3:** Tích hợp picker vào form chi tiết/chỉnh sửa đơn [OrderForm.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderForm.tsx) và [OrderDetailPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderDetailPage.tsx).
- [x] **Task 4.4.4:** Hiển thị danh sách hoa trong bảng đơn hàng [columns.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/columns.tsx).

---

### 4.5 Thống Kê & Xem Danh Sách Hoa Cần Nhập theo Ngày Lọc

- [x] **Task 4.5.1:** Xây dựng utility tính toán ngày nhập trước: `ImportDate = DeliveryDate - LeadDays`. Thống kê theo loại hoa: số bó cần dùng, danh sách đơn hàng & ngày giao tương ứng.
- [x] **Task 4.5.2:** Xây dựng [FlowerImportDialog.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/FlowerImportDialog.tsx) hiển thị danh sách hoa cần nhập chi tiết, hỗ trợ Sao chép nhanh (Zalo/tin nhắn) và In danh sách.
- [x] **Task 4.5.3:** Tích hợp nút xem danh sách hoa cần nhập kèm Badge số lượng vào [OrderFilters.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderFilters.tsx) và [OrderListPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/OrderListPage.tsx).

---

### 4.6 Kiểm Thử & Tối Ưu

- [x] **Task 4.6.1:** Kiểm thử toàn diện các luồng nghiệp vụ (tạo/sửa đơn, cập nhật leadDays, lọc ngày và tính ngày nhập trước). Build kiểm tra TypeScript và Lint.

---

## 🟢 PHA 5: Theo dõi Tiến độ Chuẩn bị Đơn hàng cho Thợ Hoa (Florist Preparation Tracking & Filtering)

### 5.1 Database Migration & SQL Setup

- [x] **Task 5.1.1:** Tạo file Migration SQL `supabase/migrations/04_add_is_prepared_to_orders.sql`.
- [x] **Task 5.1.2:** Thực thi SQL an toàn trên Supabase (thêm cột `is_prepared BOOLEAN NOT NULL DEFAULT FALSE` vào bảng `orders`).

---

### 5.2 Service Layer & TypeScript Types

- [x] **Task 5.2.1:** Cập nhật TypeScript types trong [src/types/order.d.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/types/order.d.ts) (`isPrepared: boolean`).
- [x] **Task 5.2.2:** Cập nhật [src/services/orderService.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/services/orderService.ts) (map `is_prepared`, bổ sung `updatePreparationStatus`).
- [x] **Task 5.2.3:** Bổ sung React Query hook `useUpdateOrderPreparationStatus` trong [src/hooks/useOrders.ts](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/hooks/useOrders.ts).

---

### 5.3 Giao diện Quản lý Đơn hàng - Bảng dữ liệu (Table View) & Bộ lọc

- [x] **Task 5.3.1:** Cập nhật [src/pages/order/components/columns.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/columns.tsx) bổ sung cột "Chuẩn bị" kèm component chuyển đổi nhanh 1-click (toggle badge).
- [x] **Task 5.3.2:** Cập nhật [src/pages/order/components/OrderFilters.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderFilters.tsx) bổ sung bộ lọc "Chuẩn bị" (Tất cả / Chưa chuẩn bị / Đã chuẩn bị), đồng bộ URL search params.

---

### 5.4 Giao diện Tiến độ trong ngày (Florist Timeline View) & Lịch giao hoa (Calendar View)

- [x] **Task 5.4.1:** Cập nhật [src/pages/order/components/OrderFloristTimeline.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderFloristTimeline.tsx):
  - Bổ sung bộ lọc trạng thái chuẩn bị (giúp thợ hoa lọc xem riêng danh sách các đơn chưa chuẩn bị).
  - Thêm thẻ/nút bấm nhanh "Đã cắm xong" / "Chưa cắm" ngay trên Card đơn hoa.
  - Bổ sung thống kê nhanh số đơn "Chưa cắm" / "Đã cắm" ở thanh điều hướng ngày.
- [x] **Task 5.4.2:** Cập nhật [src/pages/order/components/OrderDeliveryCalendar.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderDeliveryCalendar.tsx) hiển thị trạng thái chuẩn bị hoa trong danh sách đơn của ngày được chọn.

---

### 5.5 Form Tạo & Chỉnh sửa Đơn hàng

- [x] **Task 5.5.1:** Cập nhật [src/pages/order/components/OrderForm.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderForm.tsx) và [src/pages/order/components/OrderFormDialog.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/components/OrderFormDialog.tsx) bổ sung trường trạng thái chuẩn bị hoa.

---

### 5.6 Kiểm thử & Hoàn thiện

- [x] **Task 5.6.1:** Kiểm tra TypeScript compile, build sản phẩm và kiểm thử toàn bộ luồng đổi trạng thái, lọc đơn.

---

## 🟢 PHA 6: Ghi nhớ Hiển thị Cột Bảng Dữ liệu (DataTable Column Visibility Persistence)

### 6.1 Cấu hình Persistence trong DataTable Component

- [x] **Task 6.1.1:** Nâng cấp [src/components/ui/DataTable.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/components/ui/DataTable.tsx) hỗ trợ `storageKey` và tự động lưu/khôi phục `columnVisibility` qua `localStorage`.
- [x] **Task 6.1.2:** Nâng cấp [src/components/ui/DataTableToolbar.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/components/ui/DataTableToolbar.tsx) bổ sung nút "Hiện tất cả" và "Mặc định", giữ menu mở khi toggle checkbox.

---

### 6.2 Đồng bộ các Bảng Dữ liệu trong hệ thống

- [x] **Task 6.2.1:** Cập nhật `storageKey` cho bảng Đơn hàng trong [src/pages/order/OrderListPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/order/OrderListPage.tsx).
- [x] **Task 6.2.2:** Cập nhật `storageKey` cho bảng Sản phẩm trong [src/pages/product/ProductListPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/product/ProductListPage.tsx) và khóa ẩn cột actions.
- [x] **Task 6.2.3:** Cập nhật `storageKey` cho bảng Người dùng trong [src/pages/user/UserListPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/user/UserListPage.tsx).
- [x] **Task 6.2.4:** Cập nhật `storageKey` cho bảng Thu chi trong [src/pages/finance-transaction/FinanceTransactionPage.tsx](file:///Users/thanhdo/Documents/Project/sulleybanhoa/src/pages/finance-transaction/FinanceTransactionPage.tsx).

---

### 6.3 Kiểm thử & Hoàn thiện

- [x] **Task 6.3.1:** Kiểm thử reload trang, chuyển view và kiểm tra lưu trữ `localStorage`. Build kiểm tra TypeScript và Lint.

---

## 🟡 PHA 7: Nâng cấp Hoá đơn Bán hàng, VietQR Động, Xuất Ảnh & Tự động Đối soát Chuyển khoản (Chuẩn SePay)

> **Mục tiêu:** Thiết kế lại hoá đơn bán hàng theo mẫu tối giản mới (bỏ mã vạch, bổ sung dòng tiền cọc, khối VietQR động cho tài khoản **MBBank hộ kinh doanh cá nhân** với mã thanh toán `ORD000001`), hỗ trợ Admin preview/copy/tải ảnh hoá đơn gửi khách, cấu hình thông tin tiệm & ngân hàng động, và tự động ghi nhận giao dịch chuyển khoản theo đúng chuẩn kỹ thuật SePay (**EMVCo VietQR + `qrcode.react` + `html-to-image` + SePay Webhooks HMAC-SHA256 + SePay API v2 Reconciliation + Supabase Edge Functions + Supabase Realtime**).
>
> **Lưu ý an toàn Database (`AGENTS.md`):** Các bước chạy Migration SQL, deploy Edge Function và cập nhật Supabase Secrets đều tác động trực tiếp lên môi trường production và cần xác nhận của người dùng trước khi thực thi. Mọi tích hợp SePay phải test qua **Test mode (Sandbox)** trước khi chuyển sang Live.

### 7.1 Cài đặt Thư viện Open-source & Thiết lập Hạ tầng Dữ liệu

- [x] **Task 7.1.1:** Cài đặt các thư viện open-source miễn phí:
  - `qrcode.react` (`^4.2.0`, ISC) để render mã VietQR dạng SVG sắc nét nội bộ (không phụ thuộc API ảnh bên ngoài, tránh lỗi CORS khi xuất ảnh).
  - `html-to-image` (`^1.11.13`, MIT) để convert DOM hoá đơn sang PNG Blob/DataURL phục vụ Preview, Copy Clipboard và Tải ảnh.
- [x] **Task 7.1.2:** Tạo bộ hằng số danh sách ngân hàng Việt Nam chuẩn NAPAS BIN trong [src/lib/constants/vietnam-banks.constant.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/constants/vietnam-banks.constant.ts) (đối chiếu chuẩn `vietqr.app/banks.json`: MBBank `970422` / `MB`, ACB `970416`, VCB `970436`, TCB `970407`, BIDV `970418`, CTG `970415`, VPB `970432`, TPB `970423`, VIB `970441`, MSB `970426`, OCB `970448`, Sacombank `970403`...).
- [x] **Task 7.1.3:** Xây dựng tiện ích sinh chuỗi **EMVCo VietQR (NAPAS 247 Dynamic QR, Tag `01 = 12`)** chuẩn open-source trong [src/lib/utils/vietqr.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/utils/vietqr.ts):
  - Tuân thủ cấu trúc TLV (Tag-Length-Value) + checksum `CRC16-CCITT (0xFFFF)`.
  - Thiết lập `Tag 01 = 12` (Dynamic QR), số tiền nguyên VND (`Tag 54`) và nội dung thanh toán không dấu đặt ở đầu `Tag 62.08` (mặc định **`ORD000001`** — không dấu `-`, không chứa ký tự đặc biệt để tương thích tuyệt đối với **Cấu trúc mã thanh toán SePay** và không bị ngân hàng cắt đuôi memo).
  - Hỗ trợ rule đặc thù theo ngân hàng SePay (`vietqr.md`): tự thêm `SEVQR ` ở đầu nếu admin đổi sang VietinBank cá nhân/HKD, hoặc hỗ trợ số VA nếu dùng ngân hàng yêu cầu VA.
  - Chuẩn hóa hàm helper `formatOrderPaymentCode(orderNumber)` chuyển `ORD-000001` → `ORD000001` để đồng bộ cả đơn cũ lẫn đơn mới.
- [x] **Task 7.1.4:** Tạo file Migration SQL [supabase/migrations/05_bank_webhook_and_invoice_settings.sql](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/migrations/05_bank_webhook_and_invoice_settings.sql) _(đã tạo file — chờ xác nhận của người dùng trước khi thực thi lên Supabase production)_:
  - Cập nhật hàm `public.generate_order_number()` cho đơn hàng mới sinh định dạng liền **`ORD000001`** (thay vì `ORD-000001`), đồng thời bổ sung cột `payment_code TEXT GENERATED ALWAYS AS (UPPER(REPLACE(order_number, '-', ''))) STORED` kèm `UNIQUE INDEX` trên `public.orders` để đơn cũ và đơn mới đều khớp `ORD000001` mà không sửa dữ liệu lịch sử.
  - Tạo bảng `public.bank_webhook_logs` lưu log biến động số dư chuẩn SePay:
    - `external_tx_id TEXT UNIQUE` (lưu `payload.id` từ webhook để `INSERT ... ON CONFLICT DO NOTHING` atomic), `sepay_api_id TEXT UNIQUE` (lưu UUID từ SePay API v2 khi đối soát bổ sung).
    - `provider`, `gateway`, `account_number`, `sub_account`, `transfer_type`, `amount BIGINT` (số nguyên VND), `payment_code` (`payload.code`), `content`, `reference_code`, `transaction_date TIMESTAMPTZ`.
    - `matched_order_id`, `order_transaction_id`, `match_status` (`MATCHED | PARTIAL | OVERPAID | UNMATCHED | IGNORED | ERROR`), `webhook_success BOOLEAN` (lưu lại verdict của lần xử lý đầu tiên để retry/replay trả đúng verdict cũ), `source` (`WEBHOOK | RECONCILE_API | MANUAL_ASSIGN`), `note`, `raw_payload JSONB`, `created_at`.
  - Tạo Postgres RPC atomic `public.process_sepay_payment(...)` (dùng transaction + row lock `FOR UPDATE` trên `orders` để tránh race condition khi nhiều request/reconcile chạy song song): kiểm tra điều kiện đơn (`status != 'CANCELLED'`, chưa trả đủ `is_paid = false`), insert `order_transactions` (`type = 'BANK'`), để trigger `recalculate_order_financials` tự trừ `due_amount` & cập nhật `is_paid` (giữ nguyên `orders.status`, không ghi trùng `finance_transactions`).
  - Thiết lập RLS chặt chẽ cho `bank_webhook_logs` (Staff/Admin `SELECT`, Admin `UPDATE` để đối soát/gắn tay đơn hàng; `INSERT` chỉ qua `service_role`) và bật `supabase_realtime` publication cho `orders`, `order_transactions`, `bank_webhook_logs`.

---

### 7.2 Cấu hình Động Thông tin Tiệm & Ngân hàng trên Hoá đơn (`/admin/store-config`)

- [x] **Task 7.2.1:** Bổ sung interface `StoreInvoiceBankConfig` trong [src/types/store-setting.d.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/types/store-setting.d.ts) cho key `store_invoice_bank` (`storeName`, `storePhone`, `bankBin`, `bankShortName`, `bankAccountNumber`, `bankAccountName`, `bankAccountType`, `vaNumber`, `transferPrefix`, `footerText`).
- [x] **Task 7.2.2:** Cập nhật [src/services/storeSettingService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/storeSettingService.ts) bổ sung `DEFAULT_STORE_INVOICE_BANK` mặc định chọn **MBBank (`bin: '970422'`, `bankShortName: 'MBBank'`, `bankAccountType: 'BUSINESS_HOUSEHOLD'`, `transferPrefix: ''`)**.
- [x] **Task 7.2.3:** Nâng cấp [src/pages/setting/components/StoreConfigPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/setting/components/StoreConfigPage.tsx) thêm tab **"Hoá đơn & Ngân hàng"** (tách component [InvoiceBankConfigTab.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/setting/components/InvoiceBankConfigTab.tsx)):
  - Form nhập Tên tiệm trên bill, SĐT tiệm, chọn Ngân hàng từ danh sách NAPAS BIN (hiển thị lưu ý SePay tương ứng theo ngân hàng — với **MBBank hộ kinh doanh cá nhân** nhận tiền trực tiếp ở STK chính, không bắt buộc VA), Số tài khoản, Tên chủ tài khoản, Tiền tố nội dung (mặc định rỗng để nội dung là `ORD000001`), Lời cảm ơn cuối bill.
  - Khung **Live Preview** mẫu hoá đơn & mã QR thử nghiệm ngay cạnh form để admin kiểm tra trực quan trước khi lưu.

---

### 7.3 Thiết kế lại Hoá đơn Bán hàng & Hỗ trợ Preview / Copy / Tải Ảnh

- [x] **Task 7.3.1:** Thiết kế lại [src/pages/order/components/OrderReceipt.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/order/components/OrderReceipt.tsx) theo bố cục ảnh mẫu mới (dùng màu hex/rgb chuẩn trên nền trắng tinh khiết để tránh sai màu khi Dark Mode hoặc lỗi CSS khi xuất PNG):
  - **Header:** Tên tiệm (`store_invoice_bank.storeName`) + SĐT (`store_invoice_bank.storePhone`), gạch ngang mảnh.
  - **Tiêu đề & Meta:** `HÓA ĐƠN BÁN HÀNG` + `{paymentCode} - {DD/MM/YY HH:mm}` với `{paymentCode}` hiển thị dạng **`ORD000001`** (**bỏ mã vạch**).
  - **Khách hàng:** Layout tối giản `Khách: {client.name || 'Khách lẻ'}` (ẩn địa chỉ, SĐT khách, ngày/giờ giao, ghi chú nội bộ).
  - **Bảng sản phẩm (`Đơn giá` | `SL` | `T.tiền`):** Hiển thị 1 dòng từ đơn hàng hiện có (`1. {order.type}{order.tone ? ' - ' + order.tone : ''}`, dòng dưới canh 3 cột `{price}` | `x1` | `{price}`).
  - **Tổng kết tài chính:**
    - `Tạm tính`: `{price} đ`
    - `Vận chuyển`: `{ship} đ` (hiển thị khi `ship > 0`)
    - `Tổng cộng 1SP`: `{price + ship} đ` (in đậm, giá trị nổi bật màu vàng cam `#d99b26`)
    - `Tiền cọc`: `{deposit} đ` (bổ sung dòng tiền cọc theo yêu cầu)
    - `Đã thanh toán`: `{paidTransactions} đ` (hiển thị khi đã có giao dịch thanh toán thêm trước đó)
    - `Nợ cho đơn hàng này`: `{dueAmount} đ`
  - **Khối chuyển khoản VietQR (hiển thị khi `dueAmount > 0` và đã cấu hình ngân hàng):**
    - Bên trái: Nhãn vector `VIETQR` + `<QRCodeSVG>` từ `generateVietQRPayload(...)` theo số tiền nguyên `dueAmount` và nội dung **`ORD000001`**.
    - Bên phải (canh lề phải): `{bankShortName}` (`MBBank`) / `{bankAccountName}` / `{bankAccountNumber}`.
    - Dòng dưới: `Nội dung` (trái) | **`ORD000001`** (phải).
    - Nếu `dueAmount <= 0`: ẩn khối QR và hiển thị badge **"ĐÃ THANH TOÁN ĐỦ"**.
  - **Footer:** `{footerText}` (mặc định `Cảm ơn quý khách và hẹn gặp lại`).
- [x] **Task 7.3.2:** Nâng cấp [src/pages/order/components/OrderReceiptDialog.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/order/components/OrderReceiptDialog.tsx):
  - Đọc `store_invoice_bank` qua `useStoreSettingsQuery()` và đồng bộ dữ liệu đơn hàng mới nhất (tự cập nhật ngay khi đơn hàng vừa nhận tiền qua Realtime).
  - Gắn `ref` vào container hoá đơn (`#receipt-capture`) và bổ sung tiện ích xuất ảnh (`html-to-image` với `pixelRatio: 3`, `backgroundColor: '#ffffff'`):
    - Nút **Copy ảnh**: Tạo PNG Blob và ghi vào Clipboard (`navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])`), kèm toast thông báo hoặc fallback gợi ý tải ảnh nếu trình duyệt chặn quyền Clipboard.
    - Nút **Tải ảnh**: Tạo PNG DataURL và tải xuống file `hoa-don-{paymentCode}.png`.
    - Nút **In hoá đơn**: Giữ nguyên cơ chế `window.print()` portaled 75mm cho máy in nhiệt.

---

### 7.4 Tự động Detect & Đối soát Giao dịch Chuẩn SePay (Edge Functions)

- [x] **Task 7.4.1:** Xây dựng **Supabase Edge Function** [supabase/functions/sepay-webhook/index.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/functions/sepay-webhook/index.ts) (kèm helper [supabase/functions/\_shared/sepay.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/functions/_shared/sepay.ts)) tuân thủ nghiêm ngặt đặc tả SePay:
  - **Fail-closed Authentication:** Đọc raw body bằng `await req.text()`. Mặc định xác thực **HMAC-SHA256** (`X-SePay-Signature: sha256=<hex>` + `X-SePay-Timestamp` ký chuỗi `{timestamp}.{raw_body}`, kiểm tra lệch tối đa 300s, so sánh constant-time); hỗ trợ fallback mode `API Key` (`Authorization: Apikey <key>` constant-time) theo cấu hình env. Từ chối `401` nếu secret env rỗng hoặc chữ ký sai.
  - **Parse & Validate dữ liệu:** Chỉ nhận `transferType === 'in'` và số tiền nguyên dương `transferAmount > 0`. Parse `transactionDate` (`YYYY-MM-DD HH:mm:ss`) theo múi giờ `+07:00` (`Asia/Ho_Chi_Minh`). Kiểm tra `accountNumber`/`subAccount` khớp với cấu hình `store_invoice_bank` (nếu đã cấu hình).
  - **Idempotency Atomic:** Ghi event vào `bank_webhook_logs` bằng `INSERT ... ON CONFLICT (external_tx_id) DO NOTHING`. Nếu giao dịch đã tồn tại (retry / manual replay): trả về `200` với đúng `{"success": existing.webhook_success}` đã lưu lần đầu để không làm sai lệch trạng thái _Thành công/Thất bại_ trên `my.sepay.vn` và không cộng tiền 2 lần. Nếu lỗi DB không lưu được event: trả `500` để SePay tự retry.
  - **Matching chuẩn SePay:** Chỉ đối chiếu qua `payload.code` (trường SePay bóc tách từ cấu trúc mã thanh toán tiền tố `ORD` + 6 chữ số nguyên, VD `ORD000001`), **không tự regex trên `content`**. Gọi RPC atomic `process_sepay_payment(...)`:
    - Khớp đơn hợp lệ (`PENDING`/`DELIVERED`, chưa `is_paid`): insert `order_transactions` (`BANK`), cập nhật `match_status` (`MATCHED` / `PARTIAL` / `OVERPAID`) và `webhook_success = true` → trả `200 {"success": true}`.
    - Không có `code` / không thấy đơn / đơn `CANCELLED` / đơn đã `is_paid = true` / sai STK / `transferType = 'out'`: lưu log (`UNMATCHED` / `IGNORED`) với `webhook_success = false` → trả `200 {"success": false}` (nhãn _Thất bại_ trên `my.sepay.vn`, không retry).
  - **Bảo mật log (`Decree 13/2023/NĐ-CP`):** Tuyệt đối không `console.log` raw payload, `content`, `description`, tên chủ tài khoản hay headers bí mật; chỉ log `eventId`, `code`, `amount`, `matchStatus`, 4 số cuối STK.
- [x] **Task 7.4.2:** Xây dựng **Supabase Edge Function** đối soát dự phòng [supabase/functions/sepay-reconcile/index.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/functions/sepay-reconcile/index.ts) (yêu cầu JWT Admin):
  - Gọi SePay API v2 `GET https://userapi.sepay.vn/v2/transactions?since_id=...` (kèm `transaction_date_sort=asc`, `timestamp_format=iso8601`) sử dụng `SEPAY_API_TOKEN` lưu trong Supabase Secrets.
  - Dedupe theo `sepay_api_id` (UUID của API v2, tách biệt hoàn toàn với `external_tx_id` integer của webhook) và chạy cùng RPC `process_sepay_payment(...)` để bổ sung giao dịch nếu webhook bị miss sau khi hết lịch retry 33 phút.
- [x] **Task 7.4.3:** Tạo [.env.example](file:///Users/tanthanh/Documents/Project/sulleybanhoa/.env.example) (chỉ khai báo tên biến, không chứa giá trị bí mật) và tài liệu [supabase/functions/sepay-webhook/README.md](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/functions/sepay-webhook/README.md) hướng dẫn đầy đủ:
  - Bước 1: Test trong **SePay Test mode** (**Mô phỏng giao dịch** trên `my.sepay.vn` hoặc `sepay` CLI `sepay webhook listen` / `sepay sandbox simulate`).
  - Bước 2: Cấu hình **Cấu trúc mã thanh toán** trên `my.sepay.vn` (Tiền tố `ORD`, hậu tố 6-8 ký tự, loại **Số nguyên**).
  - Bước 3: Tạo Webhook (chọn tài khoản **MBBank hộ kinh doanh cá nhân**, bật **Tiền vào** và **Dùng để xác thực thanh toán**, **TẮT** _Chỉ gửi khi có mã thanh toán_ và _Lọc theo mã thanh toán_ để giao dịch sai nội dung vẫn về bảng đối soát, xác thực **HMAC-SHA256**).
  - Bước 4: Go-live checklist (bật _Tự động gửi lại khi server trả lỗi_ & _Cảnh báo lỗi liên tiếp_, thử 1 giao dịch thật giá trị nhỏ).

---

### 7.5 Realtime UI & Giao diện Đối soát Giao dịch Ngân hàng (`/admin/orders`)

- [x] **Task 7.5.1:** Tạo types [src/types/bank-webhook.d.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/types/bank-webhook.d.ts) và service [src/services/bankWebhookService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/bankWebhookService.ts) (tuân thủ pattern Service Layer của `AGENTS.md`):
  - `getLogs()`: lấy danh sách `bank_webhook_logs` kèm thông tin đơn hàng liên kết.
  - `assignLogToOrder(logId, orderId)`: gọi RPC hoặc tạo `order_transactions` (`type = 'BANK'`) cho đơn được chọn và cập nhật `bank_webhook_logs` (`matched_order_id`, `order_transaction_id`, `match_status = 'MATCHED'`, `source = 'MANUAL_ASSIGN'`).
  - `ignoreLog(logId)`: đánh dấu giao dịch không liên quan (`IGNORED`).
  - `triggerReconcile()`: gọi Edge Function `sepay-reconcile` kéo giao dịch thiếu từ SePay API v2.
- [x] **Task 7.5.2:** Tạo hook [src/hooks/useBankWebhookLogs.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/hooks/useBankWebhookLogs.ts):
  - React Query hooks: `useBankWebhookLogsQuery`, `useAssignWebhookLogMutation`, `useIgnoreWebhookLogMutation`, `useTriggerReconcileMutation`.
  - Hook `useOrderPaymentRealtime()`: subscribe kênh `supabase.channel('order-payments-realtime')` lắng nghe `INSERT`/`UPDATE` trên `order_transactions` và `bank_webhook_logs` để tự động invalidate `['orders']`, `['order_detail']`, `['bank_webhook_logs']`, `['dashboard-summary']` và hiển thị toast thông báo ngay khi tiền về.
- [x] **Task 7.5.3:** Xây dựng modal [src/pages/order/components/BankReconciliationDialog.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/order/components/BankReconciliationDialog.tsx):
  - Hiển thị lịch sử giao dịch chuyển khoản từ webhook/API, bộ lọc theo trạng thái (`Tất cả`, `Chưa khớp`, `Chuyển thiếu`, `Đã khớp`, `Bỏ qua`).
  - Escape an toàn nội dung `content`/`description` khi hiển thị (chống XSS).
  - Nút **"Đồng bộ từ SePay"** (`triggerReconcile`), nút **Gắn vào đơn hàng** 1-click cho giao dịch sai nội dung, và nút **Bỏ qua**.
- [x] **Task 7.5.4:** Tích hợp nút **"Đối soát chuyển khoản"** (kèm badge đếm giao dịch `UNMATCHED` / `PARTIAL`) và kích hoạt `useOrderPaymentRealtime()` trong [src/pages/order/OrderListPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/order/OrderListPage.tsx) và [src/pages/order/components/OrderDetailPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/order/components/OrderDetailPage.tsx).

---

### 7.6 Kiểm thử & Hoàn thiện

- [ ] **Task 7.6.1:** Kiểm thử sinh mã VietQR (`generateVietQRPayload`) cho MBBank (`970422`) bằng app ngân hàng thực tế: xác minh tự điền đúng STK, số tiền `dueAmount` và nội dung `ORD000001`.
- [ ] **Task 7.6.2:** Kiểm thử xuất ảnh PNG từ `OrderReceiptDialog`: kiểm tra **Copy ảnh** (dán thử vào chat/Zalo), **Tải ảnh**, và **In nhiệt 75mm** trên cả Light/Dark theme Admin.
- [ ] **Task 7.6.3:** Viết automated tests cho webhook logic (`sepay-webhook`) theo checklist SePay: từ chối chữ ký sai (`401`), từ chối khi secret rỗng (`401`), trùng `id` trả nguyên verdict cũ không cộng 2 lần, race condition 2 request đồng thời, `UNMATCHED` / đơn huỷ / đã trả đủ trả `200 {"success": false}`.
- [ ] **Task 7.6.4:** Chạy thử trên **SePay Test mode (`Mô phỏng giao dịch`)** hoặc `sepay` CLI, kiểm thử `BankReconciliationDialog` + `sepay-reconcile` + Realtime UI, sau đó chạy `pnpm build` và `pnpm lint` kiểm tra TypeScript, ESLint và cập nhật trạng thái hoàn thành trong `PLAN.md`.

---

## 🟡 PHA 8: Chuyển đổi Hệ thống Thanh toán Tự động từ SePay sang ApiPay

> **Mục tiêu:** Thay thế hoàn toàn nhà cung cấp SePay bằng **ApiPay** (`apipay.vn`) để tối ưu chi phí giao dịch phát sinh, đồng thời giữ nguyên toàn bộ luồng nghiệp vụ hiện tại (tạo VietQR nội bộ trên hoá đơn, tự động xác nhận thanh toán qua Webhook, đối soát API bổ sung, gắn tay giao dịch sai nội dung và đồng bộ Supabase Realtime).

### 8.1 Database Migration Non-destructive

- [x] **Task 8.1.1:** Tạo file Migration SQL [supabase/migrations/06_switch_to_apipay.sql](file:///Users/thanhdo/sulleybanhoa/supabase/migrations/06_switch_to_apipay.sql) _(chờ xác nhận người dùng trước khi chạy lên Supabase production)_:
  - Cập nhật default `provider = 'APIPAY'` và bổ sung cột `is_sandbox BOOLEAN NOT NULL DEFAULT FALSE` cho bảng `public.bank_webhook_logs` (giữ nguyên toàn bộ dữ liệu lịch sử).
  - Tạo RPC atomic `public.process_bank_payment(...)` dedupe theo `external_tx_id` (`transactionId` dùng chung cho cả Webhook và Metrics API của ApiPay), khóa dòng `FOR UPDATE` trên `orders` và tự động ghi `order_transactions` (`type = 'BANK'`).

### 8.2 Supabase Edge Functions (ApiPay) & Dọn dẹp SePay

- [x] **Task 8.2.1:** Xây dựng helper [supabase/functions/\_shared/apipay.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/_shared/apipay.ts) xác thực `ApiPay-Signature` (HMAC-SHA256 trên raw body, constant-time, fail-closed), tạo header `Authorization: Bearer base64(accessKey:secretKey)` và trích xuất mã đơn `ORD000001` từ `data.content`.
- [x] **Task 8.2.2:** Xây dựng Edge Function [supabase/functions/apipay-webhook/index.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/apipay-webhook/index.ts):
  - Đọc `await req.text()`, verify `ApiPay-Signature` trước khi parse JSON (`401` nếu sai/thiếu secret).
  - Bỏ qua mặc định sự kiện `sandbox: true` / `test_txn_*` trên production (chỉ cho phép khi `APIPAY_ALLOW_SANDBOX=true`).
  - Xử lý `event === 'transaction.in'`, gọi RPC `process_bank_payment(...)`, trả `200` sau khi lưu DB thành công (kể cả `UNMATCHED`) để tránh retry thừa; trả `500` nếu lỗi DB.
- [x] **Task 8.2.3:** Xây dựng Edge Function đối soát dự phòng [supabase/functions/apipay-reconcile/index.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/apipay-reconcile/index.ts) (JWT role `administrator`) gọi `GET https://app.apipay.vn/v1/client/metrics/transactions`.
- [x] **Task 8.2.4:** Gỡ bỏ các file SePay cũ (`supabase/functions/sepay-webhook/`, `supabase/functions/sepay-reconcile/`, `supabase/functions/_shared/sepay.ts`, `sepay-doc.md`) và viết hướng dẫn cấu hình tại [supabase/functions/apipay-webhook/README.md](file:///Users/thanhdo/sulleybanhoa/supabase/functions/apipay-webhook/README.md).

### 8.3 Cập nhật Frontend & Cấu hình

- [x] **Task 8.3.1:** Cập nhật [src/types/bank-webhook.d.ts](file:///Users/thanhdo/sulleybanhoa/src/types/bank-webhook.d.ts) và [src/services/bankWebhookService.ts](file:///Users/thanhdo/sulleybanhoa/src/services/bankWebhookService.ts) (gọi `apipay-reconcile`, đọc `is_sandbox`).
- [x] **Task 8.3.2:** Cập nhật danh sách ngân hàng [src/lib/constants/vietnam-banks.constant.ts](file:///Users/thanhdo/sulleybanhoa/src/lib/constants/vietnam-banks.constant.ts), [src/lib/utils/vietqr.ts](file:///Users/thanhdo/sulleybanhoa/src/lib/utils/vietqr.ts) (bỏ prefix `SEVQR` đặc thù SePay), [BankReconciliationDialog.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/components/BankReconciliationDialog.tsx), [OrderListPage.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/OrderListPage.tsx), [InvoiceBankConfigTab.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/setting/components/InvoiceBankConfigTab.tsx) và [.env.example](file:///Users/thanhdo/sulleybanhoa/.env.example).

### 8.4 Kiểm thử & Triển khai Production

- [x] **Task 8.4.1:** Viết và chạy unit test [supabase/functions/\_shared/apipay.test.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/_shared/apipay.test.ts) + chạy `pnpm build` & `pnpm lint`.
- [x] **Task 8.4.2:** Chạy migration `06_switch_to_apipay.sql` lên Supabase (`ufdkwcwegrakqlxbicdm`) và deploy `apipay-webhook` (`verify_jwt: false`) & `apipay-reconcile` (`verify_jwt: true`) thành công.
- [ ] **Task 8.4.3:** Cấu hình Secrets (`APIPAY_WEBHOOK_SECRET`, `APIPAY_ACCESS_KEY`, `APIPAY_SECRET_KEY`, `APIPAY_ALLOW_SANDBOX`), gỡ `sepay-webhook` / `sepay-reconcile` trên Supabase Dashboard, và kiểm thử **ApiPay Sandbox (`ak_test_`)** → **Live Test** → **Live Key** (`APIPAY_ALLOW_SANDBOX=false`) với 1 giao dịch thật giá trị nhỏ.

---

## 🟢 PHA 9: Hoá đơn Đặt cọc (Mặc định 200k) & Tự động Cập nhật Tiền cọc qua ApiPay

> **Mục tiêu:** Cho phép tạo/xem trước/copy ảnh/in **Hoá đơn đặt cọc** (mặc định 200.000 đ, có thể cấu hình tại Store Config và chỉnh nhanh trên popup), sinh mã VietQR với nội dung `COC ORD...`, đồng thời tự động cập nhật `orders.deposit` khi nhận tiền cọc qua ApiPay mà không trừ nợ 2 lần.

- [x] **Task 9.1.1:** Thêm `defaultDepositAmount` (mặc định `200000`) vào [src/types/store-setting.d.ts](file:///Users/thanhdo/sulleybanhoa/src/types/store-setting.d.ts), [src/services/storeSettingService.ts](file:///Users/thanhdo/sulleybanhoa/src/services/storeSettingService.ts) và tab cấu hình [src/pages/setting/components/InvoiceBankConfigTab.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/setting/components/InvoiceBankConfigTab.tsx) (kèm preview chuyển đổi Bán hàng / Đặt cọc).
- [x] **Task 9.1.2:** Nâng cấp [src/lib/utils/vietqr.ts](file:///Users/thanhdo/sulleybanhoa/src/lib/utils/vietqr.ts) (`isDeposit` gắn tiền tố `COC`), [src/pages/order/components/OrderReceipt.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/components/OrderReceipt.tsx) (mẫu `HÓA ĐƠN ĐẶT CỌC`, `Cần đặt cọc`, `Còn lại sau cọc`, badge `ĐÃ NHẬN ĐẶT CỌC`), [src/pages/order/components/OrderReceiptDialog.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/components/OrderReceiptDialog.tsx) (tab chuyển chế độ + chỉnh nhanh tiền cọc), và [src/pages/order/components/OrderActionsCell.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/components/OrderActionsCell.tsx) (mục `In bill đặt cọc`).
- [x] **Task 9.1.3:** Tạo migration [supabase/migrations/07_deposit_invoice_and_webhook.sql](file:///Users/thanhdo/sulleybanhoa/supabase/migrations/07_deposit_invoice_and_webhook.sql), cập nhật [supabase/functions/\_shared/apipay.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/_shared/apipay.ts) & [apipay.test.ts](file:///Users/thanhdo/sulleybanhoa/supabase/functions/_shared/apipay.test.ts) để tự động nhận diện giao dịch cọc và cộng trực tiếp vào `orders.deposit` (tránh double-counting với `order_transactions`), kèm RPC `reconcile_bank_log_to_order`.
- [x] **Task 9.1.4:** Nâng cấp đối soát thủ công tại [src/services/bankWebhookService.ts](file:///Users/thanhdo/sulleybanhoa/src/services/bankWebhookService.ts), [src/hooks/useBankWebhookLogs.ts](file:///Users/thanhdo/sulleybanhoa/src/hooks/useBankWebhookLogs.ts), [src/pages/order/OrderListPage.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/OrderListPage.tsx) và [src/pages/order/components/BankReconciliationDialog.tsx](file:///Users/thanhdo/sulleybanhoa/src/pages/order/components/BankReconciliationDialog.tsx) (gợi ý & cho chọn `Gắn Tiền cọc` / `Gắn Thanh toán`).
- [x] **Task 9.1.5:** Chạy migration `07_deposit_invoice_and_webhook.sql`, deploy lại `apipay-webhook` & `apipay-reconcile`, và kiểm thử `node --test`, `pnpm build`, `pnpm lint`.

## 🟢 HOTFIX: Khắc phục Upload Ảnh Sản Phẩm lên Supabase Storage (`product-images`)

- [x] **Task H.1:** Tạo và chạy migration [supabase/migrations/07_product_images_storage_policies.sql](file:///Users/tanthanh/Documents/Project/sulleybanhoa/supabase/migrations/07_product_images_storage_policies.sql) lên Supabase (`ufdkwcwegrakqlxbicdm`) thiết lập RLS policies (`SELECT`, `INSERT`, `UPDATE`, `DELETE`) trên `storage.objects` cho bucket `product-images` (role `administrator` / `sales`).
- [x] **Task H.2:** Gỡ bỏ fallback Base64 Data URL trong [src/services/productService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/productService.ts) (`uploadProductImage`), throw lỗi rõ ràng khi upload Storage thất bại.
- [x] **Task H.3:** Bổ sung công cụ 1-click migrate ảnh Base64 hiện có lên Supabase Storage trên `/admin/products` ([productService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/productService.ts), [useProducts.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/hooks/useProducts.ts), [ProductListPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/product/ProductListPage.tsx)) — sẽ gỡ bỏ sau khi admin chạy xong.

---

## 🟢 PHA 10: Cấu hình Hình ảnh Động cho Các Trang Website (`/admin/store-config`)

> **Mục tiêu:** Cho phép Admin tải lên (Supabase Storage bucket `product-images/store-config/...`) hoặc dán URL hình ảnh cho các vị trí hiển thị trên 4 trang công khai (Trang chủ, Cửa hàng, Giới thiệu, Liên hệ) ngay tại `/admin/store-config`, kèm xem trước đúng tỉ lệ và khôi phục ảnh mặc định.

- [x] **Task 10.1.1:** Bổ sung các trường URL ảnh vào [src/types/store-setting.d.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/types/store-setting.d.ts) (`heroImageUrl`, `mainImageUrl`, `secondaryImageUrl`, `bannerImageUrl`, `storyImageUrl`, `teamImageUrl`), hàm `uploadStoreImage` trong [src/services/storeSettingService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/storeSettingService.ts) và hook `useUploadStoreImageMutation` trong [src/hooks/useStoreSettings.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/hooks/useStoreSettings.ts).
- [x] **Task 10.1.2:** Tạo component dùng chung [src/pages/setting/components/StoreImageField.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/setting/components/StoreImageField.tsx) hỗ trợ kéo-thả/chọn ảnh upload Supabase Storage, nhập URL trực tiếp, xem trước theo tỉ lệ khung hình và khôi phục mặc định.
- [x] **Task 10.1.3:** Tích hợp cấu hình hình ảnh vào toàn bộ 4 tab trang trong [src/pages/setting/components/StoreConfigPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/setting/components/StoreConfigPage.tsx).
- [x] **Task 10.1.4:** Kết nối hiển thị ảnh động và OG Image SEO trên [LandingPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/landing/LandingPage.tsx), [AboutPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/about/AboutPage.tsx), [ShopPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ShopPage.tsx) và [ContactPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/contact/ContactPage.tsx).
- [x] **Task 10.1.5:** Kiểm thử `pnpm build` và `pnpm lint`.

---

## 🟢 PHA 11: Tối ưu Nền tảng Kỹ thuật SEO, Core Web Vitals & Bot Indexing (Technical SEO Foundation)

> **Mục tiêu:** Giải quyết triệt để các điểm nghẽn kỹ thuật đang cản trở Google thu thập dữ liệu và xếp hạng trên kiến trúc React SPA hiện tại: giảm mạnh dung lượng JS tải lần đầu cho khách xem hoa, chuẩn hóa HTML/Metadata/Canonical, tích hợp dữ liệu có cấu trúc Schema.org (Rich Snippets giá tiền VND & địa điểm tiệm hoa), tạo `robots.txt` + `sitemap.xml` động và xử lý hiển thị Meta/Pre-render cho Googlebot, Zalo, Facebook.
>
> **Tuân thủ `AGENTS.md`:** Không tự ý cài thêm thư viện ngoài danh sách cho phép khi chưa có xác nhận của người dùng; toàn bộ thay đổi ở pha này chỉ tác động tầng Frontend & Vercel Serverless/Config, **không can thiệp schema hay dữ liệu Supabase production**.

### 11.1 Tối ưu Bundle JS & Chỉ số Core Web Vitals (LCP, CLS, INP)

- [x] **Task 11.1.1:** Chuyển toàn bộ các trang quản trị và xác thực đang import trực tiếp trong [src/app/router/routes.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/app/router/routes.tsx) (`DashboardPage`, `OrderListPage`, `OrderDetailPage`, `UserListPage`, `FinanceTransactionListPage`, `LoginPage`, `NotFoundPage`) sang cơ chế `React.lazy()` bọc `Suspense` để tách hoàn toàn code Admin khỏi bundle Storefront công khai (giảm bundle đầu vào từ `~1.8 MB` xuống `~250–350 KB`).
- [x] **Task 11.1.2:** Cấu hình `build.rollupOptions.output.manualChunks` trong [vite.config.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/vite.config.ts) để tách riêng các thư viện nặng chỉ phục vụ Admin (`recharts`, `@tanstack/react-table`, `@dnd-kit`, `html-to-image`, `qrcode.react`) giúp trình duyệt cache hiệu quả và tăng tốc độ phản hồi (INP) trên thiết bị di động.
- [x] **Task 11.1.3:** Tối ưu tải hình ảnh trên Storefront công khai:
  - Chuyển đổi và nén các ảnh tĩnh dung lượng lớn (`460 KB – 730 KB`) trong `public/images/` và `src/assets/` sang định dạng `.webp` nhẹ sắc nét.
  - Bổ sung `fetchPriority="high"`, `decoding="sync"` và kích thước khung tỷ lệ chuẩn cho ảnh Hero chính (LCP element) tại [src/pages/landing/LandingPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/landing/LandingPage.tsx).
  - Thêm `loading="lazy"` và `decoding="async"` cho toàn bộ ảnh danh sách sản phẩm và banner phụ bên dưới màn hình đầu tiên tại [src/components/shop/ProductCard.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/shop/ProductCard.tsx), [src/components/landing/OccasionShowcase.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/landing/OccasionShowcase.tsx), [src/pages/about/AboutPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/about/AboutPage.tsx) và [src/pages/contact/ContactPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/contact/ContactPage.tsx).

---

### 11.2 Chuẩn hóa HTML Gốc, Canonical, Meta Tags & Xử lý Noindex / Soft-404

- [x] **Task 11.2.1:** Bổ sung biến môi trường `VITE_SITE_URL` vào [.env.example](file:///Users/tanthanh/Documents/Project/sulleybanhoa/.env.example) và khởi tạo file hằng số SEO trung tâm [src/lib/constants/seo.constant.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/constants/seo.constant.ts) (lưu `SITE_URL`, tên thương hiệu chuẩn, ảnh OG mặc định URL tuyệt đối, thông tin NAP mới nhất: `171bis Trần Huy Liệu, Phú Nhuận, TPHCM` | Hotline: `034 908 1629` | Email: `dotanthanhvlog@gmail.com` | Zalo: `https://zalo.me/0349081629` | Giờ mở cửa: `08:00 - 21:00 hàng ngày` và mạng xã hội chính thức); đồng bộ lại giá trị fallback mặc định còn chứa địa chỉ/email cũ trong [src/services/storeSettingService.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/services/storeSettingService.ts), [src/pages/contact/ContactPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/contact/ContactPage.tsx), [src/pages/setting/components/StoreConfigPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/setting/components/StoreConfigPage.tsx) và hiển thị NAP chuẩn tại [src/components/shared/Footer.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/shared/Footer.tsx) để tránh lệch thông tin Local SEO trước khi dữ liệu Supabase tải xong.
- [x] **Task 11.2.2:** Chuẩn hóa [index.html](file:///Users/tanthanh/Documents/Project/sulleybanhoa/index.html):
  - Đổi `<html lang="en">` thành `<html lang="vi">`.
  - Đưa bộ icon chuẩn (`favicon.ico`, `favicon-32x32.png`, `apple-touch-icon.png`) và ảnh `og-default.jpg` (`1200x630`) vào thư mục `public/`, khắc phục lỗi đường dẫn `/src/assets/img/header/logo.png` bị 404 sau khi build production.
  - Bổ sung thẻ `<link rel="preconnect">` và `<link rel="dns-prefetch">` tới domain Supabase Storage để rút ngắn thời gian tải ảnh sản phẩm.
- [x] **Task 11.2.3:** Nâng cấp component [src/components/shared/SEO.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/shared/SEO.tsx) và khai báo interface trong [src/types/seo.d.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/types/seo.d.ts):
  - Tự động gắn `<link rel="canonical" href="..." />` chuẩn hóa theo `SITE_URL + pathname` (loại bỏ các query tracking như `?utm_source=...`, `?fbclid=...`, `?zarsrc=...`).
  - Hỗ trợ prop `noindex?: boolean` sinh `<meta name="robots" content="noindex, nofollow" />` và áp dụng cho `/login`, `/admin/*`, [src/pages/error/NotFoundPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/error/NotFoundPage.tsx) cùng trạng thái _"Không tìm thấy sản phẩm"_ trong [src/pages/shop/ProductDetailPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ProductDetailPage.tsx) (ngăn chặn lỗi Soft-404 trên Google Search Console).
  - Chuẩn hóa URL tuyệt đối cho `og:image` & `twitter:image`, thêm `og:locale="vi_VN"`, và hỗ trợ prop `jsonLd` để nhúng mảng đối tượng `<script type="application/ld+json">`.

---

### 11.3 Tích hợp Dữ liệu có Cấu trúc Schema.org (JSON-LD Rich Snippets)

- [x] **Task 11.3.1:** Xây dựng bộ hàm tạo JSON-LD chuẩn Google tại [src/lib/utils/schema-org.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/utils/schema-org.ts):
  - `buildFloristSchema(contact)`: Schema `Florist` (kế thừa `LocalBusiness`) khai báo Tên tiệm, Địa chỉ (`171bis Trần Huy Liệu, Phú Nhuận, TPHCM`), Email (`dotanthanhvlog@gmail.com`), SĐT (`+84349081629`), Zalo (`https://zalo.me/0349081629`), Giờ mở cửa `Mo-Su 08:00-21:00` (`08:00 - 21:00 hàng ngày`), tự trích xuất tọa độ `GeoCoordinates` từ `contact.mapIframeUrl` (fallback tọa độ Trần Huy Liệu, Phú Nhuận), `priceRange`, khu vực giao hàng Phú Nhuận & toàn TP.HCM và liên kết `sameAs` (Instagram, Facebook).
  - `buildProductSchema(product, categoryName, canonicalUrl)`: Schema `Product` kèm `Offer` (`priceCurrency: 'VND'`, `price`, `availability: 'https://schema.org/InStock'`, `seller`, danh sách hình ảnh) giúp hiển thị giá tiền trực tiếp trên kết quả tìm kiếm Google.
  - `buildBreadcrumbSchema(items)` (`BreadcrumbList`) và `buildFaqSchema(items)` (`FAQPage`).
- [x] **Task 11.3.2:** Tích hợp JSON-LD vào từng trang công khai:
  - Trang chủ ([src/pages/landing/LandingPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/landing/LandingPage.tsx)) & Liên hệ ([src/pages/contact/ContactPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/contact/ContactPage.tsx)): `Florist` + `WebSite`.
  - Chi tiết sản phẩm ([src/pages/shop/ProductDetailPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ProductDetailPage.tsx)): `Product` + `BreadcrumbList`.

---

### 11.4 Hạ tầng Lập chỉ mục (`robots.txt`, Dynamic `sitemap.xml` & Bot Pre-rendering)

- [x] **Task 11.4.1:** Tạo file `public/robots.txt` cho phép thu thập toàn bộ trang công khai (`Allow: /`), chặn khu vực nội bộ (`Disallow: /admin`, `Disallow: /login`) và trỏ đường dẫn `Sitemap: <SITE_URL>/sitemap.xml`.
- [x] **Task 11.4.2:** Xây dựng Vercel Serverless Function `api/sitemap.js` kết hợp cấu hình rewrite `/sitemap.xml` → `/api/sitemap` trong [vercel.json](file:///Users/tanthanh/Documents/Project/sulleybanhoa/vercel.json): tự động đọc danh sách sản phẩm đang hiển thị, danh mục và dịp tặng từ Supabase REST API để trả về XML Sitemap luôn mới nhất (kèm header `Cache-Control: public, s-maxage=3600, stale-while-revalidate=86400`).
- [x] **Task 11.4.3:** Xây dựng Vercel Serverless/Edge Handler `api/bot-meta.js` kết hợp điều hướng theo `User-Agent` (Googlebot, Bingbot, Zalo, `facebookexternalhit`, TelegramBot) trong [vercel.json](file:///Users/tanthanh/Documents/Project/sulleybanhoa/vercel.json): khi bot truy cập `/product/:slug` hoặc các trang công khai, trả về ngay HTML chứa đầy đủ `<title>`, `<meta name="description">`, `<meta property="og:*">`, `<link rel="canonical">`, JSON-LD và tóm tắt nội dung ngữ nghĩa từ Supabase — giải quyết dứt điểm lỗi mất ảnh/tiêu đề khi gửi link qua Zalo/Facebook mà vẫn giữ nguyên trải nghiệm SPA mượt mà cho người dùng.

---

### 11.5 Kiểm thử & Nghiệm thu Pha 11

- [x] **Task 11.5.1:** Chạy `node --test api/_seo.test.js` (7/7 pass), `pnpm build` (0 lỗi, `index` app bundle giảm từ `1.8 MB` xuống `306.85 kB`, không preload chunk Admin, ảnh `hero-bg` giảm `464 kB → 29.56 kB`), `pnpm lint` (0 lỗi), xác minh `api/sitemap.js` & `api/bot-meta.js` đọc dữ liệu thực từ Supabase (read-only). _(Lưu ý sau khi deploy lên Vercel: cấu hình env `VITE_SITE_URL` và chạy thêm Google Rich Results Test, Zalo Link Preview & Lighthouse trực tiếp trên domain production)._

---

## 🟡 PHA 12: Kiến trúc URL SEO Silo, Landing Page Danh mục/Dịp tặng & Tối ưu On-Page

> **Mục tiêu:** Mở khóa khả năng xếp hạng cho hàng chục nhóm từ khóa có ý định mua hàng cao (Transactional Keywords) như _"tiệm hoa tươi Phú Nhuận"_, _"bó hoa Hàn Quốc Phú Nhuận TP.HCM"_, _"hoa sinh nhật đẹp TP.HCM"_, _"giỏ hoa khai trương tinh tế"_, _"bó hoa tulip"_ bằng cách chuyển bộ lọc từ `useState` nội bộ sang các URL tĩnh độc lập có nội dung chuẩn SEO và mạng lưới liên kết nội bộ chặt chẽ.

### 12.1 Tối ưu Từ khóa Mục tiêu trên các Trang Cốt lõi (Keyword Mapping)

- [ ] **Task 12.1.1:** Chuẩn hóa công thức `<title>`, `<meta name="description">` và thẻ `<h1>` giàu từ khóa tìm kiếm thực tế (nhưng vẫn giữ văn phong tinh tế của thương hiệu) cho [src/pages/landing/LandingPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/landing/LandingPage.tsx), [src/pages/shop/ShopPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ShopPage.tsx), [src/pages/about/AboutPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/about/AboutPage.tsx) và [src/pages/contact/ContactPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/contact/ContactPage.tsx) (khắc phục việc đặt `title="Trang chủ"` chung chung).

---

### 12.2 Mở rộng Cấu trúc URL Tĩnh cho Danh mục, Dịp tặng & Loại hoa (SEO Silo)

- [ ] **Task 12.2.1:** Mở rộng tiện ích [src/lib/utils/slug.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/utils/slug.ts) bổ sung hàm tạo đường dẫn chuẩn cho Danh mục (`/danh-muc/:categorySlug`), Dịp tặng (`/dip-tang/:occasionSlug`) và Loại hoa (`/loai-hoa/:flowerSlug`).
- [ ] **Task 12.2.2:** Đăng ký các route công khai mới trong [src/app/router/routes.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/app/router/routes.tsx) (`/danh-muc/:categorySlug`, `/dip-tang/:occasionSlug`, `/loai-hoa/:flowerSlug`) và cập nhật `api/sitemap.ts` + `api/bot-meta.ts` để tự động lập chỉ mục toàn bộ các trang phân loại này.
- [ ] **Task 12.2.3:** Nâng cấp [src/pages/shop/ShopPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ShopPage.tsx) đồng bộ trạng thái lọc với URL route & query params:
  - Khi truy cập từng URL phân loại (VD `/dip-tang/hoa-sinh-nhat`), tự động render thẻ `<h1>`, `<title>`, `description` riêng biệt, đoạn giới thiệu ngắn 150–300 từ ở cuối trang và khối câu hỏi thường gặp (`FAQPage` schema) phù hợp với chủ đề đó.

---

### 12.3 Tối ưu On-Page Chi tiết Sản phẩm, Internal Linking & Trang Chính sách (E-E-A-T)

- [ ] **Task 12.3.1:** Tối ưu On-Page và Liên kết nội bộ trên [src/pages/shop/ProductDetailPage.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/pages/shop/ProductDetailPage.tsx):
  - Hiển thị thanh Breadcrumb chuẩn SEO (`Trang chủ > Cửa hàng > [Danh mục] > [Tên mẫu hoa]`).
  - Chuyển các thẻ _Danh mục_, _Thành phần hoa_ (`flowerType`) và _Dịp tặng_ (`occasion`) từ `<span>` tĩnh sang `<Link>` điều hướng tới đúng URL `/danh-muc/...`, `/loai-hoa/...`, `/dip-tang/...`.
  - Chuẩn hóa thuộc tính `alt` giàu ngữ cảnh cho ảnh chính và toàn bộ ảnh thumbnail thư viện (VD: `"{Tên sản phẩm} - {Danh mục} thiết kế Hàn Quốc tại Sulley Phú Nhuận TP.HCM - Ảnh {i}"`).
- [ ] **Task 12.3.2:** Cập nhật liên kết điều hướng tại [src/components/shared/Footer.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/shared/Footer.tsx) và [src/components/landing/OccasionShowcase.tsx](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/components/landing/OccasionShowcase.tsx) trỏ thẳng vào từng URL danh mục/dịp tặng thay vì trỏ chung về `/shop`.
- [ ] **Task 12.3.3:** Xây dựng trang thông tin chính sách công khai (`/chinh-sach-giao-hoa` & `/chinh-sach-bao-mat`) thay thế cho các link `#privacy` / `#terms` rỗng ở Footer, làm rõ cam kết giao nhanh 2H nội thành TP.HCM, duyệt ảnh trước khi giao và bảo đảm độ tươi 3–5 ngày nhằm tăng điểm uy tín E-E-A-T với Google.
- [ ] **Task 12.3.4 _(Tùy chọn mở rộng DB — chờ xác nhận người dùng trước khi chạy SQL)_:** Tạo migration non-destructive bổ sung các cột tùy chọn `seo_title`, `seo_description`, `image_alt` vào bảng `products` và `seo_description` vào `categories` / `occasions`, tích hợp ô nhập vào Admin Portal (`/admin/products`, `/admin/categories`).

---

## 🟡 PHA 13: Xây dựng Content Hub / Cẩm nang Hoa Tươi (`/cam-nang`) Mở rộng Phễu Traffic

> **Mục tiêu:** Thu hút lượng lớn người dùng tìm kiếm thông tin trước khi mua hoa (_ý nghĩa loài hoa, gợi ý chọn hoa sinh nhật/khai trương, lời chúc viết thiệp, cách giữ hoa tươi lâu_) và điều hướng trực tiếp sang đặt mẫu hoa của Sulley.
>
> **Lưu ý an toàn Database (`AGENTS.md`):** Mọi bước tạo bảng mới trên Supabase chỉ sử dụng câu lệnh `CREATE TABLE` non-destructive và bắt buộc xin xác nhận của người dùng trước khi thực thi lên production.

### 13.1 Hạ tầng Database, Types & Service Layer cho Cẩm nang

- [ ] **Task 13.1.1:** Tạo file Migration SQL `supabase/migrations/08_create_blog_posts_table.sql` _(chờ xác nhận người dùng trước khi thực thi)_ khởi tạo bảng `public.blog_posts` (`id`, `title`, `slug UNIQUE`, `excerpt`, `content`, `cover_image_url`, `topic`, `related_product_ids UUID[]`, `seo_title`, `seo_description`, `is_published`, `published_at`, `created_at`, `updated_at`) kèm RLS policies (`SELECT` công khai cho bài `is_published = true`, quyền quản trị cho `administrator` / `sales`).
- [ ] **Task 13.1.2:** Tạo interface `IBlogPost` trong `src/types/blog.d.ts`, service `src/services/blogService.ts` và custom hooks `src/hooks/useBlogPosts.ts` theo đúng chuẩn kiến trúc Service → Hook → UI của `AGENTS.md`.

---

### 13.2 Giao diện Cẩm nang Công khai (`/cam-nang`) & Quản trị Bài viết (`/admin/blog`)

- [ ] **Task 13.2.1:** Xây dựng trang danh sách bài viết `/cam-nang` (`src/pages/blog/BlogListPage.tsx`) và trang chi tiết bài viết `/cam-nang/:slug` (`src/pages/blog/BlogDetailPage.tsx`) đồng bộ ngôn ngữ thiết kế Hàn Quốc của tiệm:
  - Tích hợp JSON-LD Schema `Article` + `BreadcrumbList`, mục lục bài viết tự động (Table of Contents) và nút tư vấn nhanh Zalo.
  - Tự động hiển thị khối **"Mẫu hoa gợi ý phù hợp"** (`<ProductCard />` lấy từ `related_product_ids`) ngay trong bài viết để tối ưu tỷ lệ chuyển đổi từ người đọc thành người mua.
- [ ] **Task 13.2.2:** Xây dựng trang quản lý bài viết `/admin/blog` (`BlogListPage` & `BlogFormDialog` hỗ trợ upload ảnh bìa lên Supabase Storage, xem trước SEO snippet, chọn sản phẩm gợi ý liên quan) và tự động bổ sung URL `/cam-nang/:slug` vào `api/sitemap.ts`.

---

### 13.3 Triển khai Cụm Nội dung Trụ cột (Topic Clusters)

- [ ] **Task 13.3.1:** Biên tập và xuất bản 12–15 bài viết chuẩn SEO đầu tiên phủ 3 nhóm từ khóa phễu trên:
  - **Nhóm Tư vấn chọn hoa theo dịp:** Cách chọn bó hoa sinh nhật tặng bạn gái/mẹ/đồng nghiệp tinh tế; Gợi ý giỏ/kệ hoa chúc mừng khai trương tone Hàn sang trọng; Chọn hoa kỷ niệm ngày cưới & tốt nghiệp.
  - **Nhóm Ý nghĩa loài hoa:** Ý nghĩa hoa Tulip theo màu sắc, hoa Mẫu đơn (Peony), Mao lương (Ranunculus), Cẩm tú cầu, Hồng Ohara.
  - **Nhóm Chăm sóc & Quà tặng:** Bí quyết giữ hoa tươi 5–7 ngày trong thời tiết TP.HCM; Tổng hợp lời chúc viết thiệp sinh nhật, khai trương, kỷ niệm ngắn gọn tinh tế.

---

## 🟡 PHA 14: Đo lường Chuyển đổi (GA4 + GSC), Local SEO Google Maps & Tăng trưởng Uy tín Thương hiệu

> **Mục tiêu:** Đưa tiệm hoa vào **Top 3 Google Maps (Local Pack)** tại Phú Nhuận & khu vực trung tâm TP.HCM (Quận 3, Quận 1, Bình Thạnh, Tân Bình) cho các truy vấn cần đặt hoa gấp, đồng thời thiết lập hệ thống đo lường chính xác từ khóa/trang nào tạo ra lượt nhắn Zalo và cuộc gọi đặt hàng thực tế.

### 14.1 Đo lường Hiệu quả SEO & Sự kiện Chuyển đổi (Google Search Console + GA4)

- [ ] **Task 14.1.1:** Khai báo biến `VITE_GA_MEASUREMENT_ID`, tích hợp Google Analytics 4 không chặn luồng tải chính (`async`) và xác minh quyền sở hữu tên miền trên **Google Search Console (GSC)**, gửi `sitemap.xml` để kích hoạt thu thập dữ liệu ưu tiên.
- [ ] **Task 14.1.2:** Xây dựng tiện ích tracking [src/lib/utils/analytics.ts](file:///Users/tanthanh/Documents/Project/sulleybanhoa/src/lib/utils/analytics.ts) và gắn theo dõi các hành vi chuyển đổi cốt lõi trên Storefront:
  - `click_zalo_consult`: Bấm nút _Tư vấn qua Zalo_ (ghi nhận `product_slug`, `product_name`, `price`, `source_page`).
  - `click_phone_call`: Bấm gọi Hotline.
  - `view_item`: Xem trang chi tiết sản phẩm.

---

### 14.2 Chiến lược Local SEO (Đánh chiếm Top 3 Google Maps Phú Nhuận & khu vực trung tâm TP.HCM)

- [ ] **Task 14.2.1:** Tối ưu toàn diện hồ sơ **Google Business Profile ("Tiệm Hoa Trên Mây - Sulley Floral Studio")**:
  - Đồng bộ tuyệt đối thông tin **NAP** (Tên thương hiệu, Địa chỉ `171bis Trần Huy Liệu, Phú Nhuận, TPHCM`, SĐT `034 908 1629`, Email `dotanthanhvlog@gmail.com`, Zalo `https://zalo.me/0349081629`, Giờ mở cửa `08:00 - 21:00 hàng ngày`) khớp 100% với Website và Schema `Florist`.
  - Cập nhật danh mục sản phẩm có giá trên Google Maps kèm liên kết gắn UTM (`?utm_source=google_maps&utm_medium=organic`) trỏ thẳng về `/product/:slug`.
- [ ] **Task 14.2.2:** Chuẩn hóa quy trình tích lũy đánh giá 5 sao có ảnh thật: tận dụng quy trình _"Chụp ảnh duyệt trước khi ship"_ sẵn có — sau khi đơn hàng hoàn tất (`DELIVERED`), gửi tin nhắn cảm ơn kèm ảnh thực tế bó hoa và đường dẫn đánh giá nhanh trên Google Maps.

---

### 14.3 Đồng bộ Tín hiệu Thực thể Thương hiệu (Brand Entity & Off-Page)

- [ ] **Task 14.3.1:** Đồng bộ mô tả thương hiệu, địa chỉ `171bis Trần Huy Liệu, Phú Nhuận, TPHCM`, email `dotanthanhvlog@gmail.com`, hotline `034 908 1629` và link Website chính thức trên toàn bộ kênh mạng xã hội (`Instagram @sulleybanhoa`, Facebook Fanpage, TikTok, Zalo `https://zalo.me/0349081629`) để củng cố tín hiệu thực thể (Entity Trust) cho thuật toán xếp hạng của Google.
- [ ] **Task 14.3.2:** Thiết lập lịch rà soát GSC định kỳ 2 tuần/lần (theo dõi Impressions, CTR, từ khóa trang 2 có tiềm năng đẩy lên Top 3–5 và chỉ số Core Web Vitals thực tế) để tối ưu tiêu đề và mở rộng nội dung kịp thời.
