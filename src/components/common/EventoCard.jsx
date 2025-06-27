import { Card, CardContent, Typography } from '@mui/material';

const EventoCard = ({ titulo, fecha, descripcion }) => (
  <Card>
    <CardContent>
      <Typography variant="h6">{titulo}</Typography>
      <Typography variant="body2" color="text.secondary">{fecha}</Typography>
      <Typography variant="body1">{descripcion}</Typography>
    </CardContent>
  </Card>
);

export default EventoCard;
