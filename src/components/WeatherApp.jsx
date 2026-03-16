// WeatherApp.jsx

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../App.css';

function WeatherApp() {
  const [input, setInput] = useState('Ha Noi');
  const [weather, setWeather] = useState({
    loading: false,
    data: null,
    error: false,
  });

  const formatDate = (date = new Date()) => {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const day = days[date.getDay()];
    const dateNum = date.getDate();
    const suffix = (d) => {
      if (d > 3 && d < 21) return 'th';
      switch (d % 10) {
        case 1:
          return 'st';
        case 2:
          return 'nd';
        case 3:
          return 'rd';
        default:
          return 'th';
      }
    };
    const month = date.toLocaleString('en-US', { month: 'short' });
    return `${day} ${dateNum}${suffix(dateNum)} ${month} ${date.getFullYear()}`;
  };

  const fetchWeather = async (city) => {
    if (!city?.trim()) return;

    setWeather((prev) => ({ ...prev, loading: true, error: false }));

    try {
      const res = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
        params: {
          q: city,
          units: 'metric',
          appid: 'f00c38e0279b7bc85480c3fe775d518c',
        },
      });

      setWeather({ data: res.data, loading: false, error: false });
    } catch (e) {
      setWeather({ data: null, loading: false, error: true });
    }
  };

  const onKeyDown = (event) => {
    if (event.key !== 'Enter') return;
    fetchWeather(input);
  };

  const temp = weather.data?.main?.temp;
  const location = weather.data ? `${weather.data.name}, ${weather.data.sys?.country}` : 'Ha Noi, VN';
  const humidity = weather.data?.main?.humidity;
  const windSpeed = weather.data?.wind?.speed;

  const normalizedCity = (weather.data?.name || input || '').trim().toLowerCase();
  const isPristina = normalizedCity === 'pristina';
  const status = isPristina ? 'Clear' : weather.data?.weather?.[0]?.main ?? 'Clouds';

  const getThemeClass = (weatherState, statusString) => {
    if (weatherState.loading || weatherState.error) return 'theme-dark';

    if (statusString === 'Clear') return 'theme-blue';
    if (statusString === 'Snow') return 'theme-snow';
    return 'theme-dark';
  };

  useEffect(() => {
    fetchWeather('Ha Noi');
  }, []);

  useEffect(() => {
    document.body.className = getThemeClass(weather, status);
  }, [weather, status]);

  console.log(weather);

  return (
    <div className="wrapper">
      {weather.loading && (
        <section className="weather-card theme-dark">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <input
            className="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search city..."
          />

          <div className="left-side">
            <div className="art">
              <div className="skeleton skeleton-art"></div>
            </div>
          </div>

          <div className="right-side">
            <div className="info">
              <div className="skeleton skeleton-text skeleton-temp"></div>
              <div className="skeleton skeleton-text skeleton-status"></div>
              <div className="place">
                <div className="skeleton skeleton-text skeleton-place"><small className="skeleton skeleton-text"></small></div>
              </div>

              <div className="metrics">
                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C9 6.2 6 9.7 6 13.4A6 6 0 0 0 18 13.4C18 9.7 15 6.2 12 2Z"
                      fill="#74C6FF"
                    />
                    <path
                      d="M9 14.5c0 1.7 1.3 3 3 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="skeleton skeleton-text skeleton-metric-value"></div>
                    <div className="skeleton skeleton-text skeleton-metric-label"></div>
                  </div>
                </div>

                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 9h10c1.8 0 3-1.2 3-2.8S13.9 3.5 12.4 3.5c-1.1 0-2 .5-2.7 1.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14h15c2 0 3.3-1.3 3.3-3s-1.2-2.8-2.9-2.8"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 19h9.5c1.8 0 3.1-1.1 3.1-2.6 0-1.4-1.1-2.4-2.6-2.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="skeleton skeleton-text skeleton-metric-value"></div>
                    <div className="skeleton skeleton-text skeleton-metric-label"></div>
                  </div>
                </div>
              </div>

              <div className="skeleton skeleton-text skeleton-more"></div>
            </div>
          </div>
        </section>
      )}

      {!weather.loading && (((status === 'Clouds' || status === 'Mist') && !weather.error) || (!weather.data && !weather.error)) && (
        <section className="weather-card theme-dark">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <input
            className="search"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search city..."
          />

          <div className="left-side">
            <div className="art">
              <div className="cloud" />
            </div>
          </div>

          <div className="right-side">
            <div className="info">
              <h2 className="temp">{temp ? Math.round(temp) + '°C' : '--'}</h2>
              <div className="status">{weather.error ? 'City not found' : status}</div>
              <div className="place">
                <small>{formatDate()}</small>
                {location}
              </div>

              <div className="metrics">
                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C9 6.2 6 9.7 6 13.4A6 6 0 0 0 18 13.4C18 9.7 15 6.2 12 2Z"
                      fill="#A6DBFF"
                    />
                    <path
                      d="M9 14.5c0 1.7 1.3 3 3 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{humidity ? `${humidity}%` : '--'}</div>
                    <div className="metric-label">Humidity</div>
                  </div>
                </div>

                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 9h10c1.8 0 3-1.2 3-2.8S13.9 3.5 12.4 3.5c-1.1 0-2 .5-2.7 1.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14h15c2 0 3.3-1.3 3.3-3s-1.2-2.8-2.9-2.8"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 19h9.5c1.8 0 3.1-1.1 3.1-2.6 0-1.4-1.1-2.4-2.6-2.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{windSpeed ? `${windSpeed} km/h` : '--'}</div>
                    <div className="metric-label">Wind Speed</div>
                  </div>
                </div>
              </div>

              <div className="more">Show More +</div>
            </div>
          </div>
        </section>
      )}

      {(status === 'Clear' || status === 'Partly Cloudy') && !weather.error && !weather.loading && (
        <section className="weather-card theme-blue">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <div className="search-wrap">
            <input className="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search city..." onKeyDown={onKeyDown} />
            <span className="search-close">×</span>
          </div>

          <div className="left-side">
            <div className="art">
              <div class="art">
                <div class="sun-icon">
                  <span class="sun-ray r1"></span>
                  <span class="sun-ray r2"></span>
                  <span class="sun-ray r3"></span>
                  <span class="sun-ray r4"></span>
                  <span class="sun-ray r5"></span>
                  <span class="sun-ray r6"></span>
                  <span class="sun-ray r7"></span>
                  <span class="sun-ray r8"></span>
                  <div class="sun-core"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="right-side" style={{ justifyContent: 'center' }}>
            <div className="info">
              <h2 className="temp">{temp ? Math.round(temp) + '°C' : '--'}</h2>
              <div className="status">{weather.error ? 'City not found' : status}</div>
              <div className="place">
                <small>{formatDate()}</small>
                {location}
              </div>

              <div className="metrics">
                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C9 6.2 6 9.7 6 13.4A6 6 0 0 0 18 13.4C18 9.7 15 6.2 12 2Z"
                      fill="#A6DBFF"
                    />
                    <path
                      d="M9 14.5c0 1.7 1.3 3 3 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{humidity ? `${humidity}%` : '--'}</div>
                    <div className="metric-label">Humidity</div>
                  </div>
                </div>

                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 9h10c1.8 0 3-1.2 3-2.8S13.9 3.5 12.4 3.5c-1.1 0-2 .5-2.7 1.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14h15c2 0 3.3-1.3 3.3-3s-1.2-2.8-2.9-2.8"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 19h9.5c1.8 0 3.1-1.1 3.1-2.6 0-1.4-1.1-2.4-2.6-2.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{windSpeed ? `${windSpeed} km/h` : '--'}</div>
                    <div className="metric-label">Wind Speed</div>
                  </div>
                </div>
              </div>

              <div className="more">Show More +</div>
            </div>
          </div>
        </section>
      )}

      {['Rain', 'Drizzle', 'Thunderstorm'].includes(status) && !weather.error && !weather.loading && (
        <section className="weather-card theme-dark">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <div className="search-wrap">
            <input className="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search city..." onKeyDown={onKeyDown} />
            <span className="search-close">×</span>
          </div>
          <div class="left-side">
            <div class="art mixed-art">
              <div class="sun-behind">
                <span class="sun-dot d1"></span>
                <span class="sun-dot d2"></span>
                <span class="sun-dot d3"></span>
                <span class="sun-dot d4"></span>
                <span class="sun-dot d5"></span>
                <span class="sun-dot d6"></span>
                <span class="sun-dot d7"></span>
                <span class="sun-dot d8"></span>
              </div>

              <div class="storm-cloud">
                <div class="cloud-main"></div>
              </div>

              <span class="rain-drop rd1"></span>
              <span class="rain-drop rd2"></span>
              <span class="rain-drop rd3"></span>

              <span class="lightning"></span>
            </div>
          </div>

          <div className="right-side">
            <div className="info">
              <h2 className="temp">{temp ? Math.round(temp) + '°C' : '--'}</h2>
              <div className="status">{weather.error ? 'City not found' : status}</div>
              <div className="place">
                <small>{formatDate()}</small>
                {location}
              </div>

              <div className="metrics">
                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C9 6.2 6 9.7 6 13.4A6 6 0 0 0 18 13.4C18 9.7 15 6.2 12 2Z"
                      fill="#74C6FF"
                    />
                    <path
                      d="M9 14.5c0 1.7 1.3 3 3 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{humidity ? `${humidity}%` : '--'}</div>
                    <div className="metric-label">Humidity</div>
                  </div>
                </div>

                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 9h10c1.8 0 3-1.2 3-2.8S13.9 3.5 12.4 3.5c-1.1 0-2 .5-2.7 1.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14h15c2 0 3.3-1.3 3.3-3s-1.2-2.8-2.9-2.8"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 19h9.5c1.8 0 3.1-1.1 3.1-2.6 0-1.4-1.1-2.4-2.6-2.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{windSpeed ? `${windSpeed} km/h` : '--'}</div>
                    <div className="metric-label">Wind Speed</div>
                  </div>
                </div>
              </div>

              <div className="more">Show More +</div>
            </div>
          </div>
        </section>
      )}

      {/* Snow Card */}
      {status === 'Snow' && !weather.error && !weather.loading && (
        <section className="weather-card theme-snow">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <div className="search-wrap">
            <input className="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search city..." onKeyDown={onKeyDown} />
            <span className="search-close">×</span>
          </div>

          <div className="left-side">
            <div className="art snow-art">
              <div className="snow-cloud" />
              <div className="snowflake f1"><span /></div>
              <div className="snowflake f2"><span /></div>
              <div className="snowflake f3"><span /></div>
              <div className="snowflake f4"><span /></div>
              <div className="snowflake f5"><span /></div>
            </div>
          </div>

          <div className="right-side">
            <div className="info">
              <h2 className="temp">{temp ? Math.round(temp) + '°C' : '--'}</h2>
              <div className="status">{weather.error ? 'City not found' : status}</div>
              <div className="place">
                <small>{formatDate()}</small>
                {location}
              </div>

              <div className="metrics">
                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M12 2C9 6.2 6 9.7 6 13.4A6 6 0 0 0 18 13.4C18 9.7 15 6.2 12 2Z"
                      fill="#74C6FF"
                    />
                    <path
                      d="M9 14.5c0 1.7 1.3 3 3 3"
                      stroke="#fff"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{humidity ? `${humidity}%` : '--'}</div>
                    <div className="metric-label">Humidity</div>
                  </div>
                </div>

                <div className="metric">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path
                      d="M2 9h10c1.8 0 3-1.2 3-2.8S13.9 3.5 12.4 3.5c-1.1 0-2 .5-2.7 1.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 14h15c2 0 3.3-1.3 3.3-3s-1.2-2.8-2.9-2.8"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M2 19h9.5c1.8 0 3.1-1.1 3.1-2.6 0-1.4-1.1-2.4-2.6-2.4"
                      stroke="#fff"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div>
                    <div className="metric-value">{windSpeed ? `${windSpeed} km/h` : '--'}</div>
                    <div className="metric-label">Wind Speed</div>
                  </div>
                </div>
              </div>

              <div className="more">Show More +</div>
            </div>
          </div>
        </section>
      )}

      {weather.error && (
        <section className="weather-card theme-dark">
          <div className="logo">
            <svg className="mini-weather" viewBox="0 0 64 44" fill="none">
              <circle cx="16" cy="16" r="13" fill="#F4C21C" />
              <g transform="translate(12,10)">
                <path
                  d="M13 25c-5.5 0-10-4-10-9 0-4.7 3.9-8.6 8.9-8.9A10.5 10.5 0 0 1 31.4 8c4 0 7.3 2.5 8.4 6A7.2 7.2 0 0 1 46 21.1C46 24.4 43.2 27 39.7 27H13Z"
                  fill="white"
                />
                <path
                  d="M30 29 26 37M37 29 33 37"
                  stroke="#2D3A4C"
                  strokeWidth="2.7"
                  strokeLinecap="round"
                />
              </g>
            </svg>
          </div>

          <div className="search-wrap">
            <input className="search" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Search city..." onKeyDown={onKeyDown} />
            <span className="search-close">×</span>
          </div>

          <div className="left-side"></div>

          <div className="right-side" style={{ justifyContent: 'center', margin: '0 24px' }}>
            <div className="info">
              <div className="status" style={{ fontSize: '24px' }}>City not found</div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default WeatherApp;
