import React from 'react';
import { Box, Typography } from '@mui/material';

const Footer = () => (
  <Box sx={{ bgcolor: '#222', color: 'white', py: 3, textAlign: 'center' }}>
    <Typography variant="body2">&copy; {new Date().getFullYear()} Mi Sitio Web. Todos los derechos reservados.</Typography>
  </Box>
);

export default Footer;
