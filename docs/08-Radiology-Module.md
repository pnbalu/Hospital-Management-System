# 📸 Radiology Module Documentation

## Overview
Imaging order management and radiological report workflow system.

## Location
`src/screens/radiology/`

## Screens

### 1. RadiologyWorklist
**File:** `RadiologyWorklist.tsx`  
**Lines:** ~145

**Features:**
- Imaging order worklist
- Modality-based filtering
- Priority management
- Technologist assignment
- Scheduling interface
- Order tracking

**Modalities:**
- X-Ray
- CT (Computed Tomography)
- MRI (Magnetic Resonance Imaging)
- Ultrasound
- Mammography
- Nuclear Medicine
- PET/CT

**Order Statuses:**
- Pending (not scheduled)
- Scheduled
- In Progress (patient in scanner)
- Completed (images acquired)

**Priority Levels:**
- STAT (immediate)
- Urgent (same day)
- Routine (scheduled)

**Order Information:**
- Order number
- Patient demographics
- Exam type
- Body part
- Clinical indication
- Ordering provider
- Scheduled time
- Technologist assigned

### 2. RadiologyReports
**File:** `RadiologyReports.tsx`  
**Lines:** ~145

**Features:**
- Report dictation workflow
- Critical findings alerts
- Electronic signature
- Report templates
- Image viewing integration
- Provider notification

**Report Statuses:**
- Pending Dictation
- Draft (preliminary)
- Pending Signature
- Signed/Final

**Critical Findings:**
- Automatic highlighting
- Urgent provider notification
- Documentation of callback
- Time-stamped communication

**Report Sections:**
- Clinical indication
- Technique
- Comparison
- Findings
- Impression
- Recommendations

## Design
- **Color Gradient:** Violet → Purple
- **Icon:** ImageIcon
- **Layout:** Worklist with report editor

## Submenu Options
1. Worklist - Imaging orders
2. Reports - Report dictation

## Workflow

**Imaging Workflow:**
1. Order received
2. Order scheduled
3. Patient arrival
4. Image acquisition
5. Images sent to PACS
6. Radiologist interprets
7. Report dictated
8. Report signed
9. Results sent to ordering provider

**Critical Finding Workflow:**
1. Critical finding identified
2. Report flagged
3. Ordering provider notified
4. Callback documented
5. Follow-up confirmed

## Integration Points
- EMR module (orders and results)
- PACS (Picture Archiving System)
- RIS (Radiology Information System)
- Scheduling system
- Billing module

## Image Management
- DICOM standard compliance
- Image storage (PACS)
- Image viewing
- Image comparison
- Image sharing

## Quality Assurance
- Peer review
- Turnaround time monitoring
- Report accuracy tracking
- Equipment QC
- Radiation dose monitoring

## Future Enhancements
- AI-assisted detection
- 3D reconstruction
- Integrated voice recognition
- Mobile image viewing
- Structured reporting
- Dose tracking dashboard

