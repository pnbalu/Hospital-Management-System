# 📦 Inventory Module Documentation

## Overview
Supply chain management system for tracking medical supplies, equipment, and inventory levels.

## Location
`src/screens/inventory/`

## Screens

### 1. InventoryItems
**File:** `InventoryItems.tsx`  
**Lines:** ~130

**Features:**
- Item catalog
- Stock level monitoring
- Reorder alerts
- Usage tracking
- Cost management
- Multi-location inventory

**Item Information:**
- Item code/SKU
- Item description
- Category
- Manufacturer
- Model/part number
- Unit of measure
- Unit cost
- Reorder level
- Current stock
- Storage location

**Stock Status:**
- Adequate (green)
- Low (yellow) - approaching reorder point
- Critical (red) - below reorder point
- Out of stock

**Categories:**
- Medical supplies
- PPE (Personal Protective Equipment)
- Pharmaceuticals
- Equipment
- Office supplies
- Dietary supplies
- Housekeeping supplies

### 2. ReceiveStock
**File:** `ReceiveStock.tsx`  
**Lines:** ~75

**Features:**
- Receiving workflow
- Barcode scanning
- Purchase order matching
- Quantity verification
- Lot number tracking
- Expiration date recording

**Receiving Process:**
1. Scan/enter item code
2. Verify against PO
3. Enter quantity received
4. Record lot number
5. Record expiration date
6. Update inventory
7. Print receiving label

**Documentation:**
- Packing slip
- Purchase order
- Receiving date/time
- Received by
- Vendor information

### 3. IssueStock
**File:** `IssueStock.tsx`  
**Lines:** ~75

**Features:**
- Department requisitions
- Stock issuance
- Usage tracking
- Par level management
- Cost allocation

**Issuance Process:**
1. Select item
2. Enter quantity
3. Select department
4. Record requester
5. Update inventory
6. Generate issue slip

**Department Tracking:**
- ICU
- Med/Surg floors
- Emergency Department
- Operating Room
- Pharmacy
- Laboratory
- Radiology

**Usage Reports:**
- Department consumption
- High-use items
- Cost per department
- Trending analysis

## Design
- **Color Gradient:** Orange → Red
- **Icon:** Boxes/Package
- **Layout:** Catalog with forms

## Submenu Options
1. Items - Item catalog
2. Receive - Stock receiving
3. Issue - Stock issuance

## Inventory Management

**Reorder Automation:**
- Automatic reorder point calculation
- Par level alerts
- Economic order quantity
- Lead time tracking

**Expiration Management:**
- Expiration date tracking
- FEFO (First Expired, First Out)
- Expiration alerts
- Waste reduction

**Cost Control:**
- Standard cost tracking
- Variance analysis
- Budget monitoring
- Usage optimization

## Integration Points
- Pharmacy module (medications)
- OR module (surgical supplies)
- Purchasing system
- Financial system
- Vendor catalogs

## Compliance
- FDA regulations
- Lot traceability
- Recall management
- Controlled substance tracking
- Biomedical equipment tracking

## Reporting
- Usage reports
- Inventory valuation
- Turnover rates
- Reorder recommendations
- Expiration reports
- Department charging

## Future Enhancements
- RFID tracking
- Automated dispensing cabinets
- Predictive analytics
- Vendor integration (EDI)
- Mobile inventory apps
- Barcode labeling system

