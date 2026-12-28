import { useNavigate } from 'react-router-dom'
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  Grid,
  IconButton,
  InputAdornment,
  LinearProgress,
  List,
  Skeleton,
  Stack,
  TextField,
  Tooltip,
  Typography,
} from '@mui/material'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import PointOfSaleRoundedIcon from '@mui/icons-material/PointOfSaleRounded'
import BusinessOutlinedIcon from '@mui/icons-material/BusinessOutlined'
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded'
import RefreshRoundedIcon from '@mui/icons-material/RefreshRounded'
import PersonAddAlt1RoundedIcon from '@mui/icons-material/PersonAddAlt1Rounded'
import SearchRoundedIcon from '@mui/icons-material/SearchRounded'
import CheckCircleOutlineRoundedIcon from '@mui/icons-material/CheckCircleOutlineRounded'
import BuildCircleOutlinedIcon from '@mui/icons-material/BuildCircleOutlined'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import ChevronLeftRoundedIcon from '@mui/icons-material/ChevronLeftRounded'
import ChevronRightRoundedIcon from '@mui/icons-material/ChevronRightRounded'
import StatCard from '@/shared/components/StatCard'
import ActivityItem from '@/modules/dashboard/views/components/ActivityItem'
import { useDashboardPresenter } from '@/modules/dashboard/presenters/useDashboardPresenter'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

const ACTIVITY_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'auth', label: 'Access' },
  { id: 'inventory', label: 'Inventory' },
  { id: 'client', label: 'Clients' },
]

const STAT_VISUALS = {
  availableStock: {
    icon: <Inventory2OutlinedIcon sx={{ fontSize: 22 }} />,
    accentColor: DASHBOARD_COLORS.primaryOrange,
    accentBg: DASHBOARD_COLORS.softOrange,
    path: '/inventory/in-stock',
    subtitle: 'View in-stock components',
  },
  sold: {
    icon: <PointOfSaleRoundedIcon sx={{ fontSize: 22 }} />,
    accentColor: DASHBOARD_COLORS.paheejBlue,
    accentBg: DASHBOARD_COLORS.paheejBlueLight,
    path: '/inventory/sold',
    subtitle: 'Inspect sold records',
  },
  totalClients: {
    icon: <BusinessOutlinedIcon sx={{ fontSize: 22 }} />,
    accentColor: '#059669',
    accentBg: DASHBOARD_COLORS.successBg,
    path: '/client/view',
    subtitle: 'Open client directory',
  },
}

function DashboardView() {
  const navigate = useNavigate()
  const {
    greeting,
    stats,
    activities,
    totalActivitiesCount,
    filteredActivitiesCount,
    activityPage,
    activityPageCount,
    activityRangeStart,
    activityRangeEnd,
    goToPrevActivityPage,
    goToNextActivityPage,
    inventoryInsights,
    deploymentInsights,
    loading,
    refreshing,
    error,
    showingAll,
    activityQuery,
    activityCategory,
    lastUpdated,
    setActivityQuery,
    setActivityCategory,
    toggleViewAll,
    refresh,
  } = useDashboardPresenter()

  return (
    <Box>
      {/* Header & Quick Actions */}
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, flexWrap: 'wrap' }}>
            <Typography
              component="h1"
              sx={{
                fontSize: { xs: '1.45rem', sm: '1.7rem' },
                fontWeight: 700,
                letterSpacing: '-0.025em',
                color: DASHBOARD_COLORS.charcoal,
              }}
            >
              {greeting.period}, {greeting.name}!
            </Typography>
            {lastUpdated && (
              <Chip
                size="small"
                label={`Synced ${lastUpdated}`}
                sx={{
                  height: 24,
                  fontSize: '0.72rem',
                  backgroundColor: DASHBOARD_COLORS.successBg,
                  color: '#047857',
                }}
              />
            )}
          </Box>
          <Typography sx={{ mt: 0.4, fontSize: '0.875rem', color: DASHBOARD_COLORS.mutedText }}>
            {greeting.date} · Paheej Mould Protector Operations Overview
          </Typography>
        </Box>

        <Stack direction="row" spacing={1.25} useFlexGap sx={{ flexWrap: 'wrap' }}>
          <Tooltip title="Refresh dashboard data">
            <span>
              <IconButton
                onClick={refresh}
                disabled={loading || refreshing}
                aria-label="Refresh dashboard"
                sx={{
                  width: 40,
                  height: 40,
                  borderRadius: '10px',
                  border: `1px solid ${DASHBOARD_COLORS.border}`,
                  backgroundColor: DASHBOARD_COLORS.surface,
                }}
              >
                <RefreshRoundedIcon
                  sx={{
                    fontSize: 20,
                    animation: refreshing ? 'spin 0.9s linear infinite' : 'none',
                    '@keyframes spin': {
                      '0%': { transform: 'rotate(0deg)' },
                      '100%': { transform: 'rotate(360deg)' },
                    },
                  }}
                />
              </IconButton>
            </span>
          </Tooltip>

          <Button
            variant="outlined"
            color="secondary"
            startIcon={<PersonAddAlt1RoundedIcon sx={{ fontSize: 18 }} />}
            onClick={() => navigate('/client/add')}
          >
            Add Client
          </Button>

          <Button
            variant="contained"
            disableElevation
            startIcon={<Inventory2OutlinedIcon sx={{ fontSize: 18 }} />}
            onClick={() => navigate('/inventory/in-stock')}
            sx={{
              background: `linear-gradient(135deg, ${DASHBOARD_COLORS.primaryOrange} 0%, ${DASHBOARD_COLORS.warmOrange} 100%)`,
              boxShadow: '0 8px 18px -6px rgba(249, 115, 22, 0.45)',
            }}
          >
            Manage Stock
          </Button>
        </Stack>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mt: 2.5, borderRadius: '12px' }}>
          {error}
        </Alert>
      )}

      {/* KPI Summary Cards */}
      <Grid container spacing={{ xs: 1.5, sm: 2.5 }} sx={{ mt: 2.5 }}>
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <Grid key={index} size={{ xs: 6, lg: 3 }}>
              <Skeleton variant="rounded" height={142} sx={{ borderRadius: '16px' }} />
            </Grid>
          ))
        ) : (
          <>
            {stats.map((stat) => {
              const visual = STAT_VISUALS[stat.key] ?? {}
              return (
                <Grid key={stat.key ?? stat.label} size={{ xs: 6, lg: 3 }}>
                  <StatCard
                    label={stat.label}
                    value={stat.value}
                    subtitle={visual.subtitle}
                    icon={visual.icon}
                    accentColor={visual.accentColor}
                    accentBg={visual.accentBg}
                    onClick={visual.path ? () => navigate(visual.path) : undefined}
                  />
                </Grid>
              )
            })}

            <Grid size={{ xs: 6, lg: 3 }}>
              <StatCard
                label="LOW STOCK ALERTS"
                value={inventoryInsights.lowStockCount}
                subtitle={
                  inventoryInsights.lowStockCount > 0
                    ? 'Items with ≤ 3 units left'
                    : 'All parts well stocked'
                }
                icon={<WarningAmberRoundedIcon sx={{ fontSize: 22 }} />}
                accentColor={
                  inventoryInsights.lowStockCount > 0 ? '#D97706' : '#059669'
                }
                accentBg={
                  inventoryInsights.lowStockCount > 0
                    ? DASHBOARD_COLORS.warningBg
                    : DASHBOARD_COLORS.successBg
                }
                onClick={() => navigate('/inventory/in-stock')}
              />
            </Grid>
          </>
        )}
      </Grid>

      {/* Insights Row: Stock Distribution + Client Deployments */}
      <Grid container spacing={2.5} sx={{ mt: 2.5 }}>
        {/* Inventory Health */}
        <Grid size={{ xs: 12, lg: 7 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
                    Inventory Breakdown
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: DASHBOARD_COLORS.mutedText }}>
                    {inventoryInsights.totalSkus} part lines · {inventoryInsights.totalUnits.toLocaleString()} total units in warehouse
                  </Typography>
                </Box>
                <Button
                  size="small"
                  sx={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                  endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                  onClick={() => navigate('/inventory/in-stock')}
                >
                  In-Stock
                </Button>
              </Box>

              {loading ? (
                <Stack spacing={1.5} sx={{ mt: 2.5 }}>
                  <Skeleton variant="rounded" height={34} />
                  <Skeleton variant="rounded" height={34} />
                  <Skeleton variant="rounded" height={34} />
                </Stack>
              ) : inventoryInsights.topItems.length === 0 ? (
                <Typography sx={{ py: 4, textAlign: 'center', fontSize: '0.875rem', color: DASHBOARD_COLORS.mutedText }}>
                  No in-stock items recorded yet.
                </Typography>
              ) : (
                <Stack spacing={2} sx={{ mt: 2.5 }}>
                  {inventoryInsights.topItems.map((item) => (
                    <Box key={item.id}>
                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          mb: 0.65,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 0 }}>
                          <Typography
                            noWrap
                            sx={{ fontSize: '0.84rem', fontWeight: 600, color: DASHBOARD_COLORS.charcoal }}
                          >
                            {item.partName}
                          </Typography>
                          {item.partCode && (
                            <Typography sx={{ fontSize: '0.72rem', color: DASHBOARD_COLORS.mutedText }}>
                              ({item.partCode})
                            </Typography>
                          )}
                        </Box>
                        <Chip
                          size="small"
                          label={`${item.qty} unit${item.qty === 1 ? '' : 's'}`}
                          sx={{
                            height: 22,
                            fontSize: '0.72rem',
                            backgroundColor: item.isLow
                              ? DASHBOARD_COLORS.warningBg
                              : DASHBOARD_COLORS.canvas,
                            color: item.isLow ? '#B45309' : DASHBOARD_COLORS.slateText,
                          }}
                        />
                      </Box>
                      <LinearProgress
                        variant="determinate"
                        value={item.percentOfPeak}
                        sx={{
                          height: 7,
                          borderRadius: 999,
                          backgroundColor: '#F1F5F9',
                          '& .MuiLinearProgress-bar': {
                            borderRadius: 999,
                            backgroundColor: item.isLow
                              ? DASHBOARD_COLORS.warning
                              : DASHBOARD_COLORS.paheejBlue,
                          },
                        }}
                      />
                    </Box>
                  ))}
                </Stack>
              )}

              {/* Low Stock Watchlist */}
              {!loading && inventoryInsights.lowStockItems.length > 0 && (
                <Box
                  sx={{
                    mt: 2.75,
                    p: 1.75,
                    borderRadius: '12px',
                    backgroundColor: DASHBOARD_COLORS.warningBg,
                    border: '1px solid #FDE68A',
                  }}
                >
                  <Typography
                    sx={{
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      color: '#92400E',
                      mb: 1,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.75,
                    }}
                  >
                    <WarningAmberRoundedIcon sx={{ fontSize: 16 }} />
                    Low Stock Watchlist (≤ 3 units)
                  </Typography>
                  <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap' }}>
                    {inventoryInsights.lowStockItems.map((item) => (
                      <Chip
                        key={item.id}
                        size="small"
                        label={`${item.partName}: ${item.qty}`}
                        onClick={() => navigate('/inventory/in-stock')}
                        sx={{
                          backgroundColor: '#FFFFFF',
                          color: '#92400E',
                          border: '1px solid #FCD34D',
                          fontSize: '0.74rem',
                        }}
                      />
                    ))}
                  </Stack>
                </Box>
              )}
            </CardContent>
          </Card>
        </Grid>

        {/* Client Deployments & Hardware Condition */}
        <Grid size={{ xs: 12, lg: 5 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Box>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
                    Client Deployments
                  </Typography>
                  <Typography sx={{ fontSize: '0.8rem', color: DASHBOARD_COLORS.mutedText }}>
                    Assigned mould protector kits & unit health
                  </Typography>
                </Box>
                <Button
                  size="small"
                  sx={{ flexShrink: 0, whiteSpace: 'nowrap' }}
                  endIcon={<ArrowForwardRoundedIcon sx={{ fontSize: 16 }} />}
                  onClick={() => navigate('/client/view')}
                >
                  Clients
                </Button>
              </Box>

              {/* Sold Hardware Condition Summary */}
              {!loading && (
                <Grid container spacing={1.5} sx={{ mt: 2 }}>
                  <Grid size={6}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: '12px',
                        backgroundColor: DASHBOARD_COLORS.successBg,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.25,
                      }}
                    >
                      <CheckCircleOutlineRoundedIcon sx={{ fontSize: 22, color: '#059669' }} />
                      <Box>
                        <Typography sx={{ fontSize: '1.15rem', fontWeight: 700, color: '#065F46', lineHeight: 1.1 }}>
                          {deploymentInsights.goodUnits}
                        </Typography>
                        <Typography sx={{ fontSize: '0.72rem', fontWeight: 600, color: '#047857' }}>
                          Good Condition
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  <Grid size={6}>
                    <Box
                      sx={{
                        p: 1.5,
                        borderRadius: '12px',
                        backgroundColor:
                          deploymentInsights.attentionUnits > 0
                            ? DASHBOARD_COLORS.dangerBg
                            : DASHBOARD_COLORS.canvas,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 1.25,
                      }}
                    >
                      <BuildCircleOutlinedIcon
                        sx={{
                          fontSize: 22,
                          color:
                            deploymentInsights.attentionUnits > 0
                              ? DASHBOARD_COLORS.danger
                              : DASHBOARD_COLORS.mutedText,
                        }}
                      />
                      <Box>
                        <Typography
                          sx={{
                            fontSize: '1.15rem',
                            fontWeight: 700,
                            color:
                              deploymentInsights.attentionUnits > 0
                                ? '#991B1B'
                                : DASHBOARD_COLORS.charcoal,
                            lineHeight: 1.1,
                          }}
                        >
                          {deploymentInsights.attentionUnits}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: '0.72rem',
                            fontWeight: 600,
                            color:
                              deploymentInsights.attentionUnits > 0
                                ? '#B91C1C'
                                : DASHBOARD_COLORS.mutedText,
                          }}
                        >
                          Needs Attention
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                </Grid>
              )}

              <Divider sx={{ my: 2.25 }} />

              {loading ? (
                <Stack spacing={1.5}>
                  <Skeleton variant="rounded" height={68} />
                  <Skeleton variant="rounded" height={68} />
                </Stack>
              ) : deploymentInsights.clientSummaries.length === 0 ? (
                <Box sx={{ py: 3, textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '0.875rem', color: DASHBOARD_COLORS.mutedText }}>
                    No clients onboarded yet.
                  </Typography>
                  <Button
                    size="small"
                    sx={{ mt: 1 }}
                    onClick={() => navigate('/client/add')}
                  >
                    Add your first client
                  </Button>
                </Box>
              ) : (
                <Stack spacing={1.25}>
                  {deploymentInsights.clientSummaries.map((client) => (
                    <Box
                      key={client.id}
                      onClick={() => navigate('/client/view')}
                      sx={{
                        p: 1.6,
                        borderRadius: '12px',
                        border: `1px solid ${DASHBOARD_COLORS.border}`,
                        backgroundColor: DASHBOARD_COLORS.canvas,
                        cursor: 'pointer',
                        transition: 'border-color 0.15s ease, background-color 0.15s ease',
                        '&:hover': {
                          borderColor: '#CBD5E1',
                          backgroundColor: '#FFFFFF',
                        },
                      }}
                    >
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                        <Typography
                          noWrap
                          sx={{ fontSize: '0.875rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}
                        >
                          {client.companyName}
                        </Typography>
                        <Chip
                          size="small"
                          label={`${client.totalDevices} devices`}
                          sx={{
                            height: 22,
                            fontSize: '0.72rem',
                            backgroundColor: DASHBOARD_COLORS.paheejBlueLight,
                            color: DASHBOARD_COLORS.paheejBlue,
                          }}
                        />
                      </Box>
                      <Typography sx={{ mt: 0.4, fontSize: '0.775rem', color: DASHBOARD_COLORS.slateText }}>
                        Contact: {client.clientName} · Assigned to {client.assignTo}
                      </Typography>
                      {client.location && (
                        <Typography noWrap sx={{ mt: 0.2, fontSize: '0.72rem', color: DASHBOARD_COLORS.mutedText }}>
                          {client.location}
                        </Typography>
                      )}
                    </Box>
                  ))}
                </Stack>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Filterable Recent Activities Feed */}
      <Card sx={{ mt: 2.5 }}>
        <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
          <Box
            sx={{
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              alignItems: { xs: 'flex-start', md: 'center' },
              justifyContent: 'space-between',
              gap: 2,
            }}
          >
            <Box>
              <Typography sx={{ fontSize: '1rem', fontWeight: 700, color: DASHBOARD_COLORS.charcoal }}>
                Recent Activities
              </Typography>
              <Typography sx={{ fontSize: '0.8rem', color: DASHBOARD_COLORS.mutedText }}>
                Showing {activityRangeStart}–{activityRangeEnd} of {filteredActivitiesCount} recent events
              </Typography>
            </Box>

            <Stack
              direction={{ xs: 'column', sm: 'row' }}
              spacing={1.25}
              alignItems={{ xs: 'stretch', sm: 'center' }}
              sx={{ width: { xs: '100%', md: 'auto' } }}
            >
              <TextField
                size="small"
                placeholder="Filter activities..."
                value={activityQuery}
                onChange={(event) => setActivityQuery(event.target.value)}
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchRoundedIcon sx={{ fontSize: 18, color: '#94A3B8' }} />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={{ minWidth: { sm: 220 } }}
              />

              <Stack direction="row" spacing={0.75} flexWrap="wrap" useFlexGap>
                {ACTIVITY_FILTERS.map((filter) => {
                  const selected = activityCategory === filter.id
                  return (
                    <Chip
                      key={filter.id}
                      label={filter.label}
                      size="small"
                      clickable
                      onClick={() => setActivityCategory(filter.id)}
                      sx={{
                        height: 28,
                        fontSize: '0.75rem',
                        backgroundColor: selected
                          ? DASHBOARD_COLORS.softOrange
                          : DASHBOARD_COLORS.canvas,
                        color: selected
                          ? DASHBOARD_COLORS.primaryOrange
                          : DASHBOARD_COLORS.slateText,
                        border: selected
                          ? `1px solid ${DASHBOARD_COLORS.warmOrange}`
                          : `1px solid ${DASHBOARD_COLORS.border}`,
                      }}
                    />
                  )
                })}
              </Stack>

              <Button
                size="small"
                onClick={toggleViewAll}
                sx={{ alignSelf: { xs: 'flex-end', sm: 'center' } }}
              >
                {showingAll ? 'Show Less' : 'View All'}
              </Button>
            </Stack>
          </Box>

          <Box sx={{ mt: 1.5 }}>
            {loading ? (
              <Stack spacing={1.25} sx={{ py: 2 }}>
                <Skeleton variant="rounded" height={48} />
                <Skeleton variant="rounded" height={48} />
              </Stack>
            ) : activities.length === 0 ? (
              <Typography
                sx={{
                  py: 4,
                  textAlign: 'center',
                  fontSize: '0.875rem',
                  color: DASHBOARD_COLORS.mutedText,
                }}
              >
                {totalActivitiesCount > 0
                  ? 'No activities match the current filter.'
                  : 'No recent activity yet.'}
              </Typography>
            ) : (
              <List disablePadding>
                {activities.map((activity) => (
                  <ActivityItem key={activity.id} {...activity} />
                ))}
              </List>
            )}

            {!loading && activityPageCount > 1 && (
              <Box
                sx={{
                  mt: 2,
                  pt: 2,
                  borderTop: `1px solid ${DASHBOARD_COLORS.border}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 1.5,
                }}
              >
                <Button
                  size="small"
                  variant="outlined"
                  color="secondary"
                  startIcon={<ChevronLeftRoundedIcon sx={{ fontSize: 18 }} />}
                  disabled={activityPage <= 1}
                  onClick={goToPrevActivityPage}
                >
                  Previous
                </Button>

                <Typography
                  sx={{
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    color: DASHBOARD_COLORS.slateText,
                    whiteSpace: 'nowrap',
                  }}
                >
                  Page {activityPage} of {activityPageCount}
                </Typography>

                <Button
                  size="small"
                  variant="outlined"
                  color="secondary"
                  endIcon={<ChevronRightRoundedIcon sx={{ fontSize: 18 }} />}
                  disabled={activityPage >= activityPageCount}
                  onClick={goToNextActivityPage}
                >
                  Next
                </Button>
              </Box>
            )}
          </Box>
        </CardContent>
      </Card>
    </Box>
  )
}

export default DashboardView
