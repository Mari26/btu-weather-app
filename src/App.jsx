import React, { useState, useEffect } from 'react';
import './App.css'
import ThermostatIcon from '@mui/icons-material/Thermostat';
import AirIcon from '@mui/icons-material/Air';
import WaterDropIcon from '@mui/icons-material/WaterDrop';
import {
  Container,  
  Card,
  CardContent,
  Typography,
  Grid,
  Box,
  CircularProgress,
  Alert,
  Divider,
  Paper
} from '@mui/material';



function App() {
 const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const weatherApiKey = '241e16270ce941668ad100110231508';

 
  useEffect(() => {
    setLoading(true);
    fetch('https://api.db-ip.com/v2/free/self')
      .then(response => response.json())
      .then(data => {
        setLocation(data);
      })
      .catch(err => {
        console.error("ლოკაციის API-ის შეცდომა:", err);
        setError("ლოკაციის დადგენა ვერ მოხერხდა.");
        setLoading(false);
      });
  }, []);

  useEffect(() => {
    if (location) {
      const city = location.city;    
      fetch(`https://api.weatherapi.com/v1/forecast.json?key=${weatherApiKey}&q=${city}&days=3&aqi=yes&alerts=no`)
        .then(response => response.json())
        .then(data => {
          if (data.error) {
            setError(data.error.message);
          } else {
            setWeather(data);
          }
          setLoading(false);
        })
        .catch(err => {
          console.error("ამინდის API-ის შეცდომა:", err);
          setError("ამინდის მონაცემების წამოღება ვერ მოხერხდა.");
          setLoading(false);
        });
    }
  }, [location, weatherApiKey]);

  if (loading) {
    return (
      <Container sx={{ display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh',
        bgcolor: 'background.default' }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="sm" sx={{ 
       display: 'flex', 
        justifyContent: 'center',
        alignItems: 'center', 
        height: '100vh', 
        bgcolor: 'background.default'  }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }

  return (
  <Container maxWidth="md" sx={{
     display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh', 
        bgcolor: 'background.default',
        p: { xs: 1, sm: 2 } }}>
      <Card sx={{ width: '100%', maxHeight: '100%', overflow: 'auto' }}>
        <CardContent sx={{ p: { xs: 2, sm: 4 } }}> 

          {weather && location && (
            <Box>
              <Typography variant="h5" component="h1" gutterBottom>
                თქვენი ლოკაცია
              </Typography>
              <Typography variant="h6" color="text.secondary">
                {weather.location.name}, {weather.location.country}
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 3 }} /> 

          {weather && (
            <Box>
              <Typography variant="h6" gutterBottom>
                ამჟამინდელი ამინდი
              </Typography>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                  <Box
                    component="img"
                    src={weather.current.condition.icon}
                    alt={weather.current.condition.text}
                    sx={{ width: 100, height: 100 }}
                  />
                </Grid>
                <Grid item xs={12} sm={8}>
                  <Typography variant="h3" component="div">
                    {weather.current.temp_c}°C
                  </Typography>
                  <Typography variant="h6" color="text.secondary">
                    {weather.current.condition.text}
                  </Typography>
                  <Typography variant="body1" sx={{ mt: 1 }}>
                    ტენიანობა: {weather.current.humidity}%
                  </Typography>
                  <Typography variant="body1">
                    ქარი: {weather.current.wind_kph} კმ/სთ
                  </Typography>
                  
                </Grid>
              </Grid>
            </Box>
          )}
          
          <Divider sx={{ my: 3 }} />

          {weather && (
            <Box>
              <Typography variant="h6" gutterBottom>
                3 დღის პროგნოზი
              </Typography>
              <Grid container spacing={2}>
                {weather.forecast.forecastday.map((day) => (
                  <Grid item xs={12} sm={4} key={day.date_epoch}>
                    <Paper elevation={2} sx={{ p: 2, textAlign: 'center', height: '100%' }}>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {new Date(day.date).toLocaleDateString('ka-GE', { weekday: 'long' })}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {day.date}
                      </Typography>
                      <Box
                        component="img"
                        src={day.day.condition.icon}
                        alt={day.day.condition.text}
                        sx={{ width: 64, height: 64, my: 1 }}
                      />
                      <Typography variant="body1" fontWeight="bold">
                        მაქს: {day.day.maxtemp_c}°C
                      </Typography>
                      <Typography variant="body1" color="text.secondary">
                        მინ: {day.day.mintemp_c}°C
                      </Typography>
                    </Paper>
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

        </CardContent>
      </Card>
    </Container>
  )
}

export default App
