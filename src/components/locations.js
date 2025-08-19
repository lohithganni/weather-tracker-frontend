import { useEffect, useState } from "react";
import { Modal, Button, Row, Col, Card } from "react-bootstrap";
import "./locations.css";

const Locations = () => {
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [weatherData, setWeatherData] = useState(null);

  useEffect(() => {
    const fetchLocations = async () => {
      try {
        console.log('Attempting to fetch locations');
        const response = await fetch(`https://nimbustracker.onrender.com/api/locations`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json'
          },
          credentials: 'include',
        });

        if (response.ok) {
          const data = await response.json();
          setLocations(data || []);
          setIsAuthenticated(true);
        } else {
          console.error('Fetch failed - User not authenticated');
          setIsAuthenticated(false);
        }
      } catch (error) {
        console.error('Error fetching locations:', error);
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };
    fetchLocations();
  }, []);

  const fetchWeatherData = async (location) => {
    try {
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=6fe192e0b03245b6afa142159240407&q=${location}&aqi=yes`
      );
      if (response.ok) {
        const data = await response.json();
        setWeatherData(data);
      }
    } catch (error) {
      console.error('Error fetching weather data:', error);
    }
  };

  const handleCardClick = async (location) => {
    setSelectedLocation(location);
    setShowModal(true);
    await fetchWeatherData(location);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedLocation(null);
    setWeatherData(null);
  };

  const deleteLocation = async (locationToDelete) => {
    try {
      const response = await fetch(`https://nimbustracker.onrender.com/api/locations`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({ location: locationToDelete })
      });
      
      if (response.ok) {
        setLocations(locations.filter(loc => loc !== locationToDelete));
        handleCloseModal();
      }
    } catch (error) {
      console.error('Error deleting location:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      {isAuthenticated ? (
        <div className="locations-container">
          <h3 className="locations-heading">Saved Locations</h3>
          
          {locations.length === 0 ? (
            <div className="no-locations">
              <p>No saved locations yet. Add some locations to see them here!</p>
            </div>
          ) : (
            <Row className="locations-grid">
              {locations.map((location, index) => (
                <Col xs={12} sm={6} md={4} lg={3} key={index} className="mb-3">
                  <Card 
                    className="location-card" 
                    onClick={() => handleCardClick(location)}
                  >
                    <Card.Body>
                      <Card.Title className="location-name">
                        {location}
                      </Card.Title>
                      <Card.Text className="location-subtitle">
                        Click for weather details
                      </Card.Text>
                    </Card.Body>
                  </Card>
                </Col>
              ))}
            </Row>
          )}

          {/* Weather Modal */}
          <Modal show={showModal} onHide={handleCloseModal} size="lg" centered>
            <Modal.Header closeButton>
              <Modal.Title>
                {selectedLocation}
              </Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {weatherData ? (
                <div className="weather-details">
                  <Row>
                    <Col md={6}>
                      <div className="current-weather">
                        <div className="weather-main">
                          <img 
                            src={weatherData.current.condition.icon} 
                            alt={weatherData.current.condition.text}
                            className="weather-icon"
                          />
                          <div className="temperature">
                            {Math.round(weatherData.current.temp_c)}°C
                          </div>
                        </div>
                        <div className="weather-condition">
                          {weatherData.current.condition.text}
                        </div>
                        <div className="feels-like">
                          Feels like {Math.round(weatherData.current.feelslike_c)}°C
                        </div>
                      </div>
                    </Col>
                    <Col md={6}>
                      <div className="weather-stats">
                        <div className="stat-item">
                          <span className="stat-label">Wind:</span>
                          <span className="stat-value">{weatherData.current.wind_kph} km/h</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Humidity:</span>
                          <span className="stat-value">{weatherData.current.humidity}%</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Visibility:</span>
                          <span className="stat-value">{weatherData.current.vis_km} km</span>
                        </div>
                        <div className="stat-item">
                          <span className="stat-label">Pressure:</span>
                          <span className="stat-value">{weatherData.current.pressure_mb} mb</span>
                        </div>
                      </div>
                    </Col>
                  </Row>
                  <div className="location-info mt-3">
                    <h6>Location Details:</h6>
                    <p><strong>Region:</strong> {weatherData.location.region}</p>
                    <p><strong>Country:</strong> {weatherData.location.country}</p>
                    <p><strong>Local Time:</strong> {weatherData.location.localtime}</p>
                  </div>
                </div>
              ) : (
                <div className="loading-weather">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading weather data...</span>
                  </div>
                </div>
              )}
            </Modal.Body>
            <Modal.Footer>
              <Button 
                variant="danger" 
                onClick={() => deleteLocation(selectedLocation)}
              >
                Delete Location
              </Button>
              <Button variant="secondary" onClick={handleCloseModal}>
                Close
              </Button>
            </Modal.Footer>
          </Modal>
        </div>
      ) : (
        <div className="not-authenticated">
          <div className="auth-message">
            <h4>🔒 Please log in to view your saved locations</h4>
            <p>Sign in to save and manage your favorite weather locations.</p>
          </div>
        </div>
      )}
    </>
  );
};

export default Locations;
