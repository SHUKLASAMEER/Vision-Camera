import {
  LayoutGrid,
  ClipboardList,
  Check,
  DollarSign,
  User,
  UserPlus,
  Users,
  Contact,
} from 'lucide-react'
import { ROLE_KEYS } from '@/shared/models/role.model'

// Base path each role's dashboard tree is mounted under. Admin keeps the
// bare paths ("/", "/inventory/..."); Sub Admin reuses the same tree
// prefixed with "/subadmin" so both roles share NAV_ITEMS and every page.
export const ROLE_BASE_PATH = {
  [ROLE_KEYS.ADMIN]: '',
  [ROLE_KEYS.SUBADMIN]: '/subadmin',
}

export const NAV_ITEMS = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutGrid,
    roles: [ROLE_KEYS.ADMIN],
  },
  {
    label: 'Employee',
    path: '/employee',
    icon: Contact,
    roles: [ROLE_KEYS.ADMIN],
  },
  {
    label: 'Inventory',
    path: '/inventory',
    icon: ClipboardList,
    children: [
      { label: 'In-stock', path: '/inventory/in-stock', icon: Check },
      { label: 'Sold', path: '/inventory/sold', icon: DollarSign },
    ],
  },
  {
    label: 'Client',
    path: '/client',
    icon: User,
    children: [
      { label: 'Add Client', path: '/client/add', icon: UserPlus },
      { label: 'View Client', path: '/client/view', icon: Users },
    ],
  },
]

function isVisibleForRole(item, roleKey) {
  return !item.roles || item.roles.includes(roleKey)
}

export function getNavItems(basePath = '', roleKey) {
  return NAV_ITEMS.filter((item) => isVisibleForRole(item, roleKey)).map((item) => ({
    ...item,
    path: item.path === '/' ? basePath || '/' : `${basePath}${item.path}`,
    children: item.children?.map((child) => ({
      ...child,
      path: `${basePath}${child.path}`,
    })),
  }))
}

export function getPageTitle(pathname, basePath = '', roleKey) {
  const items = getNavItems(basePath, roleKey)
  for (const item of items) {
    if (item.path === pathname) return item.label
    const child = item.children?.find((c) => c.path === pathname)
    if (child) return child.label
  }
  return ''
}

// First route a role should land on — used for post-login redirects and
// for bouncing a role away from a page it isn't allowed to see.
export function getFirstRoutePath(basePath = '', roleKey) {
  const [first] = getNavItems(basePath, roleKey)
  if (!first) return basePath || '/'
  return first.children?.[0]?.path ?? first.path
}
