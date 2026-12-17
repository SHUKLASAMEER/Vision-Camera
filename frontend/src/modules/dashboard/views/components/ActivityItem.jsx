import { Avatar, Box, Chip, ListItem, Typography } from '@mui/material'
import LoginRoundedIcon from '@mui/icons-material/LoginRounded'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined'
import BadgeOutlinedIcon from '@mui/icons-material/BadgeOutlined'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

const CATEGORY_META = {
  auth: {
    label: 'Access',
    color: DASHBOARD_COLORS.paheejBlue,
    bg: DASHBOARD_COLORS.paheejBlueLight,
    Icon: LoginRoundedIcon,
  },
  inventory: {
    label: 'Inventory',
    color: DASHBOARD_COLORS.primaryOrange,
    bg: DASHBOARD_COLORS.softOrange,
    Icon: Inventory2OutlinedIcon,
  },
  client: {
    label: 'Client',
    color: '#059669',
    bg: DASHBOARD_COLORS.successBg,
    Icon: BusinessOutlinedIcon,
  },
  employee: {
    label: 'Team',
    color: '#7C3AED',
    bg: '#F5F3FF',
    Icon: BadgeOutlinedIcon,
  },
  other: {
    label: 'System',
    color: DASHBOARD_COLORS.slateText,
    bg: '#F1F5F9',
    Icon: NotificationsNoneRoundedIcon,
  },
}

function ActivityItem({ name, action, category = 'other', time }) {
  const meta = CATEGORY_META[category] ?? CATEGORY_META.other
  const Icon = meta.Icon

  return (
    <ListItem
      disableGutters
      sx={{
        px: 0,
        py: 1.5,
        display: 'flex',
        alignItems: 'center',
        gap: 1.75,
        borderBottom: `1px solid ${DASHBOARD_COLORS.border}`,
        '&:last-of-type': { borderBottom: 'none', pb: 0 },
      }}
    >
      <Avatar
        sx={{
          width: 38,
          height: 38,
          borderRadius: '11px',
          backgroundColor: meta.bg,
          color: meta.color,
        }}
      >
        <Icon sx={{ fontSize: 19 }} />
      </Avatar>

      <Box sx={{ minWidth: 0, flex: 1 }}>
        <Typography
          sx={{
            fontSize: '0.875rem',
            color: DASHBOARD_COLORS.slateText,
            lineHeight: 1.4,
          }}
        >
          <Box component="span" sx={{ fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
            {name}
          </Box>{' '}
          {action}
        </Typography>
        <Typography sx={{ mt: 0.25, fontSize: '0.75rem', color: DASHBOARD_COLORS.mutedText }}>
          {time}
        </Typography>
      </Box>

      <Chip
        label={meta.label}
        size="small"
        sx={{
          display: { xs: 'none', sm: 'inline-flex' },
          height: 24,
          fontSize: '0.7rem',
          backgroundColor: meta.bg,
          color: meta.color,
        }}
      />
    </ListItem>
  )
}

export default ActivityItem
