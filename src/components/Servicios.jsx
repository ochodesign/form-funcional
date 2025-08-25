import React from 'react';
import { Container, Typography, Grid, Box } from '@mui/material';

const Servicios = () => (
  <Container sx={{ py: 6 }}>
    <Typography variant="h4" align="center" gutterBottom>Servicios</Typography>
    <Grid container spacing={4} justifyContent="center">
      <Grid item xs={12} md={4}>
        <Box sx={{ p: 3, boxShadow: 2, borderRadius: 2, bgcolor: 'white' }}>
          <Typography variant="h6">Desarrollo Web</Typography>
          <Typography>Creación de sitios web modernos y funcionales.</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={4}>
        <Box sx={{ p: 3, boxShadow: 2, borderRadius: 2, bgcolor: 'white' }}>
          <Typography variant="h6">Consultoría</Typography>
          <Typography>Asesoría tecnológica para tu empresa.</Typography>
        </Box>
      </Grid>
      <Grid item xs={12} md={4}>
        <Box sx={{ p: 3, boxShadow: 2, borderRadius: 2, bgcolor: 'white' }}>
          <Typography variant="h6">Soporte</Typography>
          <Typography>Solución de problemas y mantenimiento.</Typography>
        </Box>
      </Grid>
    </Grid>
  </Container>
);

export default Servicios;
