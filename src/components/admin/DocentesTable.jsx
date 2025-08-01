import React from 'react';
import { 
  Box, Button, Alert, TableContainer, Table, 
  TableHead, TableBody, TableRow, TableCell, 
  Paper, IconButton, Chip, Tooltip 
} from '@mui/material';
import { 
  Edit, CheckCircle, Cancel, PersonAdd
} from '@mui/icons-material';

const DocentesTable = ({ 
  docentes, 
  onManageDocentesUsers, 
  onEditDocente, 
  onCreateDocenteUser 
}) => {
  return (
    <Box>
      <Button 
        variant="contained" 
        color="secondary"
        onClick={onManageDocentesUsers}
        sx={{ mb: 2 }}
      >
        Gestionar Usuarios de Docentes
      </Button>
      
      {docentes.length === 0 ? (
        <Alert severity="info">No hay docentes registrados</Alert>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
                <TableCell>ID</TableCell>
                <TableCell>Nombre</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Grado</TableCell>
                <TableCell>Especialidad</TableCell>
                <TableCell>Cuenta de Usuario</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {docentes.map(docente => (
                <TableRow key={docente.id} hover>
                  <TableCell>{docente.id}</TableCell>
                  <TableCell>{docente.nombre}</TableCell>
                  <TableCell>{docente.email}</TableCell>
                  <TableCell>{docente.grado_academico}</TableCell>
                  <TableCell>{docente.especialidad}</TableCell>
                  <TableCell>
                    {docente.usuario_id ? (
                      <Tooltip title={docente.activo ? "Usuario activo" : "Usuario inactivo"}>
                        <Chip 
                          icon={docente.activo ? <CheckCircle fontSize="small" /> : <Cancel fontSize="small" />}
                          label="Tiene cuenta" 
                          color={docente.activo ? "success" : "error"}
                          size="small"
                        />
                      </Tooltip>
                    ) : (
                      <Chip 
                        icon={<Cancel fontSize="small" />}
                        label="Sin cuenta" 
                        color="warning"
                        size="small"
                      />
                    )}
                  </TableCell>
                  <TableCell>
                    <IconButton 
                      size="small"
                      color="primary" 
                      onClick={() => onEditDocente(docente.id)}
                    >
                      <Edit />
                    </IconButton>
                    {!docente.usuario_id && (
                      <Tooltip title="Crear cuenta de usuario">
                        <IconButton 
                          size="small"
                          color="success" 
                          onClick={() => onCreateDocenteUser(docente.id)}
                        >
                          <PersonAdd />
                        </IconButton>
                      </Tooltip>
                    )}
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

export default DocentesTable;
