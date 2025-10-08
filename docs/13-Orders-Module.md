# 📋 Orders Module Documentation

## Overview
Centralized order management hub for lab, radiology, and pharmacy orders.

## Location
`src/screens/orders/`

## Screens

### 1. OrdersHub
**File:** `OrdersHub.tsx`  
**Lines:** ~80

**Features:**
- Unified order view
- Type-based filtering
- Priority management
- Status tracking
- Quick actions
- Order history

**Order Types:**
- Lab Orders
- Radiology Orders
- Pharmacy Orders

**Order Information:**
- Order number
- Order type
- Patient name
- Priority level
- Status
- Ordered date
- Ordering provider

**Status Categories:**
- Pending
- In Progress
- Completed
- Cancelled

**Submenu Tabs:**
- Lab - Laboratory orders
- Radiology - Imaging orders
- Pharmacy - Medication orders

## Design
- **Color Gradient:** Indigo → Purple
- **Icon:** ClipboardList
- **Layout:** Tab-based interface

## Features

**Work Queue:**
- Pending orders list
- Priority sorting
- Status filtering
- Bulk actions
- Quick view

**Order Details:**
- Patient demographics
- Clinical indication
- Ordered tests/procedures
- Priority level
- Special instructions
- Insurance information

**Actions Available:**
- View order
- Process order
- Cancel order
- Modify order
- Print requisition
- Track status

## Integration Points
- EMR module (order source)
- Laboratory module
- Radiology module
- Pharmacy module
- Patients module
- Billing module

## Workflow

**Order Lifecycle:**
1. Order placed in EMR
2. Order appears in queue
3. Order processed by department
4. Results/completion documented
5. Provider notified
6. Order closed

**Priority Handling:**
- STAT orders highlighted
- Urgent orders prioritized
- Routine orders scheduled

## Future Enhancements
- Real-time order tracking
- Mobile order processing
- Automated routing
- Smart order suggestions
- Order sets
- Protocol-based ordering

