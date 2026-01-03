import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Home() {
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('');
  const navigate = useNavigate();

  const cities = ['Hyderabad', 'Bangalore', 'Chennai'];
  const languages = ['TELUGU', 'HINDI'];

  const handleSearch = () => {
    if (selectedCity) {
      const params = new URLSearchParams();
      params.append('city', selectedCity);
      if (selectedLanguage) {
        params.append('language', selectedLanguage);
      }
      navigate(`/movies?${params.toString()}`);
    }
  };

  return (
    <div className="main-content">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                <h1 className="card-title text-center mb-4">Welcome to BookMyShow</h1>
                <p className="text-center text-muted mb-4">
                  Book your favorite movies in your city
                </p>

                <div className="mb-4">
                  <label htmlFor="city" className="form-label fw-bold">
                    Select City
                  </label>
                  <select
                    id="city"
                    className="form-select form-select-lg"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  >
                    <option value="">Choose a city...</option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="language" className="form-label fw-bold">
                    Filter by Language (Optional)
                  </label>
                  <select
                    id="language"
                    className="form-select form-select-lg"
                    value={selectedLanguage}
                    onChange={(e) => setSelectedLanguage(e.target.value)}
                  >
                    <option value="">All Languages</option>
                    {languages.map((lang) => (
                      <option key={lang} value={lang}>
                        {lang}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="d-grid">
                  <button
                    className="btn btn-primary btn-lg"
                    onClick={handleSearch}
                    disabled={!selectedCity}
                  >
                    Search Movies
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;

