import {
  LayoutGrid,
  ClipboardList,
  Check,
  DollarSign,
  User,
  UserPlus,
  Users,
} from 'lucide-react'

export function getPageTitle(pathname) {
  for (const item of NAV_ITEMS) {
    if (item.path === pathname) return item.label
    const child = item.children?.find((c) => c.path === pathname)
    if (child) return child.label
  }
  return ''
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
