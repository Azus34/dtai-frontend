import React, { useState, useEffect } from 'react';
import { Grid, Paper, Typography, TextField, TableContainer, Table, 
         TableHead, TableBody, TableRow, TableCell, Button, Box, MenuItem,
         Alert } from '@mui/material';
import { Save } from '@mui/icons-material';
import dayjs from 'dayjs';
import { useAuth } from '../../context/AuthContext';
import apiService from '../../api/apiService';

const AlumnosReportes = () => {
  const { user } = useAuth();
  const [alumnos, setAlumnos] = useState([]);
  const [reportes, setReportes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [iaSuggestion, setIaSuggestion] = useState('');
  const [iaLoading, setIaLoading] = useState(false);
  const [newReport, setNewReport] = useState({
    alumno_id: '',
    observacion: '',
    tipo: 'rendimiento',
    gravedad: 'moderado'
  });
  const [selectedGroup, setSelectedGroup] = useState('');
  const [groupReport, setGroupReport] = useState([]);
  const [groupLoading, setGroupLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [alumnosRes, reportesRes] = await Promise.all([
          apiService.get('/docente/alumnos'),
          apiService.get('/docente/reportes')
        ]);
        setAlumnos(alumnosRes.data);
        setReportes(reportesRes.data);
      } catch (err) {
        console.error('Error al cargar datos:', err);
        setError('Error al cargar los datos. Por favor, intenta de nuevo más tarde.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  const handleCreateReport = async () => {
    try {
      const response = await apiService.post('/docente/reportes', newReport);
      setReportes([response.data, ...reportes]);
      setNewReport({
        alumno_id: '',
        observacion: '',
        tipo: 'rendimiento',
        gravedad: 'moderado'
      });
      setIaSuggestion('');
    } catch (err) {
      console.error('Error al crear reporte:', err);
      setError('Error al crear el reporte. Por favor, intenta de nuevo.');
    }
  };

  const getIASuggestion = async () => {
    setIaLoading(true);
    setIaSuggestion('');
    try {
      const response = await apiService.post('/docente/sugerencia-ia', {
        alumno_id: newReport.alumno_id,
        tipo: newReport.tipo,
        gravedad: newReport.gravedad
      });
      setIaSuggestion(response.data.sugerencia);
    } catch (err) {
      console.error('Error al obtener sugerencia IA:', err);
    } finally {
      setIaLoading(false);
    }
  };

  // Generar reportes grupales con sugerencias IA
  const handleGroupReport = async () => {
    if (!selectedGroup) return;
    
    setGroupLoading(true);
    setGroupReport([]);
    
    try {
      // Filtrar alumnos del grupo seleccionado
      const alumnosGrupo = alumnos.filter(a => a.grupo === selectedGroup);
      
      // Alumnos en riesgo (promedio < 70)
      const alumnosRiesgo = alumnosGrupo.filter(a => 
        parseFloat(a.promedio_general || 0) < 70
      );
      
      if (alumnosRiesgo.length === 0) {
        setGroupReport([]);
        return;
      }
      
      // Obtener sugerencias para cada alumno en riesgo
      const sugerencias = await Promise.all(
        alumnosRiesgo.map(async (alumno) => {
          try {
            const res = await apiService.post('/docente/sugerencia-ia', {
              alumno_id: alumno.id,
              tipo: 'rendimiento',
              gravedad: 'grave'
            });
            return {
              alumno,
              sugerencia: res.data.sugerencia
            };
          } catch (err) {
            return {
              alumno,
              sugerencia: 'Error al generar sugerencia'
            };
          }
        })
      );
      
      setGroupReport(sugerencias);
    } catch (err) {
      console.error('Error al generar reporte grupal:', err);
    } finally {
      setGroupLoading(false);
    }
  };

  // Exportar reporte grupal en PDF
  const exportGroupPDF = () => {
    if (!groupReport.length) return;
    
    import('jspdf').then(({ default: jsPDF }) => {
      import('jspdf-autotable').then(({ default: autoTable }) => {
        const doc = new jsPDF();
        
        // Título
        doc.setFontSize(16);
        doc.text(`Reporte Grupal - ${selectedGroup}`, 14, 16);
        
        // Información
        doc.setFontSize(12);
        doc.text(`Fecha: ${dayjs().format('DD/MM/YYYY')}`, 14, 24);
        doc.text(`Total alumnos en riesgo: ${groupReport.length}`, 14, 30);
        
        // Tabla
        autoTable(doc, {
          startY: 36,
          head: [['Matrícula', 'Alumno', 'Promedio', 'Sugerencia']],
          body: groupReport.map(r => [
            r.alumno.matricula,
            r.alumno.nombre,
            parseFloat(r.alumno.promedio_general || 0).toFixed(2),
            r.sugerencia
          ]),
          theme: 'striped',
          headStyles: { fillColor: [22, 160, 133] },
          styles: { overflow: 'linebreak', cellWidth: 'auto' },
          columnStyles: {
            3: { cellWidth: 80 }
          }
        });
        
        doc.save(`reporte_grupo_${selectedGroup}.pdf`);
      });
    });
  };

  if (loading) {
    return <Typography>Cargando datos...</Typography>;
  }

  if (error) {
    return <Typography color="error">{error}</Typography>;
  }

  // Extrae grupos únicos del array de alumnos
  const gruposUnicos = [...new Set(alumnos.map(a => a.grupo))].filter(Boolean);

  // Filtrar alumnos por término de búsqueda
  const filteredAlumnos = alumnos.filter(alumno => {
    const nombre = alumno?.nombre?.toLowerCase() || '';
    const matricula = alumno?.matricula?.toLowerCase() || '';
    const search = searchTerm.trim().toLowerCase();
    return nombre.includes(search) || matricula.includes(search);
  });

  return (
    <Grid container spacing={4}>
      <Grid item xs={12} md={8}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Lista de Alumnos
          </Typography>
          
          <TextField
            fullWidth
            label="Buscar alumno"
            variant="outlined"
            margin="normal"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Matrícula</TableCell>
                  <TableCell>Nombre</TableCell>
                  <TableCell>Grupo</TableCell>
                  <TableCell>Estatus</TableCell>
                  <TableCell>Promedio</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAlumnos.map((alumno) => (
                  <TableRow key={alumno.id}>
                    <TableCell>{alumno.matricula}</TableCell>
                    <TableCell>{alumno.nombre}</TableCell>
                    <TableCell>{alumno.grupo}</TableCell>
                    <TableCell>{alumno.estatus}</TableCell>
                    <TableCell>{alumno.promedio_general ? parseFloat(alumno.promedio_general).toFixed(2) : "N/A"}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>

      <Grid item xs={12} md={4}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Generar Reporte por Grupo
          </Typography>
          <TextField
            select
            fullWidth
            label="Grupo"
            margin="normal"
            value={selectedGroup}
            onChange={e => setSelectedGroup(e.target.value)}
          >
            <MenuItem value="">Seleccione un grupo</MenuItem>
            {gruposUnicos.map(grupo => (
              <MenuItem key={grupo} value={grupo}>{grupo}</MenuItem>
            ))}
          </TextField>
          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleGroupReport}
            disabled={!selectedGroup || groupLoading}
            startIcon={<Save />}
          >
            {groupLoading ? 'Generando...' : 'Generar reporte grupo'}
          </Button>
          {groupReport.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Button
                variant="contained"
                color="success"
                fullWidth
                onClick={exportGroupPDF}
                startIcon={<Save />}
                sx={{ mb: 2 }}
              >
                Exportar PDF grupo
              </Button>
              <Typography variant="subtitle2" sx={{ mb: 1 }}>
                Alumnos en riesgo ({'<'}70) y sugerencias IA:
              </Typography>
              {groupReport.map((r) => (
                <Paper key={r.alumno.id} sx={{ p: 2, mb: 1 }}>
                  <Typography variant="body2">
                    <strong>{r.alumno.nombre}</strong> ({r.alumno.matricula}) - Promedio: {r.alumno.promedio_general}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Sugerencia IA: {r.sugerencia}
                  </Typography>
                </Paper>
              ))}
            </Box>
          )}
        </Paper>

        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Crear Nuevo Reporte
          </Typography>

          <TextField
            select
            fullWidth
            label="Alumno"
            margin="normal"
            value={newReport.alumno_id}
            onChange={(e) => setNewReport({...newReport, alumno_id: e.target.value})}
          >
            <MenuItem value="">Seleccione un alumno</MenuItem>
            {alumnos.map((alumno) => (
              <MenuItem key={alumno.id} value={alumno.id}>
                {alumno.nombre} ({alumno.matricula})
              </MenuItem>
            ))}
          </TextField>

          <TextField
            select
            fullWidth
            label="Tipo de reporte"
            margin="normal"
            value={newReport.tipo}
            onChange={(e) => setNewReport({...newReport, tipo: e.target.value})}
          >
            <MenuItem value="conducta">Conducta</MenuItem>
            <MenuItem value="asistencia">Asistencia</MenuItem>
            <MenuItem value="rendimiento">Rendimiento</MenuItem>
            <MenuItem value="participación">Participación</MenuItem>
            <MenuItem value="otro">Otro</MenuItem>
          </TextField>

          <TextField
            select
            fullWidth
            label="Gravedad"
            margin="normal"
            value={newReport.gravedad}
            onChange={(e) => setNewReport({...newReport, gravedad: e.target.value})}
          >
            <MenuItem value="leve">Leve</MenuItem>
            <MenuItem value="moderado">Moderado</MenuItem>
            <MenuItem value="grave">Grave</MenuItem>
          </TextField>

          <Button
            variant="outlined"
            color="secondary"
            fullWidth
            sx={{ mt: 1 }}
            onClick={getIASuggestion}
            disabled={!newReport.alumno_id || !newReport.tipo || !newReport.gravedad || iaLoading}
          >
            {iaLoading ? 'Generando sugerencia...' : 'Obtener sugerencia IA'}
          </Button>

          {iaSuggestion && (
            <Alert severity="info" sx={{ mt: 2 }}>
              <strong>Sugerencia IA:</strong> {iaSuggestion}
            </Alert>
          )}

          <TextField
            fullWidth
            label="Observación"
            margin="normal"
            multiline
            rows={4}
            value={newReport.observacion}
            onChange={(e) => setNewReport({...newReport, observacion: e.target.value})}
            placeholder={iaSuggestion ? `Sugerencia IA: ${iaSuggestion}` : ''}
          />

          <Button
            variant="contained"
            color="primary"
            fullWidth
            sx={{ mt: 2 }}
            onClick={handleCreateReport}
            disabled={!newReport.alumno_id || !newReport.observacion}
          >
            Generar Reporte
          </Button>
        </Paper>

        <Paper sx={{ p: 3, mt: 3 }}>
          <Typography variant="h6" gutterBottom>
            Últimos Reportes
          </Typography>
          
          {reportes.slice(0, 5).map((reporte) => (
            <Box key={reporte.id} sx={{ mb: 2, p: 2, border: '1px solid #eee', borderRadius: 1 }}>
              <Typography variant="subtitle2">
                {reporte.alumno_nombre} - {dayjs(reporte.fecha).format('DD/MM/YYYY')}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tipo: {reporte.tipo} | Gravedad: {reporte.gravedad}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                {reporte.observacion}
              </Typography>
            </Box>
          ))}
        </Paper>
      </Grid>
    </Grid>
  );
};

export default AlumnosReportes;
