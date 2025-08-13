import React, { useState } from 'react';
import { WeatherCard } from './WeatherCard';

const WeatherApp = () => {
  const [cityName, setCityName] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);

  const API_KEY = 'bab2cd42e7074712a2a143746251308 ';
  const API_URL = 'https://api.weatherapi.com/v1/current.json';

  const handleSearch = async () => {
    if (!cityName.trim()) return;

    setLoading(true);
    setWeatherData(null);

    try {
      const response = await fetch(`${API_URL}?key=${API_KEY}&q=${cityName}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch weather data');
      }

      const data = await response.json();
      setWeatherData(data);
    } catch (error) {
      alert('Failed to fetch weather data');
      console.error('Weather fetch error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

   return (
    <div style={{
      minHeight: '100vh',
      backgroundColor: '#b3c8e4ff',
      padding: '24px'
    }}>
      <div style={{
        maxWidth: '1024px',
        margin: '0 auto'
      }}>
        <div style={{
          backgroundColor: '#b3c8e4ff',
          borderRadius: '8px',
          padding: '32px',
          marginBottom: '32px'
        }}>
          <div style={{
            display: 'flex',
            gap: '16px',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '24px',
            flexWrap: 'wrap'
          }}>
            <input
              type="text"
              value={cityName}
              onChange={(e) => setCityName(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Enter city name"
              style={{
                padding: '12px 16px',
                fontSize: '18px',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                outline: 'none',
                flex: '1',
                maxWidth: '384px',
                minWidth: '200px'
              }}
            />
            <button
              onClick={handleSearch}
              style={{
                backgroundColor: '#22c55e',
                color: 'white',
                padding: '12px 24px',
                borderRadius: '8px',
                border: 'none',
                fontWeight: '600',
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.target.style.backgroundColor = '#16a34a'}
              onMouseOut={(e) => e.target.style.backgroundColor = '#22c55e'}
            >
              Search
            </button>
          </div>

          {loading && (
            <p style={{
              textAlign: 'center',
              color: '#4b5563',
              fontSize: '18px',
              margin: '0'
            }}>
              Loading data...
            </p>
          )}

          {weatherData && !loading && (
            <div 
              className="weather-cards"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '24px'
              }}
            >
              <WeatherCard
                title="Temperature"
                value={weatherData.current.temp_c}
                unit="°C"
              />
              <WeatherCard
                title="Humidity"
                value={weatherData.current.humidity}
                unit="%"
              />
              <WeatherCard
                title="Condition"
                value={weatherData.current.condition.text}
              />
              <WeatherCard
                title="Wind Speed"
                value={weatherData.current.wind_kph}
                unit=" kph"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WeatherApp;