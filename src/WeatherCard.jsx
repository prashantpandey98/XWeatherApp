import React from "react";

export const WeatherCard = ({ title, value, unit }) => {
 return (
    <div 
      className="weather-card" 
      style={{
        backgroundColor: 'white',
        borderRadius: '8px',
        padding: '24px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        textAlign: 'center'
      }}
    >
      <h3 style={{
        fontSize: '18px',
        fontWeight: '600',
        color: '#374151',
        marginBottom: '8px',
        margin: '0 0 8px 0'
      }}>
        {title}
      </h3>
      <p style={{
        fontSize: '24px',
        fontWeight: 'bold',
        color: '#111827',
        margin: '0'
      }}>
        {value}{unit && <span style={{ fontSize: '18px' }}>{unit}</span>}
      </p>
    </div>
  );
};