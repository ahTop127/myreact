import React, { useState } from 'react';
import { Search, Navigation, Loader2 } from 'lucide-react';

function LocationSwitcher({ 
  locations, 
  onLocationChange, 
  onUseCurrentLocation, 
  locationError,
  isLocating
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  // Filter locations based on search term (AC4, AC6)
  const filteredLocations = searchTerm.trim() === '' 
    ? [] 
    : locations.filter(loc => 
        loc.name.toLowerCase().includes(searchTerm.toLowerCase())
      );

  const handleSelect = (loc) => {
    onLocationChange(loc.id);
    setSearchTerm(loc.name);
    setIsDropdownVisible(false);
  };

  const handleSearchClick = () => {
    // AC5: If there's a match, select the first one on search click
    if (filteredLocations.length > 0) {
      handleSelect(filteredLocations[0]);
    } else if (searchTerm.trim() !== '') {
      setIsDropdownVisible(true); // Show "No location found" if no match
    }
  };

  return (
    <header className="location-header">
      <div className="brand">AETHER</div>
      
      <div className="location-controls">
        <div className="search-container">
          <label className="search-label">SEARCH YOUR CITY:</label>
          <div className="search-input-wrapper">
            <Search size={24} strokeWidth={1.5} className="search-icon" />
            <input 
              type="text" 
              className="search-input"
              placeholder="e.g. Shah Alam, Penang..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setIsDropdownVisible(true);
              }}
              onFocus={() => setIsDropdownVisible(true)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearchClick()}
            />
            <button className="search-btn" onClick={handleSearchClick}>SEARCH</button>
          </div>

          {isDropdownVisible && searchTerm.trim() !== '' && filteredLocations.length > 0 && (
            <ul className="search-results">
              {filteredLocations.map(loc => (
                <li key={loc.id} onClick={() => handleSelect(loc)}>
                  {loc.name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button 
          className="use-location-btn" 
          onClick={onUseCurrentLocation}
          disabled={isLocating}
          title="Use current location"
        >
          {isLocating ? (
            <Loader2 size={24} strokeWidth={1.5} className="animate-spin" />
          ) : (
            <Navigation size={24} strokeWidth={1.5} />
          )}
          <span>{isLocating ? 'LOCATING...' : 'USE MY CURRENT LOCATION'}</span>
        </button>
      </div>

      {/* AC3: 拒绝定位权限时的错误消息 */}
      {locationError && (
        <div className="location-error-msg">
          <span className="error-icon">⚠️</span>
          {locationError}
        </div>
      )}
    </header>
  );
}

export default LocationSwitcher;
