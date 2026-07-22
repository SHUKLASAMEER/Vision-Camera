import {
  LayoutGrid,
  ClipboardList,
  Check,
  DollarSign,
  User,
  UserPlus,
  Users,
} from 'lucide-react'

// Base path each role's dashboard tree is mounted under. Admin keeps the
// bare paths ("/", "/inventory/..."); Sub Admin reuses the same tree
// prefixed with "/subadmin" so both roles share NAV_ITEMS and every page.
export const ROLE_BASE_PATH = {
  admin: '',
  subadmin: '/subadmin',
}

export const NAV_ITEMS = [
  {
    label: 'Dashboard',
    path: '/',
    icon: LayoutGrid,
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

export function getNavItems(basePath = '') {
  return NAV_ITEMS.map((item) => ({
    ...item,
    path: item.path === '/' ? basePath || '/' : `${basePath}${item.path}`,
    children: item.children?.map((child) => ({
      ...child,
      path: `${basePath}${child.path}`,
    })),
  }))
}

export function getPageTitle(pathname, basePath = '') {
  const items = getNavItems(basePath)
  for (const item of items) {
    if (item.path === pathname) return item.label
    const child = item.children?.find((c) => c.path === pathname)
    if (child) return child.label
  }
  return ''
}
