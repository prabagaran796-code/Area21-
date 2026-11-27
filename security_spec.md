# AREA 21 Security Specification (Phase 0)

## 1. Data Invariants & Privacy Guarantees
1. **Menu Catalog Integrity (`/dishes/{dishId}`)**:
   - Dishes and Snacks are publicly readable (`get`, `list`) so guests can browse without login friction.
   - Only verified Admin (`request.auth.token.email == 'prabagaran796@gmail.com' && request.auth.token.email_verified == true` or registered in `/admins/{uid}`) may create, update, or delete dishes.
2. **Table Occupancy Integrity (`/tables/{tableId}`)**:
   - Table numbers, seat capacities, and `free`/`occupied` status are readable (`get`, `list`) so customers can pick free tables for `"For Table"` orders.
   - Non-admin customers may ONLY transition a table from `free` to `occupied` (never `occupied` -> `free`, never altering `number` or `seats`) and ONLY when changing `['status', 'updatedAt']` with `updatedAt == request.time`.
   - Admin may create, edit, delete, or toggle any table freely.
3. **Order PII Isolation & Customer Privacy (`/orders/{orderId}` + `/order_statuses/{orderId}`)**:
   - `/orders/{orderId}` holds full order details including Take Away PII (`customerName`, `customerPhone`, `pickupNote`). Neither `get`, `list`, `update`, nor `delete` is permitted for non-admins on `/orders`.
   - `/order_statuses/{orderId}` holds a PII-free projection (`dishName`, `quantity`, `totalPrice`, `addOns`, `tasteTags`, `tasteNote`, `orderType`, `tableNumber`, `tableSeats`, `status`, timestamps) with `allow list: if isAdmin()` and `allow get: if isValidId(orderId) && orderId.size() >= 16` so customers can listen ONLY to their own known unguessable order IDs (`ord-<uuid>`), and cannot list, enumerate, or view store-wide counts or other customers' orders.
   - Creating an order requires atomic batch creation of both `/orders/{orderId}` (`status == 'new'`) and `/order_statuses/{orderId}` (`status == 'new'`), verified via `existsAfter(...)`, `exists(/dishes/{dishId})`, and if `orderType == 'table'`, verified via `get(/tables/{tableId}).data.status == 'free'` and `getAfter(/tables/{tableId}).data.status == 'occupied'`.
4. **Comments Referential Integrity (`/comments/{commentId}`)**:
   - Comments must reference an existing dish (`exists(/dishes/{dishId})`) and enforce strict string length limits (`text <= 400`, `author <= 60`).
5. **Immutable Timestamps & Keys**:
   - `createdAt == request.time` on create; `createdAt == existing().createdAt` and `updatedAt == request.time` on update.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on Order**: Creating `/orders/{id}` with extra field `isPaid: true` or `discount: 9999` -> Rejected by `data.keys().hasOnly(...)`.
2. **Spoofed Initial Order Status**: Creating `/orders/{id}` with `status: 'ready'` or `status: 'completed'` -> Rejected by `data.status == 'new'`.
3. **Orphaned Dish Reference in Order**: Creating `/orders/{id}` with `dishId: 'non-existent-dish'` -> Rejected by `exists(/databases/$(database)/documents/dishes/$(incoming().dishId))`.
4. **Booking an Already Occupied Table**: Creating a `table` order referencing a table whose status is `'occupied'` -> Rejected by `get(/tables/{tableId}).data.status == 'free'`.
5. **Desynced Table Booking (No Atomic Table Lock)**: Creating a `table` order without atomically setting the table to `'occupied'` in the same batch -> Rejected by `getAfter(/tables/{tableId}).data.status == 'occupied'`.
6. **Unauthorized Table Freeing by Customer**: Non-admin attempting `tables/{id}` update `occupied -> free` or changing `seats: 99` -> Rejected by `existing().status == 'free' && incoming().status == 'occupied'` and `affectedKeys().hasOnly(['status', 'updatedAt'])`.
7. **Unauthorized Order Listing / Scraping**: Customer running `list` query on `/orders` or `/order_statuses` -> Rejected by `allow list: if isAdmin()`.
8. **Customer Reading Take Away PII**: Customer calling `get` on `/orders/{orderId}` -> Rejected by `allow get: if isAdmin()`.
9. **Spoofed Admin Email (Unverified)**: Request with `email == 'prabagaran796@gmail.com'` and `email_verified == false` -> Rejected by `request.auth.token.email_verified == true`.
10. **Self-Privilege Escalation**: Non-admin attempting to write `/admins/{uid}` -> Rejected by `isAdmin()`.
11. **Denial-of-Wallet Oversized String / Array**: Creating `/comments/{id}` with 5,000-char `text` or `/orders/{id}` with 20 `addOns` or oversized `id` -> Rejected by `.size()` and `isValidId()`.
12. **Client-Forged Timestamp / CreatedAt Mutation**: Creating or updating a doc with `createdAt` set to a past timestamp instead of `request.time` -> Rejected by `incoming().createdAt == request.time` / `incoming().createdAt == existing().createdAt`.
