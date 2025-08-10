import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createEvent } from '../services/events';
import { auth } from '../firebase';

// Helper function to geocode address using OpenStreetMap Nominatim API
async function geocodeAddress(address) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`;
  const response = await fetch(url);
  const data = await response.json();
  if (data && data.length > 0) {
    return {
      lat: parseFloat(data[0].lat),
      lng: parseFloat(data[0].lon),
    };
  }
  throw new Error('Address not found');
}

// Helper function to fetch address suggestions
async function fetchAddressSuggestions(query) {
  if (!query) return [];
  const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&addressdetails=1&limit=5`;
  const response = await fetch(url);
  const data = await response.json();
  return data;
}

export default function CreateEvent() {
  const { groupId } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Fetch suggestions as user types
  const handleAddressChange = async (e) => {
    const value = e.target.value;
    setAddress(value);
    if (value.length > 2) {
      const results = await fetchAddressSuggestions(value);
      setSuggestions(results);
      setShowSuggestions(true);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setAddress(suggestion.display_name);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const user = auth.currentUser;
    if (!user) return alert('You must be signed in.');

    setLoading(true);
    try {
      const { lat, lng } = await geocodeAddress(address);

      await createEvent({
        title,
        description,
        date: new Date(date),
        groupId,
        lat,
        lng,
        userId: user.uid
      });

      navigate(`/groups/${groupId}`);
    } catch (err) {
      alert('Could not find location for the given address.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-4">
      <h1 className="text-lg font-bold mb-4">Create Event</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          placeholder="Event title"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <textarea
          placeholder="Description"
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <input
          type="datetime-local"
          value={date}
          onChange={e => setDate(e.target.value)}
          className="border p-2 w-full"
          required
        />
        <div style={{ position: "relative" }}>
          <input
            type="text"
            placeholder="Address"
            value={address}
            onChange={handleAddressChange}
            className="border p-2 w-full"
            required
            autoComplete="off"
            onFocus={() => address.length > 2 && setShowSuggestions(true)}
            onBlur={() => setTimeout(() => setShowSuggestions(false), 100)}
          />
          {showSuggestions && suggestions.length > 0 && (
            <ul
              style={{
                position: "absolute",
                zIndex: 10,
                background: "#fff",
                border: "1px solid #ccc",
                width: "100%",
                maxHeight: 180,
                overflowY: "auto",
                margin: 0,
                padding: 0,
                listStyle: "none"
              }}
            >
              {suggestions.map((s, idx) => (
                <li
                  key={idx}
                  onMouseDown={() => handleSuggestionClick(s)}
                  style={{
                    padding: "8px",
                    cursor: "pointer",
                    borderBottom: "1px solid #eee"
                  }}
                >
                  {s.display_name}
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit" className="bg-blue-500 text-white p-2 rounded" disabled={loading}>
          {loading ? "Creating..." : "Create Event"}
        </button>
      </form>
    </div>
  );
}