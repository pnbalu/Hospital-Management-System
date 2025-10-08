# 👥 Patients Module Documentation

## Overview
Comprehensive patient registry and management system for tracking patient demographics, encounters, medications, allergies, and documents.

## Location
`src/screens/patients/`

## Screens

### 1. PatientsList
**File:** `PatientsList.tsx`  
**Lines:** ~100

**Features:**
- Searchable patient registry
- MRN-based lookup
- Quick actions (Open chart, New encounter)
- Patient demographics display

**Search:** Name, MRN, demographics

### 2. PatientRegister
**File:** `PatientRegister.tsx`  
**Lines:** ~120

**Features:**
- Comprehensive registration form
- Demographics collection
- Insurance information
- Emergency contacts
- Primary care provider assignment

**Form Sections:**
- Personal information
- Contact details
- Insurance coverage
- Emergency contacts
- Medical history basics

### 3. PatientEncounters
**File:** `PatientEncounters.tsx`  
**Lines:** ~110

**Features:**
- Visit history timeline
- Encounter details
- Provider information
- Diagnosis tracking
- Visit summaries

### 4. PatientAllergies
**File:** `PatientAllergies.tsx`  
**Lines:** ~110

**Features:**
- Critical allergy alerts
- Severity indicators
- Reaction documentation
- Date documented
- Quick add functionality

### 5. PatientMedications
**File:** `PatientMedications.tsx`  
**Lines:** ~120

**Features:**
- Active medications list
- Dosage and frequency
- Prescribing provider
- Start/end dates
- Medication history

### 6. PatientDocuments
**File:** `PatientDocuments.tsx`  
**Lines:** ~150

**Features:**
- Document library
- Upload functionality
- Document categorization
- Preview and download
- Document metadata

## Design
- **Color Gradient:** Purple → Pink
- **Icon:** Users
- **Layout:** List/grid views with detail panels

## Submenu Options
1. List - Patient registry
2. Register - New patient
3. Encounters - Visit history
4. Allergies - Allergy tracking
5. Medications - Medication list
6. Documents - Document management

## Data Structure
```typescript
Patient {
  id, mrn, firstName, lastName, dob, sex,
  phone, email, address, insurance, emergencyContact
}
```

## Security Considerations
- HIPAA-compliant data display
- Access logging
- Role-based visibility
- Sensitive data masking

## Integration Points
- Appointments module
- EMR module
- Billing module
- Insurance module
- Pharmacy module

## Future Enhancements
- Photo capture
- Biometric integration
- Family member linking
- Care team collaboration
- Patient portal integration

