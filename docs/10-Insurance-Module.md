# 🛡️ Insurance Module Documentation

## Overview
Insurance verification, claims management, and denial handling for revenue cycle operations.

## Location
`src/screens/insurance/`

## Screens

### 1. EligibilityCheck
**File:** `EligibilityCheck.tsx`  
**Lines:** ~130

**Features:**
- Real-time eligibility verification
- Benefit details display
- Coverage information
- Deductible tracking
- Out-of-pocket maximums
- Copay/coinsurance details

**Verification Information:**
- Insurance carrier
- Policy number
- Group number
- Effective dates
- Coverage status (Active/Inactive)
- Plan type (PPO, HMO, EPO, POS)

**Benefit Details:**
- Deductible (individual/family)
- Amount met to date
- Out-of-pocket maximum
- Amount met to date
- Copay amounts
- Coinsurance percentage

**Visual Tracking:**
- Progress bars for deductible
- Progress bars for OOP max
- Color-coded status
- Alert for inactive coverage

### 2. ClaimsManagement
**File:** `ClaimsManagement.tsx`  
**Lines:** ~120

**Features:**
- Claims catalog
- Submission workflow
- Status tracking
- Payment reconciliation
- Batch submissions
- Claim scrubbing

**Claim Statuses:**
- Pending (not yet submitted)
- Submitted (sent to payer)
- Acknowledged (received by payer)
- Adjudicated (processed)
- Paid
- Denied
- Pending Information

**Claim Information:**
- Claim number
- Patient information
- Service dates
- Diagnosis codes (ICD-10)
- Procedure codes (CPT)
- Charge amounts
- Expected payment
- Actual payment
- Adjustment reason codes

**Submission Methods:**
- Electronic (EDI 837)
- Paper (CMS-1500, UB-04)
- Clearinghouse
- Direct to payer

### 3. DenialManagement
**File:** `DenialManagement.tsx`  
**Lines:** ~100

**Features:**
- Denial tracking
- Reason code analysis
- Appeal workflow
- Documentation management
- Resubmission tracking
- Recovery monitoring

**Denial Categories:**
- Technical denials (correctable)
- Clinical denials (medical necessity)
- Coverage denials (not covered service)
- Timely filing denials
- Duplicate claim denials

**Denial Codes:**
- CO (Contractual Obligation)
- PR (Patient Responsibility)
- OA (Other Adjustments)

**Appeal Process:**
1. Denial received
2. Reason analysis
3. Documentation gathering
4. Appeal letter generation
5. Appeal submission
6. Follow-up tracking
7. Resolution

## Design
- **Color Gradient:** Sky → Blue
- **Icon:** ShieldCheck
- **Layout:** Forms and tracking dashboards

## Submenu Options
1. Eligibility - Coverage verification
2. Claims - Claims tracking
3. Denials - Denial management

## Payer Integration
- Electronic eligibility (270/271)
- Electronic claims (837)
- Electronic remittance (835)
- Claim status (276/277)

## Performance Metrics
- Clean claim rate
- First-pass resolution rate
- Denial rate
- Appeal success rate
- Days to payment
- Collection rate

## Integration Points
- Patients module (demographics)
- Billing module (charges)
- EMR module (clinical data)
- External clearinghouses
- Payer portals

## Compliance
- HIPAA transaction standards
- Timely filing requirements
- Claim submission regulations
- Privacy regulations

## Future Enhancements
- Real-time claim adjudication
- Predictive denial prevention
- Automated appeal generation
- Prior authorization workflow
- Payer contract management
- Underpayment detection

