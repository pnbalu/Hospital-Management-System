# 📊 Dashboard Module Documentation

## Overview
The Dashboard module serves as the central command center for the Hospital Management System, providing a real-time overview of hospital operations.

## Location
`src/screens/dashboard/`

## Screens

### 1. Dashboard (Overview)
**File:** `Dashboard.tsx`  
**Lines:** ~150

**Features:**
- Today's key statistics
- Bed occupancy overview
- System alerts and notifications
- Today's appointments
- Task list for current user
- Quick metrics display

**Statistics Cards:**
- Total appointments today
- Current admitted patients
- Pending lab orders
- Pending pharmacy orders

**Sections:**
1. **At a Glance** - Key metrics grid
2. **Bed Occupancy** - Department-wise bed utilization
3. **Alerts** - System notifications and warnings
4. **Today's Appointments** - Scheduled appointments
5. **Tasks** - Pending tasks for user

## Design
- **Color Gradient:** Blue → Cyan
- **Icon:** Home
- **Layout:** Grid-based dashboard cards

## Data Displayed
- Real-time statistics
- Bed occupancy percentages
- Alert notifications
- Appointment schedule
- Task checklist

## User Roles
- Accessible to all authenticated users
- Content may vary based on role permissions

## Integration Points
- Patient module (for statistics)
- Appointments module (for schedule)
- Admissions module (for bed occupancy)
- Lab/Pharmacy (for pending orders)

## Future Enhancements
- Real-time data refresh
- Customizable dashboard widgets
- Role-based dashboard layouts
- Export capabilities
- Advanced analytics

