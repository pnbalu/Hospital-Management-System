# 💊 Pharmacy Module Documentation

## Overview
Comprehensive pharmacy workflow management including prescription processing, medication dispensing, and inventory control.

## Location
`src/screens/pharmacy/`

## Screens

### 1. PharmacyQueue
**File:** `PharmacyQueue.tsx`  
**Lines:** ~230

**Features:**
- Prescription processing queue
- Status-based filtering
- Priority indicators (STAT, Urgent, Routine)
- Pharmacist assignment
- Verification workflow
- Patient notifications

**Queue Statuses:**
- New (pending review)
- Verified (pharmacist checked)
- Ready (prepared for pickup)
- Dispensed (given to patient)

**Priority System:**
- STAT (immediate)
- Urgent (within 1 hour)
- Routine (standard processing)

**Actions:**
- Review prescription
- Verify order
- Print label
- Dispense medication

### 2. DispenseWorkflow
**File:** `DispenseWorkflow.tsx`  
**Lines:** ~220

**Features:**
- Barcode scanning
- Medication verification
- Dosage calculation
- Patient counseling checklist
- Signature capture
- Dispensing documentation

**Workflow Steps:**
1. Scan prescription barcode
2. Retrieve medication
3. Scan medication barcode
4. Verify against order
5. Label generation
6. Patient counseling
7. Signature capture
8. Complete dispensing

**Safety Features:**
- Drug interaction checking
- Allergy verification
- Duplicate therapy alerts
- Dosage range checking

### 3. PharmacyInventory
**File:** `PharmacyInventory.tsx`  
**Lines:** ~193

**Features:**
- Medication inventory tracking
- Stock level monitoring
- Reorder alerts
- Expiration tracking
- Usage statistics
- Order management

**Inventory Management:**
- Current stock levels
- Reorder points
- Min/max thresholds
- Expiration dates
- Lot tracking
- Cost tracking

**Alerts:**
- Low stock warnings
- Expiring medications
- Out-of-stock items
- Overstock notifications

## Design
- **Color Gradient:** Pink → Rose
- **Icon:** Syringe
- **Layout:** Queue-based with scanning interface

## Submenu Options
1. Queue - Prescription processing
2. Dispense - Medication dispensing
3. Inventory - Stock management

## Medication Information
- Generic/brand names
- Dosage forms
- Strengths
- NDC codes
- Therapeutic class
- Storage requirements

## Integration Points
- EMR module (prescriptions)
- Patients module (patient data)
- Inventory module (stock management)
- Billing module (charges)

## Regulatory Compliance
- DEA tracking for controlled substances
- State pharmacy regulations
- HIPAA compliance
- Medication error reporting

## Future Enhancements
- Automated dispensing cabinets integration
- Telepharmacy capabilities
- Medication therapy management
- Prior authorization workflow
- Drug utilization review
- Robotic dispensing integration

