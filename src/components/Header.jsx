import React from 'react';
import { AppBar, Toolbar, Typography, Button } from '@mui/material';

const Header = () => (
  <AppBar position="static">
    <Toolbar>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Mi Sitio Web
      </Typography>
      <Button color="inherit">Servicios</Button>
      <Button color="inherit">Contacto</Button>
    </Toolbar>
  </AppBar>
);

export default Header;
