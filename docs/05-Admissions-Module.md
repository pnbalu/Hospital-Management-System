# 🏥 Admissions Module Documentation

## Overview
Hospital bed management, patient admissions, transfers, and discharge workflows.

## Location
`src/screens/admissions/`

## Screens

### 1. AdmitPatient
**File:** `AdmitPatient.tsx`  
**Lines:** ~250

**Features:**
- Admission queue management
- Bed assignment interface
- Real-time bed availability
- Department-wise bed boards
- Patient prioritization
- Admission workflow

**Bed Board:**
- Available beds (green)
- Occupied beds (red)
- Reserved beds (yellow)
- Under maintenance (gray)

**Admission Details:**
- Admission date/time
- Admitting diagnosis
- Attending physician
- Service/department
- Bed assignment
- Expected LOS

### 2. PatientTransfers
**File:** `PatientTransfers.tsx`  
**Lines:** ~260

**Features:**
- Transfer request workflow
- Visual transfer flow diagram
- Department transitions
- Bed-to-bed transfers
- Reason documentation
- Provider handoff

**Transfer Types:**
- Inter-department
- ICU step-down
- Floor-to-ICU
- Same department (bed change)

**Workflow Steps:**
1. Transfer request
2. Accepting unit approval
3. Bed assignment
4. Patient transport
5. Handoff documentation

### 3. DischargeProcess
**File:** `DischargeProcess.tsx`  
**Lines:** ~248

**Features:**
- Discharge queue
- Discharge checklist
- Disposition tracking
- Follow-up scheduling
- Discharge summary
- Prescription reconciliation

**Discharge Types:**
- Home
- Home with home health
- SNF (Skilled Nursing Facility)
- Rehab facility
- Against medical advice (AMA)
- Transfer to another hospital

**Discharge Checklist:**
- Discharge summary completed
- Prescriptions reviewed
- Follow-up appointment scheduled
- Patient education provided
- Transportation arranged
- Belongings returned

## Design
- **Color Gradient:** Teal → Cyan
- **Icon:** BedDouble
- **Layout:** Queue lists with action panels

## Submenu Options
1. Admit - Admission workflow
2. Transfers - Patient transfers
3. Discharge - Discharge process

## Bed Management
- Real-time availability
- Housekeeping status
- Maintenance tracking
- Reservation system

## Integration Points
- Patients module
- EMR module
- Housekeeping system
- Transport services
- Case management

## Metrics Tracked
- Average LOS (Length of Stay)
- Bed occupancy rate
- Admission rate
- Discharge rate
- Transfer frequency
- Bed turnover time

## Future Enhancements
- Predictive bed management
- Automated housekeeping notifications
- Mobile transport coordination
- Electronic bed boards
- Capacity planning tools

