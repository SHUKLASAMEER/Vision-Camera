import { useState } from 'react'
import {
  Badge,
  Box,
  Button,
  CircularProgress,
  Divider,
  IconButton,
  List,
  ListItemButton,
  Popover,
  Tooltip,
  Typography,
} from '@mui/material'
import NotificationsNoneRoundedIcon from '@mui/icons-material/NotificationsNoneRounded'
import NotificationsOffOutlinedIcon from '@mui/icons-material/NotificationsOffOutlined'
import DoneAllRoundedIcon from '@mui/icons-material/DoneAllRounded'
import DeleteSweepOutlinedIcon from '@mui/icons-material/DeleteSweepOutlined'
import { useNotificationsPresenter } from '@/shared/presenters/useNotificationsPresenter'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

function NotificationBell() {
  const { notifications, unreadCount, loading, markAsRead, markAllAsRead, clearAll } =
    useNotificationsPresenter()
  const [anchorEl, setAnchorEl] = useState(null)
  const open = Boolean(anchorEl)

  return (
    <>
      <Tooltip title="Notifications">
        <IconButton
          onClick={(event) => setAnchorEl(event.currentTarget)}
          aria-label="Notifications"
          sx={{
            width: 40,
            height: 40,
            borderRadius: '11px',
            border: `1px solid ${DASHBOARD_COLORS.border}`,
            backgroundColor: DASHBOARD_COLORS.surface,
            color: DASHBOARD_COLORS.slateText,
            '&:hover': {
              backgroundColor: DASHBOARD_COLORS.canvas,
              color: DASHBOARD_COLORS.charcoal,
            },
          }}
        >
          <Badge
            badgeContent={unreadCount}
            color="primary"
            max={99}
            sx={{
              '& .MuiBadge-badge': {
                fontSize: '0.65rem',
                fontWeight: 700,
                minWidth: 17,
                height: 17,
              },
            }}
          >
            <NotificationsNoneRoundedIcon sx={{ fontSize: 21 }} />
          </Badge>
        </IconButton>
      </Tooltip>

      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={() => setAnchorEl(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{
          paper: {
            sx: {
              mt: 1.25,
              width: 360,
              maxWidth: 'calc(100vw - 24px)',
              borderRadius: '14px',
              border: `1px solid ${DASHBOARD_COLORS.border}`,
              boxShadow: '0 20px 40px -15px rgba(15, 23, 42, 0.16)',
            },
          },
        }}
      >
        <Box
          sx={{
            px: 2,
            py: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
              Notifications
            </Typography>
            {unreadCount > 0 && (
              <Box
                component="span"
                sx={{
                  px: 0.85,
                  py: 0.15,
                  borderRadius: '999px',
                  fontSize: '0.68rem',
                  fontWeight: 700,
                  backgroundColor: DASHBOARD_COLORS.softOrange,
                  color: DASHBOARD_COLORS.primaryOrange,
                }}
              >
                {unreadCount} new
              </Box>
            )}
          </Box>

          {notifications.length > 0 && (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Button
                size="small"
                startIcon={<DoneAllRoundedIcon sx={{ fontSize: 14 }} />}
                onClick={markAllAsRead}
                sx={{ fontSize: '0.72rem', px: 1, minWidth: 'auto' }}
              >
                Read all
              </Button>
              <Button
                size="small"
                color="inherit"
                startIcon={<DeleteSweepOutlinedIcon sx={{ fontSize: 14 }} />}
                onClick={clearAll}
                sx={{
                  fontSize: '0.72rem',
                  px: 1,
                  minWidth: 'auto',
                  color: DASHBOARD_COLORS.mutedText,
                  '&:hover': { color: DASHBOARD_COLORS.danger },
                }}
              >
                Clear
              </Button>
            </Box>
          )}
        </Box>

        <Divider />

        <Box sx={{ maxHeight: 340, overflowY: 'auto' }}>
          {loading ? (
            <Box sx={{ py: 5, display: 'flex', justifyContent: 'center' }}>
              <CircularProgress size={22} />
            </Box>
          ) : notifications.length === 0 ? (
            <Box sx={{ py: 5, px: 3, textAlign: 'center' }}>
              <NotificationsOffOutlinedIcon sx={{ fontSize: 30, color: '#CBD5E1' }} />
              <Typography sx={{ mt: 1, fontSize: '0.875rem', fontWeight: 600, color: DASHBOARD_COLORS.slateText }}>
                All caught up
              </Typography>
              <Typography sx={{ mt: 0.35, fontSize: '0.775rem', color: DASHBOARD_COLORS.mutedText }}>
                There are no notifications right now.
              </Typography>
            </Box>
          ) : (
            <List disablePadding>
              {notifications.map((notification) => (
                <ListItemButton
                  key={notification.id}
                  onClick={() => !notification.read && markAsRead(notification.id)}
                  sx={{
                    alignItems: 'flex-start',
                    gap: 1.25,
                    px: 2,
                    py: 1.35,
                    borderBottom: `1px solid ${DASHBOARD_COLORS.border}`,
                    backgroundColor: notification.read
                      ? 'transparent'
                      : 'rgba(249, 115, 22, 0.05)',
                    '&:last-of-type': { borderBottom: 'none' },
                  }}
                >
                  <Box
                    sx={{
                      mt: 0.75,
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      flexShrink: 0,
                      backgroundColor: notification.read
                        ? 'transparent'
                        : DASHBOARD_COLORS.primaryOrange,
                    }}
                  />
                  <Box sx={{ minWidth: 0, flex: 1 }}>
                    <Typography
                      sx={{
                        fontSize: '0.84rem',
                        fontWeight: 600,
                        color: DASHBOARD_COLORS.charcoal,
                        lineHeight: 1.3,
                      }}
                    >
                      {notification.title}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.25,
                        fontSize: '0.775rem',
                        color: DASHBOARD_COLORS.slateText,
                        lineHeight: 1.45,
                      }}
                    >
                      {notification.message}
                    </Typography>
                    <Typography
                      sx={{
                        mt: 0.45,
                        fontSize: '0.7rem',
                        color: DASHBOARD_COLORS.mutedText,
                      }}
                    >
                      {notification.time}
                    </Typography>
                  </Box>
                </ListItemButton>
              ))}
            </List>
          )}
        </Box>
      </Popover>
    </>
  )
}

export default NotificationBell
