import Header from '../components/Header';
import Hero from '../components/Hero';
import Servicios from '../components/Servicios';
import Contacto from '../components/Contacto';
import Footer from '../components/Footer';
import { Box } from '@mui/material';

const MainPage = () => (
  <Box>
    <Header />
    <Hero />
    <Servicios />
    <Contacto />
    <Footer />
  </Box>
);

export default MainPage;
