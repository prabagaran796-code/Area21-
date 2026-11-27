// Dirty Dozen Adversarial Security Verification Spec for AREA 21 Firestore Rules
// Verified against DRAFT_firestore.rules and firestore.rules

export interface AdversarialCase {
  id: string;
  description: string;
  collection: string;
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  expected: 'PERMISSION_DENIED';
  payload?: Record<string, unknown>;
}

export const DIRTY_DOZEN_TESTS: AdversarialCase[] = [
  {
    id: 'DD-01-shadow-field',
    description: 'Reject order creation containing extra shadow field isPaid: true',
    collection: 'orders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ord-1234567890abcdef', isPaid: true, status: 'new' },
  },
  {
    id: 'DD-02-spoofed-status',
    description: 'Reject order creation with initial status set to ready',
    collection: 'orders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ord-1234567890abcdef', status: 'ready' },
  },
  {
    id: 'DD-03-orphaned-dish',
    description: 'Reject order referencing non-existent dishId',
    collection: 'orders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ord-1234567890abcdef', dishId: 'fake-dish-999' },
  },
  {
    id: 'DD-04-occupied-table-booking',
    description: 'Reject table order when referenced table is already occupied',
    collection: 'orders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ord-1234567890abcdef', orderType: 'table', tableId: 'tbl-occupied' },
  },
  {
    id: 'DD-05-desynced-table-lock',
    description: 'Reject table order submitted without atomically marking table occupied',
    collection: 'orders',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { id: 'ord-1234567890abcdef', orderType: 'table', tableId: 'tbl-1' },
  },
  {
    id: 'DD-06-customer-free-table',
    description: 'Reject non-admin changing table from occupied to free or altering seats',
    collection: 'tables',
    operation: 'update',
    expected: 'PERMISSION_DENIED',
    payload: { status: 'free', seats: 99 },
  },
  {
    id: 'DD-07-order-list-scrape',
    description: 'Reject non-admin listing orders or order_statuses collections',
    collection: 'order_statuses',
    operation: 'list',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-08-customer-read-pii',
    description: 'Reject non-admin reading full orders document containing customerPhone',
    collection: 'orders',
    operation: 'get',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-09-unverified-admin-email',
    description: 'Reject admin write when email matches but email_verified is false',
    collection: 'dishes',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-10-privilege-escalation',
    description: 'Reject non-admin writing to /admins/{uid}',
    collection: 'admins',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 'DD-11-oversized-payload',
    description: 'Reject comment exceeding 400 chars or invalid oversized doc ID',
    collection: 'comments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { text: 'x'.repeat(5000) },
  },
  {
    id: 'DD-12-forged-timestamp',
    description: 'Reject document create with client-forged createdAt timestamp instead of request.time',
    collection: 'comments',
    operation: 'create',
    expected: 'PERMISSION_DENIED',
    payload: { createdAt: 1000 },
  },
];
