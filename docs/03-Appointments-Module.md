# 📅 Appointments Module Documentation

## Overview
Complete appointment scheduling and management system with calendar views and booking workflows.

## Location
`src/screens/appointments/`

## Screens

### 1. AppointmentToday
**File:** `AppointmentToday.tsx`  
**Lines:** ~180

**Features:**
- Today's appointment list
- Status filtering (Scheduled, Checked In, In Progress, Completed, No Show)
- Real-time updates
- Quick check-in
- Patient demographics
- Provider assignment

**Status Badges:**
- Scheduled (default)
- Checked In (warning)
- In Progress (primary)
- Completed (success)
- No Show (danger)

### 2. AppointmentCalendar
**File:** `AppointmentCalendar.tsx`  
**Lines:** ~200

**Features:**
- Interactive monthly calendar
- Day view with time slots
- Provider filtering
- Color-coded appointments
- Click to view details
- Navigation between months

**Calendar Features:**
- Month navigation
- Today highlighting
- Appointment count per day
- Time slot view
- Multiple providers

### 3. AppointmentNew
**File:** `AppointmentNew.tsx`  
**Lines:** ~183

**Features:**
- Multi-step booking wizard
- Patient selection
- Provider selection
- Appointment type
- Date/time picker
- Reason for visit
- Confirmation page

**Wizard Steps:**
1. Patient Information
2. Appointment Details
3. Confirmation

## Design
- **Color Gradient:** Green → Emerald
- **Icon:** CalendarDays
- **Layout:** Calendar/list views with filters

## Submenu Options
1. Today - Today's schedule
2. Calendar - Monthly view
3. New - Book appointment

## Appointment Types
- Consultation
- Follow-up
- Procedure
- Vaccination
- Lab Work
- Imaging

## Integration Points
- Patients module (patient selection)
- EMR module (encounter creation)
- Providers directory
- Notification system

## Workflow
1. Search/select patient
2. Choose appointment type
3. Select provider
4. Pick date/time
5. Add visit reason
6. Confirm booking
7. Send notification

## Future Enhancements
- Online booking portal
- SMS reminders
- Email confirmations
- Waiting list management
- Recurring appointments
- Video consultation scheduling
- Provider availability sync

