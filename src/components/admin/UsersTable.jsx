import React from 'react';
import { 
  Box, Button, Alert, TableContainer, Table, 
  TableHead, TableBody, TableRow, TableCell, 
  Paper, IconButton, Chip, Tooltip 
} from '@mui/material';
import { 
  Add, Edit, Delete, CheckCircle, Cancel 
} from '@mui/icons-material';

const UsersTable = ({ users, onCreateUser, onEditUser, onDeleteUser }) => {
  return (
    <Box>
      <Button 
        variant="contained" 
        startIcon={<Add />} 
        onClick={onCreateUser}
        sx={{ mb: 2 }}
      >
        Crear Usuario
      </Button>
      
      {users.length === 0 ? (
        <Alert severity="info">No hay usuarios registrados</Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell>ID</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Rol</TableCell>
                <TableCell>Estado</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id} hover>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.nombre}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Chip 
                      size="small"
                      label={user.rol.charAt(0).toUpperCase() + user.rol.slice(1)} 
                      color={user.rol === 'administrador' ? 'primary' : 'info'} 
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell>
                    {user.activo ? 
                      <Chip icon={<CheckCircle fontSize="small" />} size="small" label="Activo" color="success" /> : 
                      <Chip icon={<Cancel fontSize="small" />} size="small" label="Inactivo" color="error" />
                    }
                  </TableCell>
                  <TableCell>
                    <IconButton size="small" color="primary" onClick={() => onEditUser(user.id)}>
                      <Edit />
                    </IconButton>
                    <IconButton 
                      size="small"
                      color="error"
                      onClick={() => {
                        if (window.confirm('¿Seguro que deseas desactivar este usuario?')) {
                          onDeleteUser(user.id);
                        }
                      }}
                    >
                      <Delete />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
};

export default UsersTable;
