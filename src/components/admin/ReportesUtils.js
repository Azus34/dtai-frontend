import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import autoTable from 'jspdf-autotable';

// Función para preparar los datos para CSV
export const prepareCSVData = (filteredCalificaciones, alumnos, materias, docentes, grupos) => {
  return filteredCalificaciones.map(cal => {
    const alumno = alumnos.find(a => a.id === cal.alumno_id);
    const grupo = alumno ? grupos.find(g => g.id === alumno.grupo_id) : null;
    return {
      Alumno: alumno?.nombre || 'N/A',
      Matrícula: alumno?.matricula || 'N/A',
      Materia: materias.find(m => m.id === cal.materia_id)?.nombre || 'N/A',
      Docente: docentes.find(d => d.id === cal.docente_id)?.nombre || 'N/A',
      Grupo: grupo?.nombre || 'N/A',
      Calificación: cal.calificacion,
      Estatus: cal.estatus.charAt(0).toUpperCase() + cal.estatus.slice(1),
      Periodo: cal.periodo
    };
  });
};

// Función para preparar datos para gráficas de materias con más reprobados
export const prepareSuspensosPorMateria = (filteredCalificaciones, materias) => {
  return materias.map(materia => {
    const califs = filteredCalificaciones.filter(c => c.materia_id === materia.id);
    const total = califs.length;
    const suspensos = califs.filter(c => c.estatus === 'reprobado').length;
    return {
      materia: materia.nombre,
      total,
      suspensos,
      porcentaje: total > 0 ? (suspensos / total * 100).toFixed(1) : 0
    };
  }).filter(m => m.total > 0).sort((a, b) => b.porcentaje - a.porcentaje).slice(0, 10);
};

// Función para preparar datos para gráficas de desempeño docente
export const prepareDocentesData = (filteredCalificaciones, docentes) => {
  return docentes.map(docente => {
    const calificacionesDocente = filteredCalificaciones.filter(c => c.docente_id === docente.id);
    const total = calificacionesDocente.length;
    if (total === 0) return null;
    const aprobados = calificacionesDocente.filter(c => c.estatus === 'aprobado').length;
    const suspensos = calificacionesDocente.filter(c => c.estatus === 'reprobado').length;
    return {
      docente: docente.nombre,
      aprobados,
      suspensos,
      porcentajeAprobados: total > 0 ? (aprobados / total * 100).toFixed(1) : 0,
      total
    };
  }).filter(Boolean).sort((a, b) => b.porcentajeAprobados - a.porcentajeAprobados);
};

// Función para preparar datos de dispersión de calificaciones
export const prepareDispersionData = (filteredCalificaciones, materias, alumnos, grupos) => {
  return filteredCalificaciones.map(cal => {
    const alumno = alumnos.find(a => a.id === cal.alumno_id);
    const grupo = alumno ? grupos.find(g => g.id === alumno.grupo_id) : null;
    return {
      materia: materias.find(m => m.id === cal.materia_id)?.nombre || 'N/A',
      calificacion: cal.calificacion,
      grupo: grupo?.nombre || 'N/A'
    };
  });
};

// Función para preparar datos de distribución de calificaciones
export const prepareDistribucionCalificaciones = (filteredCalificaciones) => {
  const distribucion = [0, 0, 0, 0, 0]; // 0-59, 60-69, 70-79, 80-89, 90-100
  filteredCalificaciones.forEach(cal => {
    if (cal.calificacion < 60) distribucion[0]++;
    else if (cal.calificacion < 70) distribucion[1]++;
    else if (cal.calificacion < 80) distribucion[2]++;
    else if (cal.calificacion < 90) distribucion[3]++;
    else distribucion[4]++;
  });
  return distribucion;
};

// Función para exportar a PDF
export const exportToPDF = (filteredCalificaciones, materias, alumnos, docentes, grupos, filters) => {
  const doc = new jsPDF();
  doc.setFontSize(18);
  doc.text('Análisis de Calificaciones', 105, 15, null, null, 'center');
  doc.setFontSize(12);
  doc.text(`Período: ${filters.periodo === 'todos' ? 'Todos' : filters.periodo}`, 14, 25);
  doc.text(`Materia: ${filters.materia === 'todos' ? 'Todas' : materias.find(m => m.id === filters.materia)?.nombre || ''}`, 14, 35);
  
  autoTable(doc, {
    head: [['Alumno', 'Matrícula', 'Materia', 'Docente', 'Grupo', 'Calificación', 'Estatus', 'Período']],
    body: filteredCalificaciones.map(cal => {
      const alumno = alumnos.find(a => a.id === cal.alumno_id);
      const grupo = alumno ? grupos.find(g => g.id === alumno.grupo_id) : null;
      return [
        alumno?.nombre || 'N/A',
        alumno?.matricula || 'N/A',
        materias.find(m => m.id === cal.materia_id)?.nombre || 'N/A',
        docentes.find(d => d.id === cal.docente_id)?.nombre || 'N/A',
        grupo?.nombre || 'N/A',
        cal.calificacion,
        cal.estatus.charAt(0).toUpperCase() + cal.estatus.slice(1),
        cal.periodo
      ];
    }),
    startY: 45,
    styles: { fontSize: 9 },
    theme: 'striped',
    headStyles: { fillColor: [22, 160, 133] }
  });
  
  doc.save('analisis_calificaciones.pdf');
};

// Función para filtrar calificaciones según los filtros aplicados
export const filterCalificaciones = (calificaciones, filters, alumnos) => {
  return calificaciones.filter(cal => {
    if (!cal || !cal.alumno_id || !Array.isArray(alumnos)) return false;
    return (
      (filters.periodo === 'todos' || cal.periodo === filters.periodo) &&
      (filters.materia === 'todos' || cal.materia_id === filters.materia) &&
      (filters.docente === 'todos' || cal.docente_id === filters.docente) &&
      (filters.grupo === 'todos' || 
        alumnos.find(a => a.id === cal.alumno_id)?.grupo_id === filters.grupo)
    );
  });
};
