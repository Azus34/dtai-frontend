import React from 'react';
import { Snackbar, Alert } from '@mui/material';

const NotificationAlert = ({ notification, onClose }) => {
  return (
    <Snackbar
      open={notification.open}
      autoHideDuration={6000}
      onClose={onClose}
      message={notification.message}
    >
      <Alert 
        onClose={onClose} 
        severity={notification.type} 
        sx={{ width: '100%' }}
      >
        {notification.message}
      </Alert>
    </Snackbar>
  );
};

export default NotificationAlert;
