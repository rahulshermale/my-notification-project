
import React, { useState } from 'react';
import TimeCountry from './TimeCountry';


function SelectTimezone() {

    const [selectedCountry, setSelectedCountry] = useState('');

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
  };

  return (
    <div>
      <h1>Select a Country</h1>
      <TimeCountry selectedCountry={selectedCountry} onSelect={handleCountrySelect} />
      { <p>{selectedCountry}</p>}
        <br />
     
      {/* { <p>{selectedCountry}</p>} */}
    </div>
  );
}

export default SelectTimezone