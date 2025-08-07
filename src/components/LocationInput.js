
import React, { useState } from 'react';

const LocationInput = ({ setLocation }) => {
  const [input, setInput] = useState('');

  const handleSearch = () => {
    if (input.trim() !== '') {
      setLocation(input.trim());
      setInput('');
    }
  };

  return (
    <div className="flex justify-center gap-2">
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Enter your location or topic..."
        className="p-2 w-72 border rounded-md"
      />
      <button
        onClick={handleSearch}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Search
      </button>
    </div>
  );
};

export default LocationInput;
