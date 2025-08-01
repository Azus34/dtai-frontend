import React, { useState, useEffect } from 'react';
import { 
  Grid, Paper, Typography, Box, CircularProgress, 
  TextField, Button, MenuItem, Alert, Table, 
  TableBody, TableCell, TableContainer, TableHead, TableRow,
  Card, CardContent, Divider
} from '@mui/material';
import apiService from '../../api/apiService';

const AnalisisCuatrimestral = () => {
  const [cuatrimestres, setCuatrimestres] = useState([]);
  const [unidades, setUnidades] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [alumnos, setAlumnos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCuatrimestre, setSelectedCuatrimestre] = useState('');
  const [selectedMateria, setSelectedMateria] = useState('');
  const [selectedUnidad, setSelectedUnidad] = useState('');
  const [analisisData, setAnalisisData] = useState(null);
  const [analizando, setAnalizando] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log('Iniciando carga de datos...');
        setLoading(true);
        
        // Limpiar selecciones iniciales
        console.log('Limpiando selecciones iniciales');
        setSelectedCuatrimestre('');
        setSelectedMateria('');
        setSelectedUnidad('');
        setMaterias([]);
        setUnidades([]);
        
        // Cargar cuatrimestres
        console.log('Solicitando cuatrimestres al backend...');
        const cuatrimestresRes = await apiService.get('/docente/cuatrimestres');
        console.log('Cuatrimestres obtenidos del backend:', cuatrimestresRes.data);
        setCuatrimestres(cuatrimestresRes.data || []);
        
        // NO seleccionar automáticamente ningún cuatrimestre
        console.log('No se seleccionará automáticamente ningún cuatrimestre');
        
        // Cargar alumnos
        const alumnosRes = await apiService.get('/docente/alumnos');
        setAlumnos(alumnosRes.data || []);
        
        setLoading(false);
        console.log('Carga inicial completada');
      } catch (err) {
        console.error('Error al cargar datos:', err);
        setError('Error al cargar los datos. Por favor, intenta de nuevo más tarde.');
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);

  // Cargar materias cuando se selecciona un cuatrimestre
  useEffect(() => {
    const fetchMaterias = async () => {
      // Limpiar materias y unidades cuando cambia el cuatrimestre
      setMaterias([]);
      setUnidades([]);
      setSelectedMateria('');
      setSelectedUnidad('');
      
      if (!selectedCuatrimestre || selectedCuatrimestre === '') {
        console.log('No hay cuatrimestre seleccionado, limpiando materias');
        return;
      }
      
      console.log('Cuatrimestre seleccionado:', selectedCuatrimestre);
      
      try {
        console.log('Solicitando materias para el cuatrimestre:', selectedCuatrimestre);
        const response = await apiService.get(`/docente/materias?cuatrimestreId=${selectedCuatrimestre}`);
        console.log('Materias obtenidas del backend:', response.data);
        
        if (response.data && Array.isArray(response.data)) {
          setMaterias(response.data);
          // NO seleccionar automáticamente ninguna materia
        } else {
          setMaterias([]);
        }
      } catch (err) {
        console.error('Error al cargar materias:', err);
        setMaterias([]);
      }
    };
    
    fetchMaterias();
  }, [selectedCuatrimestre]);

  // Cargar unidades cuando se selecciona una materia
  useEffect(() => {
    const fetchUnidades = async () => {
      // Siempre limpiar las unidades cuando cambia la materia
      setUnidades([]);
      setSelectedUnidad('');
      
      if (!selectedMateria || selectedMateria === '') {
        console.log('No hay materia seleccionada, no se cargarán unidades');
        return;
      }
      
      console.log('Materia seleccionada:', selectedMateria);
      
      try {
        console.log('Solicitando unidades para la materia:', selectedMateria);
        const response = await apiService.get(`/docente/unidades/${selectedMateria}`);
        console.log('Unidades obtenidas del backend:', response.data);
        
        if (response.data && Array.isArray(response.data)) {
          setUnidades(response.data);
        } else {
          setUnidades([]);
        }
      } catch (err) {
        console.error('Error al cargar unidades:', err);
        setUnidades([]);
      }
    };
    
    fetchUnidades();
  }, [selectedMateria]);

  const handleGetAnalisis = async () => {
    if (!selectedCuatrimestre || !selectedMateria) {
      setError('Por favor, selecciona un cuatrimestre y una materia para continuar.');
      return;
    }
    
    setAnalizando(true);
    setAnalisisData(null);
    setError(null);
    
    try {
      console.log('Enviando datos para análisis:', {
        cuatrimestre_id: selectedCuatrimestre,
        materia_id: selectedMateria,
        unidad_id: selectedUnidad || null
      });
      
      const response = await apiService.post('/docente/analisis-cuatrimestral', {
        cuatrimestre_id: selectedCuatrimestre,
        materia_id: selectedMateria,
        unidad_id: selectedUnidad || null
      });
      
      console.log('Análisis obtenido:', response.data);
      setAnalisisData(response.data);
    } catch (err) {
      console.error('Error al obtener análisis:', err);
      
      // Obtener mensaje de error más amigable
      let errorMsg = 'Error al obtener el análisis. Por favor, intenta de nuevo.';
      
      if (err.response) {
        if (err.response.status === 403) {
          errorMsg = 'No hay datos de calificaciones disponibles para esta materia en este cuatrimestre.';
        } else if (err.response.status === 404) {
          errorMsg = 'No se encontraron los datos del cuatrimestre o materia seleccionados.';
        } else if (err.response.data && err.response.data.message) {
          errorMsg = err.response.data.message;
        }
      }
      
      setError(errorMsg);
    } finally {
      setAnalizando(false);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ mt: 2 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  if (cuatrimestres.length === 0) {
    return (
      <Box>
        <Typography variant="h5" component="h2" gutterBottom>
          Análisis Cuatrimestral
        </Typography>
        <Alert severity="info" sx={{ mt: 2 }}>
          No hay datos de calificaciones disponibles para realizar análisis. Para poder usar esta función, necesitas tener materias asignadas con calificaciones registradas.
        </Alert>
      </Box>
    );
  }
  return (
    <Box>
      <Typography variant="h5" component="h2" gutterBottom>
        Análisis Cuatrimestral
      </Typography>

      <Paper sx={{ p: 3, mb: 4 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Cuatrimestre"
              value={selectedCuatrimestre}
              onChange={(e) => {
                const newValue = e.target.value;
                console.log('Cambio de cuatrimestre a:', newValue, typeof newValue);
                setSelectedCuatrimestre(newValue);
              }}
              variant="outlined"
              margin="normal"
              required
              error={cuatrimestres.length > 0 && !selectedCuatrimestre}
              helperText={cuatrimestres.length > 0 && !selectedCuatrimestre ? "Selecciona un cuatrimestre" : ""}
              disabled={cuatrimestres.length === 0}
            >
              <MenuItem value="">
                <em>Selecciona un cuatrimestre</em>
              </MenuItem>
              {cuatrimestres.map((c) => (
                <MenuItem key={c.id} value={c.id.toString()}>
                  {c.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Materia"
              value={selectedMateria}
              onChange={(e) => {
                const newValue = e.target.value;
                console.log('Cambio de materia a:', newValue, typeof newValue);
                setSelectedMateria(newValue);
              }}
              variant="outlined"
              margin="normal"
              required
              error={selectedCuatrimestre && !selectedMateria}
              helperText={selectedCuatrimestre && !selectedMateria ? "Selecciona una materia" : ""}
              disabled={!selectedCuatrimestre || materias.length === 0}
            >
              <MenuItem value="">
                {!selectedCuatrimestre ? 
                  <em>Primero selecciona un cuatrimestre</em> : 
                  <em>Selecciona una materia</em>
                }
              </MenuItem>
              {selectedCuatrimestre && materias.map((m) => (
                <MenuItem key={m.id} value={m.id.toString()}>
                  {m.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField
              select
              fullWidth
              label="Unidad"
              value={selectedUnidad}
              onChange={(e) => {
                console.log('Cambio de unidad a:', e.target.value);
                setSelectedUnidad(e.target.value);
              }}
              variant="outlined"
              margin="normal"
              disabled={!selectedMateria || unidades.length === 0}
            >
              <MenuItem value="">
                {!selectedMateria ? 
                  <em>Primero selecciona una materia</em> : 
                  <em>Todas las unidades</em>
                }
              </MenuItem>
              {selectedMateria && unidades.map((u) => (
                <MenuItem key={u.id} value={u.id.toString()}>
                  {u.nombre}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid item xs={12}>              <Button
                variant="contained"
                color="primary"
                onClick={handleGetAnalisis}
                disabled={!selectedCuatrimestre || !selectedMateria || analizando}
                fullWidth
                sx={{ mt: 2 }}
              >
                {analizando ? 'Analizando...' : 'Generar Análisis'}
              </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Resultados del análisis */}
      {error ? (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      ) : !analisisData && !analizando ? (
        <Alert severity="info" sx={{ mb: 3 }}>
          Selecciona un cuatrimestre y una materia para generar un análisis
        </Alert>
      ) : analizando ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
          <CircularProgress />
        </Box>
      ) : (
        <Box>
          {/* Renderizar datos del análisis */}
          {analisisData && <AnalisisContent data={analisisData} />}
        </Box>
      )}
    </Box>
  );
};

// Componente para mostrar el contenido del análisis
const AnalisisContent = ({ data }) => {
  return (
    <Box>
      <Typography variant="h5" gutterBottom>
        Análisis: {data.materia} - {data.cuatrimestre}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        {data.unidad}
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Estadísticas Generales
              </Typography>
              <Box sx={{ my: 2 }}>
                <Typography variant="body1">
                  <strong>Promedio general:</strong> {data.estadisticas.promedio}
                </Typography>
                <Typography variant="body1">
                  <strong>Alumnos aprobados:</strong> {data.estadisticas.aprobados} ({data.estadisticas.porcentajeAprobacion}%)
                </Typography>
                <Typography variant="body1">
                  <strong>Alumnos reprobados:</strong> {data.estadisticas.reprobados} ({100 - data.estadisticas.porcentajeAprobacion}%)
                </Typography>
                <Typography variant="body1">
                  <strong>Total de alumnos:</strong> {data.estadisticas.totalAlumnos}
                </Typography>
              </Box>
              
              <Typography variant="h6" gutterBottom sx={{ mt: 3 }}>
                Distribución de Calificaciones
              </Typography>
              <TableContainer>
                <Table size="small">
                  <TableHead>
                    <TableRow>
                      <TableCell>Rango</TableCell>
                      <TableCell align="right">Cantidad</TableCell>
                      <TableCell align="right">Porcentaje</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data.distribucion.map((item) => (
                      <TableRow key={item.rango}>
                        <TableCell>{item.rango}</TableCell>
                        <TableCell align="right">{item.cantidad}</TableCell>
                        <TableCell align="right">
                          {Math.round((item.cantidad / data.estadisticas.totalAlumnos) * 100)}%
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Sugerencia de IA
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Typography variant="body1" sx={{ whiteSpace: 'pre-line' }}>
                {data.sugerencia}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AnalisisCuatrimestral;
