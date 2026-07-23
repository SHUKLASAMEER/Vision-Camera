// Single source of truth for role identifiers used across auth, navigation,
// and route protection — avoids raw string literals ('admin'/'subadmin')
// scattered across modules.
export const ROLE_KEYS = {
  ADMIN: 'admin',
  SUBADMIN: 'subadmin',
}

// The backend only returns the raw role key (matches ROLE_KEYS values);
// these are the human-readable labels the UI has always shown (Navbar, etc).
export const ROLE_LABELS = {
  [ROLE_KEYS.ADMIN]: 'Admin Manager',
  [ROLE_KEYS.SUBADMIN]: 'Sub Admin',
}
