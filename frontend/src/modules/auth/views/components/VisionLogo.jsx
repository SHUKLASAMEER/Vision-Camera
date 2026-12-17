import { Box } from '@mui/material'
import paheejLogo from '@/assets/images/paheej-logo.png'

function VisionLogo() {
  return (
    <Box
      component="img"
      src={paheejLogo}
      alt="Paheej Machinery"
      sx={{
        display: 'block',
        height: { xs: 44, sm: 50 },
        width: 'auto',
        maxWidth: '100%',
        objectFit: 'contain',
        userSelect: 'none',
      }}
    />
  )
}

export default VisionLogo
