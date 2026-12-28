import { Box, Card, CardActionArea, CardContent, Typography } from '@mui/material'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import { DASHBOARD_COLORS } from '@/shared/theme/dashboardTheme'

function StatCard({
  label,
  value,
  subtitle,
  icon,
  accentColor = DASHBOARD_COLORS.paheejBlue,
  accentBg = DASHBOARD_COLORS.paheejBlueLight,
  onClick,
}) {
  const content = (
    <CardContent sx={{ p: { xs: 1.75, sm: 2.75 }, '&:last-child': { pb: { xs: 1.75, sm: 2.75 } } }}>
      <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 1.5 }}>
        <Box>
          <Typography
            sx={{
              fontSize: { xs: '0.66rem', sm: '0.73rem' },
              fontWeight: 700,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: DASHBOARD_COLORS.mutedText,
            }}
          >
            {label}
          </Typography>
          <Typography
            sx={{
              mt: 1,
              fontSize: { xs: '1.6rem', sm: '2rem' },
              fontWeight: 700,
              letterSpacing: '-0.03em',
              color: DASHBOARD_COLORS.charcoal,
              lineHeight: 1.1,
            }}
          >
            {value}
          </Typography>
        </Box>

        {icon && (
          <Box
            sx={{
              width: { xs: 36, sm: 44 },
              height: { xs: 36, sm: 44 },
              borderRadius: '12px',
              backgroundColor: accentBg,
              color: accentColor,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {icon}
          </Box>
        )}
      </Box>

      {subtitle && (
        <Box
          sx={{
            mt: 2,
            pt: 1.5,
            borderTop: `1px solid ${DASHBOARD_COLORS.border}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <Typography sx={{ fontSize: '0.78rem', fontWeight: 500, color: DASHBOARD_COLORS.slateText }}>
            {subtitle}
          </Typography>
          {onClick && (
            <ArrowForwardRoundedIcon sx={{ fontSize: 16, color: accentColor }} />
          )}
        </Box>
      )}
    </CardContent>
  )

  return (
    <Card
      sx={{
        height: '100%',
        transition: 'transform 0.18s ease, box-shadow 0.2s ease, border-color 0.2s ease',
        '&:hover': onClick
          ? {
              transform: 'translateY(-2px)',
              borderColor: '#CBD5E1',
              boxShadow: '0 12px 26px -14px rgba(15, 23, 42, 0.16)',
            }
          : undefined,
      }}
    >
      {onClick ? (
        <CardActionArea onClick={onClick} sx={{ height: '100%', alignItems: 'stretch' }}>
          {content}
        </CardActionArea>
      ) : (
        content
      )}
    </Card>
  )
}

export default StatCard
