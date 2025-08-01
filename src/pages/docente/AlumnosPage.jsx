import { useState, useEffect } from 'react';
import {
  Container, Typography, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Button, Box, Modal, Alert
} from '@mui/material';
import api from '../../api/apiService';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 350,
  bgcolor: 'background.paper',
  borderRadius: 2,
  boxShadow: 24,
  p: 4,
};

const AlumnosPage = () => {
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedAlumno, setSelectedAlumno] = useState(null);
  const [confirmMsg, setConfirmMsg] = useState('');

  useEffect(() => {
    const fetchAlumnos = async () => {
      try {
        const res = await api.get('/docente/alumnos');
        setAlumnos(res.data || []);
      } catch (err) {
        setAlumnos([]);
      } finally {
        setLoading(false);
      }
    };
    fetchAlumnos();
  }, []);

  const alumnosRiesgo = alumnos.filter(a => {
    const promedio = parseFloat((a.promedio_general || '').toString().trim());
    return promedio < 80;
  });

  console.log('Alumnos recibidos:', alumnos);
  console.log('Alumnos en riesgo:', alumnosRiesgo);

  const handleSeguimiento = (alumno) => {
    setSelectedAlumno(alumno);
    setModalOpen(true);
    setConfirmMsg('');
  };

  const handleConfirm = () => {
    setConfirmMsg('Se le adjuntara el mensaje al asesor del alumno');
    setTimeout(() => {
      setModalOpen(false);
      setSelectedAlumno(null);
    }, 2000);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h5" gutterBottom>
          Alumnos en Riesgo (Promedio menor a 80)
        </Typography>
        {loading ? (
          <Typography>Cargando...</Typography>
        ) : alumnosRiesgo.length === 0 ? (
          <Alert severity="info">No hay alumnos en riesgo.</Alert>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Matrícula</TableCell>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Grupo</TableCell>
                  <TableCell>Promedio</TableCell>
                  <TableCell>Acción</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {alumnosRiesgo.map(alumno => (
                  <TableRow key={alumno.id}>
                    <TableCell>{alumno.matricula}</TableCell>
                    <TableCell>{alumno.nombre}</TableCell>
                    <TableCell>{alumno.grupo}</TableCell>
                    <TableCell>{parseFloat(alumno.promedio_general).toFixed(2)}</TableCell>
                    <TableCell>
                      <Button
                        variant="contained"
                        color="warning"
                        onClick={() => handleSeguimiento(alumno)}
                      >
                        Dar seguimiento
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}

        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          aria-labelledby="modal-seguimiento"
        >
          <Box sx={style}>
            <Typography id="modal-seguimiento" variant="h6" gutterBottom>
              ¿Desea dar seguimiento al alumno?
            </Typography>
            {selectedAlumno && (
              <Typography sx={{ mb: 2 }}>
                {selectedAlumno.nombre} ({selectedAlumno.matricula})
              </Typography>
            )}
            {confirmMsg ? (
              <Alert severity="success">{confirmMsg}</Alert>
            ) : (
              <Button
                variant="contained"
                color="primary"
                onClick={handleConfirm}
                fullWidth
              >
                Confirmar
              </Button>
            )}
          </Box>
        </Modal>
      </Box>
    </Container>
  );
};

export default AlumnosPage;