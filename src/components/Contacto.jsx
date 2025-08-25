
import React, { useState } from 'react';
import { Formik, Form } from 'formik';
import axios from 'axios';
import * as Yup from 'yup';
import MenuItem from '@mui/material/MenuItem';

import { Box, Container, Typography, TextField, Button, InputAdornment, FormControlLabel, Checkbox } from '@mui/material';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import WorkOutlineIcon from '@mui/icons-material/WorkOutline';

const motivos = [
  { value: 'consulta', label: 'Consulta', icon: <WorkOutlineIcon sx={{ color: '#1976d2' }} /> },
  { value: 'presupuesto', label: 'Presupuesto', icon: <WorkOutlineIcon sx={{ color: '#9c27b0' }} /> },
  { value: 'soporte', label: 'Soporte', icon: <WorkOutlineIcon sx={{ color: '#2e7d32' }} /> },
  { value: 'otro', label: 'Otro', icon: <WorkOutlineIcon sx={{ color: '#ff9800' }} /> },
];

const validationSchema = Yup.object({
  nombre: Yup.string().min(2, 'Mínimo 2 caracteres').required('El nombre es obligatorio'),
  email: Yup.string().email('Email inválido').required('El email es obligatorio'),
  wsp: Yup.string()
    .matches(/^\d{10,15}$/,'WhatsApp inválido')
    .required('El WhatsApp es obligatorio'),
  motivo: Yup.string().required('El motivo es obligatorio'),
  mensaje: Yup.string().min(10, 'El mensaje es muy corto').required('El mensaje es obligatorio'),
    noRobot: Yup.boolean().oneOf([true], 'Debes confirmar que no eres un robot'),
});

const Contacto = () => {
  const [msgEnviado, setMsgEnviado] = useState("");
  // Formatea el número de WhatsApp al formato internacional argentino
  const formatWsp = (wsp) => {
    if (!wsp) return '';
    let num = wsp.replace(/\D/g, ''); // solo dígitos
    if (/^549\d{10,}$/.test(num)) return num;
    if (/^54\d{10,}$/.test(num)) return '549' + num.slice(2);
    if (/^9\d{10,}$/.test(num)) return '54' + num;
    if (/^\d{10,11}$/.test(num)) return '549' + num;
    return num;
  };
  return (
    <Box sx={{ bgcolor: '#e3f2fd', py: 6, minHeight: '100vh' }}>
      <Container maxWidth="sm">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 2 }}>
          <ChatBubbleIcon sx={{ fontSize: 40, color: '#1976d2', mr: 1 }} />
          <Typography variant="h4" align="center" gutterBottom sx={{ color: '#1976d2', fontWeight: 'bold' }}>
            Contacto
          </Typography>
        </Box>
        <Formik
          initialValues={{ nombre: '', email: '', wsp: '', motivo: '', mensaje: '', noRobot: false }}
          validationSchema={validationSchema}
          onSubmit={async (values, { resetForm, setSubmitting }) => {
            try {
              await axios.post('https://darkred-mosquito-698008.hostingersite.com/backend/contacto.php', {
                nombre: values.nombre,
                email: values.email,
                wsp: formatWsp(values.wsp),
                motivo: values.motivo,
                mensaje: values.mensaje
              }, {
                headers: {
                  'Content-Type': 'application/json'
                }
              });
              setMsgEnviado('¡Mensaje enviado y guardado!');
              resetForm();
              setTimeout(() => setMsgEnviado(""), 4000);
            } catch (error) {
              setMsgEnviado('Error al enviar el mensaje.');
              setTimeout(() => setMsgEnviado(""), 4000);
            }
            setSubmitting(false);
          }}
        >
          {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
            <Form>
            <Box sx={{ bgcolor: 'white', p: 4, borderRadius: 3, boxShadow: 4 }}>
              <TextField
                fullWidth
                label="Nombre"
                name="nombre"
                margin="normal"
                value={values.nombre}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.nombre && Boolean(errors.nombre)}
                helperText={touched.nombre && errors.nombre}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                label="Email"
                name="email"
                margin="normal"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.email && Boolean(errors.email)}
                helperText={touched.email && errors.email}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="primary" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                label="WhatsApp"
                name="wsp"
                margin="normal"
                value={values.wsp}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.wsp && Boolean(errors.wsp)}
                helperText={touched.wsp && errors.wsp}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <WhatsAppIcon color="success" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                select
                fullWidth
                label="Motivo"
                name="motivo"
                margin="normal"
                value={values.motivo}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.motivo && Boolean(errors.motivo)}
                helperText={touched.motivo && errors.motivo}
              >
                {motivos.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      {option.icon}
                      <Typography sx={{ ml: 1 }}>{option.label}</Typography>
                    </Box>
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                fullWidth
                label="Mensaje"
                name="mensaje"
                margin="normal"
                multiline
                rows={4}
                value={values.mensaje}
                onChange={handleChange}
                onBlur={handleBlur}
                error={touched.mensaje && Boolean(errors.mensaje)}
                helperText={touched.mensaje && errors.mensaje}
              />
              <FormControlLabel
                control={
                  <Checkbox
                    name="noRobot"
                    color="primary"
                    checked={values.noRobot}
                    onChange={handleChange}
                    sx={{ '&.Mui-checked, &.MuiCheckbox-root': { boxShadow: 'none' }, '&:focus-visible': { outline: 'none' } }}
                  />
                }
                label="No soy un robot"
                sx={{ mt: 2, '& .MuiFormControlLabel-label': { borderBottom: 'none' } }}
              />
              {touched.noRobot && Boolean(errors.noRobot) && (
                <Typography color="error" variant="body2" sx={{ mb: 2 }}>
                  {errors.noRobot}
                </Typography>
              )}
              <Button type="submit" variant="contained" color="primary" sx={{ mt: 3, fontWeight: 'bold', fontSize: 18 }} fullWidth disabled={isSubmitting || !values.noRobot}>
                Enviar
              </Button>
              {msgEnviado && (
                <Box sx={{ mt: 2, textAlign: 'center' }}>
                  <Typography variant="body1" sx={{ color: msgEnviado.includes('Error') ? 'error.main' : 'success.main', fontWeight: 'bold', bgcolor: '#e3f2fd', borderRadius: 2, py: 1 }}>
                    {msgEnviado}
                  </Typography>
                </Box>
              )}
            </Box>
            </Form>
          )}
        </Formik>
      </Container>
    </Box>
  );
};

export default Contacto;
