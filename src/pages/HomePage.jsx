import React from 'react';
import { Card, Row, Col, Typography, Tag } from 'antd';

const { Title, Text } = Typography;

const HomePage = () => {
  const cardStyle = {
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '16px',
    border: '1px solid #f0f0f0'
  };

  const cardData = [
    {
      title: 'Noticias',
      description: 'Lee las últimas novedades de la división.',
      tag: 'Actualizado',
      color: '#52c41a', // verde
    },
    {
      title: 'Eventos',
      description: 'Conoce los próximos eventos académicos y tecnológicos.',
      tag: 'Próximamente',
      color: '#1890ff', // azul
    },
    {
      title: 'Programas Educativos',
      description: 'Explora nuestra oferta académica en tecnologías.',
      tag: 'Oferta',
      color: '#13c2c2', // cyan
    },
    {
      title: 'Sobre la División',
      description: 'Nuestra misión, visión y objetivos.',
      tag: 'Institucional',
      color: '#bfbfbf', // gris
    },
  ];

  return (
    <div style={{ 
      padding: '24px', 
      maxWidth: '1200px', 
      margin: '0 auto',
      fontFamily: "'Segoe UI', Roboto, sans-serif"
    }}>
      <img
        src="https://eqronomia.com/wp-content/uploads/2020/07/71_273_30532_1462865231_20_07_2020_ENREGA_EDIFICIO_DE_INVESTIGACION_UTEQ00-scaled.jpg"
        alt="UTEQ"
        style={{
          width: '100%',
          height: '400px',
          objectFit: 'cover',
          borderRadius: '8px',
          marginBottom: '24px'
        }}
      />
      
      <h2 style={{ 
        fontSize: '24px',
        marginBottom: '16px',
        color: '#1d1d1d'
      }}>
        Bienvenidos a la DTAI
      </h2>
      
      <p style={{ 
        fontSize: '16px', 
        marginBottom: '32px',
        color: '#444'
      }}>
        La División de Tecnologías de la Automatización e Información impulsa el conocimiento, la innovación y la formación de líderes tecnológicos en la UTEQ.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px' }}>
        {cardData.map((item, index) => (
          <div key={index} style={{ width: 'calc(50% - 8px)' }}>
            <div style={cardStyle}>
              <div style={{ 
                padding: '16px',
                borderBottom: '1px solid #f0f0f0',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <span style={{ fontWeight: 500 }}>{item.title}</span>
                <span style={{ 
                  backgroundColor: `${item.color}20`, // 20% opacity
                  color: item.color,
                  padding: '0 8px',
                  borderRadius: '4px',
                  fontSize: '12px'
                }}>
                  {item.tag}
                </span>
              </div>
              <div style={{ padding: '16px' }}>
                <p style={{ margin: 0, color: '#666' }}>{item.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomePage;