# ⚙️ Admin Module Documentation

## Overview
System administration, user management, role-based access control, and hospital configuration.

## Location
`src/screens/admin/`

## Screens

### 1. UserManagement
**File:** `UserManagement.tsx`  
**Lines:** ~120

**Features:**
- User directory
- Account creation/modification
- Password management
- Account status control
- Department assignment
- Login history

**User Information:**
- Full name
- Username
- Email address
- Phone number
- Role assignment
- Department
- Employment status
- License information (for clinical staff)
- Start date
- Last login

**User Status:**
- Active
- Inactive
- Suspended
- Locked (too many failed attempts)

**Actions:**
- Create new user
- Edit user details
- Reset password
- Activate/deactivate account
- Unlock account
- View audit log

### 2. RolePermissions
**File:** `RolePermissions.tsx`  
**Lines:** ~110

**Features:**
- Role definitions
- Permission matrix
- Access control lists
- Module-level permissions
- Feature-level permissions
- Data access rules

**Predefined Roles:**
- **Administrator** - Full system access
- **Physician** - Clinical and patient access
- **Nurse** - Patient care and documentation
- **Pharmacist** - Pharmacy operations
- **Lab Tech** - Laboratory functions
- **Radiology Tech** - Imaging operations
- **Billing Staff** - Financial operations
- **Registration** - Patient registration only
- **Read-Only** - View-only access

**Permission Types:**
- View
- Create
- Edit
- Delete
- Approve
- Sign
- Override

**Module Permissions:**
- Dashboard
- Patients
- Appointments
- EMR
- Orders
- Admissions
- Pharmacy
- Laboratory
- Radiology
- Billing
- Insurance
- Inventory
- Reports
- Admin

### 3. FacilitySettings
**File:** `FacilitySettings.tsx`  
**Lines:** ~90

**Features:**
- Hospital information
- System configuration
- Operational settings
- Branding customization
- Integration settings
- Notification preferences

**Hospital Information:**
- Facility name
- Facility code/ID
- Address
- Contact information
- NPI (National Provider Identifier)
- Tax ID
- License numbers

**Operational Settings:**
- Business hours
- Time zone
- Default encounter type
- Visit numbering format
- Bed numbering system
- Department structure

**System Configuration:**
- Session timeout
- Password policies
- Login security
- Audit settings
- Backup schedule
- Data retention policies

**Branding:**
- Logo upload
- Color scheme
- Header customization
- Report letterhead

## Design
- **Color Gradient:** Slate → Gray
- **Icon:** Settings
- **Layout:** Forms and tables

## Submenu Options
1. Users - User management
2. Roles - Role & permissions
3. Facilities - Settings

## Security Features

**Authentication:**
- Username/password
- Multi-factor authentication (MFA)
- Single Sign-On (SSO) ready
- Password complexity rules
- Password expiration

**Access Control:**
- Role-based access (RBAC)
- Department-based restrictions
- Time-based access
- IP restrictions
- Device restrictions

**Audit Logging:**
- User actions
- Data access
- Configuration changes
- Login attempts
- Failed authentications

## Integration Points
- Active Directory/LDAP
- SSO providers
- Email system
- SMS gateway
- Backup systems

## Compliance
- HIPAA security rules
- Access control requirements
- Audit trail requirements
- Password policies
- User training tracking

## Reporting
- User activity reports
- Login history
- Failed login attempts
- Permission audit
- Configuration change log

## Future Enhancements
- Biometric authentication
- Smart card integration
- Advanced threat detection
- Behavioral analytics
- Automated user provisioning
- Self-service password reset
- Mobile device management

