import React from 'react';
import { Box, Button } from '@mui/material';
import { Article, TableChart } from '@mui/icons-material';
import { CSVLink } from 'react-csv';

const ReportesExport = ({ exportPDF, csvLinkRef, csvData }) => {
  return (
    <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
      <Button 
        variant="contained" 
        color="primary" 
        onClick={exportPDF}
        startIcon={<Article />}
      >
        Exportar PDF
      </Button>
      <Button 
        variant="contained" 
        color="success"
        onClick={() => csvLinkRef.current.link.click()}
        startIcon={<TableChart />}
      >
        Exportar CSV
      </Button>
      <CSVLink
        data={csvData}
        filename={`calificaciones_export.csv`}
        className="hidden"
        ref={csvLinkRef}
        target="_blank"
      />
    </Box>
  );
};

export default ReportesExport;
