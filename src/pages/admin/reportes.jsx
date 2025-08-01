import { useState, useEffect, useRef } from 'react';
import { 
  Container, Typography, Box, CircularProgress, Alert, Tabs, Tab
} from '@mui/material';
import api from '../../api/apiService';

// Importar componentes modulares
import ReportesFilters from '../../components/admin/ReportesFilters';
import ReportesSummary from '../../components/admin/ReportesSummary';
import ReportesExport from '../../components/admin/ReportesExport';
import ReportesGraficas from '../../components/admin/ReportesGraficas';
import ReportesTabla from '../../components/admin/ReportesTabla';

// Importar utilidades
import { 
  prepareCSVData, 
  prepareSuspensosPorMateria, 
  prepareDocentesData, 
  prepareDispersionData, 
  prepareDistribucionCalificaciones,
  exportToPDF,
  filterCalificaciones
} from '../../components/admin/ReportesUtils';

const Reportes = () => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tabValue, setTabValue] = useState(0);
  const [calificaciones, setCalificaciones] = useState([]);
  const [materias, setMaterias] = useState([]);
  const [alumnos, setAlumnos] = useState([]);
  const [docentes, setDocentes] = useState([]);
  const [grupos, setGrupos] = useState([]);
  const [periodosDisponibles, setPeriodosDisponibles] = useState([]);
  const [filters, setFilters] = useState({
    periodo: 'todos',
    materia: 'todos',
    docente: 'todos',
    alumno: 'todos',
    grupo: 'todos'
  });
  const csvLinkRef = useRef();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [calRes, matRes, docRes, gruRes, aluRes] = await Promise.all([
          api.get('/calificaciones'),
          api.get('/materias'),
          api.get('/docentes'),
          api.get('/grupos'),
          api.get('/alumnos')
        ]);

        setCalificaciones(calRes.data.data || []);
        setMaterias(matRes.data.data || []);
        setDocentes(docRes.data.data || []);
        setGrupos(gruRes.data.data || []);
        setAlumnos(aluRes.data || []);

        // Extraer periodos únicos de las calificaciones
        const periodosUnicos = [...new Set(calRes.data.data.map(c => c.periodo))].sort();
        setPeriodosDisponibles(periodosUnicos);

        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Error al cargar datos');
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  // Filtramos las calificaciones según los filtros aplicados
  const filteredCalificaciones = filterCalificaciones(calificaciones, filters, alumnos);
  
  // Preparar datos para gráficas
  const suspensosPorMateria = prepareSuspensosPorMateria(filteredCalificaciones, materias);
  const datosGraficaDocentes = prepareDocentesData(filteredCalificaciones, docentes);
  const dispersionCalificaciones = prepareDispersionData(filteredCalificaciones, materias, alumnos, grupos);
  const distribucionCalificaciones = prepareDistribucionCalificaciones(filteredCalificaciones);
  
  // Preparar datos para exportación
  const csvData = prepareCSVData(filteredCalificaciones, alumnos, materias, docentes, grupos);
  
  // Función para exportar a PDF
  const exportPDF = () => {
    exportToPDF(filteredCalificaciones, materias, alumnos, docentes, grupos, filters);
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="md">
        <Alert severity="error" sx={{ mt: 4 }}>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', color: '#2E7D32' }}>
        📚 Análisis de Calificaciones Académicas
      </Typography>

      {/* Componente de Filtros */}
      <ReportesFilters 
        filters={filters}
        periodosDisponibles={periodosDisponibles}
        materias={materias}
        docentes={docentes}
        grupos={grupos}
        handleFilterChange={handleFilterChange}
      />

      {/* Componente de Resumen */}
      <ReportesSummary filteredCalificaciones={filteredCalificaciones} />

      {/* Componente de Exportación */}
      <ReportesExport 
        exportPDF={exportPDF}
        csvLinkRef={csvLinkRef}
        csvData={csvData}
      />

      {/* Tabs para gráficas y tabla */}
      <Tabs 
        value={tabValue} 
        onChange={(e, newValue) => setTabValue(newValue)}
        indicatorColor="primary"
        textColor="primary"
        sx={{ mb: 3 }}
      >
        <Tab label="Gráficas" />
        <Tab label="Datos" />
      </Tabs>

      {tabValue === 0 && (
        <ReportesGraficas 
          suspensosPorMateria={suspensosPorMateria}
          datosGraficaDocentes={datosGraficaDocentes}
          distribucionCalificaciones={distribucionCalificaciones}
          dispersionCalificaciones={dispersionCalificaciones}
        />
      )}

      {tabValue === 1 && (
        <ReportesTabla 
          filteredCalificaciones={filteredCalificaciones}
          alumnos={alumnos}
          materias={materias}
          docentes={docentes}
          grupos={grupos}
        />
      )}
    </Container>
  );
};

export default Reportes;