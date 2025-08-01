import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import LockResetIcon from '@mui/icons-material/LockReset';
import api from '../../api/apiService';

const DocentesUsuariosManager = () => {
  const [docentes, setDocentes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedDocente, setSelectedDocente] = useState(null);
  const [password, setPassword] = useState('');
  const [dialogType, setDialogType] = useState('create'); // 'create' o 'reset'
  const [successMessage, setSuccessMessage] = useState(null);

  useEffect(() => {
    fetchDocentesConUsuarios();
  }, []);

  const fetchDocentesConUsuarios = async () => {
    try {
      setLoading(true);
      const response = await api.get('/docentes-usuarios');
      if (response.data.success) {
        setDocentes(response.data.data);
      } else {
        setError('Error al cargar datos');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Error al cargar datos');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = (docente) => {
    setSelectedDocente(docente);
    setPassword('');
    setDialogType('create');
    setOpenDialog(true);
  };

  const handleResetPassword = (docente) => {
    setSelectedDocente(docente);
    setPassword('');
    setDialogType('reset');
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  const handleSubmit = async () => {
    try {
      if (dialogType === 'create') {
        await api.post('/docentes-usuarios', {
          docente_id: selectedDocente.id,
          password
        });
        setSuccessMessage(`Cuenta creada correctamente para ${selectedDocente.nombre}`);
      } else {
        await api.post(`/docentes-usuarios/${selectedDocente.id}/reset-password`, {
          password
        });
        setSuccessMessage(`Contraseña actualizada para ${selectedDocente.nombre}`);
      }
      
      handleCloseDialog();
      fetchDocentesConUsuarios();
      
      // Auto-dismiss success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage(null);
      }, 5000);
    } catch (err) {
      setError(err.response?.data?.message || 'Error en la operación');
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <Typography>Cargando datos...</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Gestión de Usuarios para Docentes
      </Typography>
      
      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      
      {successMessage && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {successMessage}
        </Alert>
      )}
      
      <Paper elevation={2} sx={{ mb: 3, p: 2 }}>
        <Typography variant="body1" paragraph>
          En esta sección puede gestionar las cuentas de usuario para los docentes registrados en el sistema. 
          Los docentes necesitan cuentas de usuario para acceder a la plataforma.
        </Typography>
      </Paper>
      
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell>Nombre</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>Grado académico</TableCell>
              <TableCell>Especialidad</TableCell>
              <TableCell>Estado de Cuenta</TableCell>
              <TableCell>Último acceso</TableCell>
              <TableCell>Acciones</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {docentes.map((docente) => (
              <TableRow key={docente.id} hover>
                <TableCell>{docente.nombre}</TableCell>
                <TableCell>{docente.email}</TableCell>
                <TableCell>{docente.grado_academico}</TableCell>
                <TableCell>{docente.especialidad}</TableCell>
                <TableCell>
                  {docente.usuario_id ? (
                    <Chip 
                      label={docente.activo ? "Activo" : "Inactivo"} 
                      color={docente.activo ? "success" : "error"} 
                      size="small"
                    />
                  ) : (
                    <Chip label="Sin cuenta" color="warning" size="small" />
                  )}
                </TableCell>
                <TableCell>
                  {docente.ultimo_login ? new Date(docente.ultimo_login).toLocaleString() : 'Nunca'}
                </TableCell>
                <TableCell>
                  {docente.usuario_id ? (
                    <Tooltip title="Restablecer contraseña">
                      <IconButton 
                        color="primary" 
                        size="small"
                        onClick={() => handleResetPassword(docente)}
                      >
                        <LockResetIcon />
                      </IconButton>
                    </Tooltip>
                  ) : (
                    <Tooltip title="Crear cuenta de usuario">
                      <IconButton 
                        color="success" 
                        size="small"
                        onClick={() => handleCreateUser(docente)}
                      >
                        <PersonAddIcon />
                      </IconButton>
                    </Tooltip>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      
      <Dialog open={openDialog} onClose={handleCloseDialog}>
        <DialogTitle>
          {dialogType === 'create' 
            ? 'Crear cuenta para docente' 
            : 'Restablecer contraseña'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            {selectedDocente && (
              <Typography variant="body1" gutterBottom>
                Docente: <strong>{selectedDocente.nombre}</strong>
              </Typography>
            )}
            <TextField
              label="Nueva contraseña"
              type="password"
              fullWidth
              margin="normal"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoFocus
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancelar</Button>
          <Button 
            onClick={handleSubmit} 
            variant="contained" 
            color="primary"
            disabled={!password}
          >
            {dialogType === 'create' ? 'Crear cuenta' : 'Actualizar contraseña'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default DocentesUsuariosManager;
