# 💰 Billing Module Documentation

## Overview
Comprehensive revenue cycle management system for patient billing, payment processing, and accounts receivable.

## Location
`src/screens/billing/`

## Screens

### 1. BillsManagement
**File:** `BillsManagement.tsx`  
**Lines:** ~190

**Features:**
- Patient bill catalog
- Charge itemization
- Adjustment tracking
- Payment application
- Balance management
- Statement generation

**Bill Information:**
- Bill/invoice number
- Patient demographics
- Service date
- Charges (itemized)
- Adjustments (contractual, discounts)
- Payments received
- Current balance

**Status Categories:**
- Pending (not yet sent)
- Submitted (sent to patient/insurance)
- Partial Payment
- Paid in Full
- Written Off

**Actions:**
- View itemized charges
- Post payments
- Apply adjustments
- Send patient statement
- Generate invoice
- Download PDF

### 2. PaymentProcessing
**File:** `PaymentProcessing.tsx`  
**Lines:** ~90

**Features:**
- Payment entry interface
- Receipt generation
- Payment method tracking
- Batch processing
- Daily reconciliation
- Refund management

**Payment Methods:**
- Cash
- Check
- Credit/Debit Card
- ACH/Bank Transfer
- Payment Plan
- Charity Care

**Payment Information:**
- Receipt number
- Payment amount
- Payment method
- Payment date
- Applied to bill
- Processed by

**Receipt Features:**
- Automatic generation
- Email delivery
- Print capability
- Payment history

### 3. AccountsReceivable
**File:** `AccountsReceivable.tsx`  
**Lines:** ~100

**Features:**
- A/R aging buckets
- Collection priorities
- Outstanding balance tracking
- Aging analysis
- Write-off management
- Collection actions

**Aging Buckets:**
- 0-30 days (current)
- 31-60 days
- 61-90 days
- 90+ days (seriously delinquent)

**A/R Metrics:**
- Total A/R balance
- Days in A/R (average)
- Collection rate
- Write-off percentage
- Aging distribution

**Collection Actions:**
- Send reminder
- Schedule payment plan
- Refer to collections
- Write off
- Legal action

## Design
- **Color Gradient:** Emerald → Green
- **Icon:** Receipt
- **Layout:** Table-based with detail views

## Submenu Options
1. Bills - Invoice management
2. Payments - Payment processing
3. A/R - Accounts receivable

## Charge Master
- CPT codes
- ICD-10 codes
- Service descriptions
- Standard charges
- Payer-specific rates

## Financial Reports
- Daily collections
- Outstanding balances
- Aging analysis
- Write-off summary
- Payment trends

## Integration Points
- Patients module (demographics)
- EMR module (services rendered)
- Insurance module (claims)
- Admissions module (facility charges)

## Compliance
- HIPAA billing regulations
- Fair debt collection practices
- Price transparency requirements
- Financial assistance policies

## Future Enhancements
- Online payment portal
- Automated payment plans
- Predictive collections
- Real-time eligibility
- Electronic statements
- Patient financing integration

