
import "./index.css";

function App() {
  return (
    <div className="app">
      {/* Navigation */}
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">S</div>
          <strong>SafeRoute Nepal</strong>
        </div>

        <nav className="navigation">
          <a className="active" href="#map">Map</a>
          <a href="#reports">Reports</a>
          <a href="#report">Report a Disaster</a>
        </nav>

        <div className="auth-buttons">
          <a href="#login">Log in</a>
          <button>Sign up</button>
        </div>
      </header>

      {/* Main content */}
      <main className="main-content">
        <section className="page-heading">
          <h1>Road warnings map</h1>
          <p>Check for road disruptions before you travel.</p>
        </section>

        {/* Route search */}
        <section className="route-search">
          <div className="location-field">
            <label>Starting location</label>
            <input
              type="text"
              placeholder="◎  Current location"
            />
          </div>

          <div className="location-field">
            <label>Destination</label>
            <input
              type="text"
              placeholder="⌕  Search for a place"
            />
          </div>

          <button className="search-button">
            Search Route
          </button>
        </section>

        {/* Map placeholder */}
        <section className="map-area" id="map">
          <div className="map-placeholder">
            <div className="placeholder-icon">⌖</div>
            <h2>Map will appear here</h2>
            <p>
              The interactive Nepal road map will be integrated
              in a later development stage.
            </p>
          </div>

          <div className="map-controls">
            <button>+</button>
            <button>−</button>
            <button>◎</button>
          </div>

          <div className="map-attribution">
            Map integration coming soon
          </div>
        </section>

        {/* Map key */}
        <footer className="map-footer">
          <strong>Map key</strong>
          <span><i className="dot landslide"></i> Landslide</span>
          <span><i className="dot flood"></i> Flood</span>
          <span><i className="dot blockage"></i> Road blockage</span>
          <span><i className="dot current"></i> Current location</span>
        </footer>
      </main>
    </div>
  );
}

export default App;
