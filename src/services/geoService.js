import axios from 'axios';

const API_KEY = import.meta.env.VITE_GEOAPIFY_API_KEY;
const BASE_URL = 'https://api.geoapify.com/v2';

export const getNearbyHotels = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing.");
    return [];
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'accommodation.hotel',
        filter: `circle:${lon},${lat},5000`,
        bias: `proximity:${lon},${lat}`,
        limit: 20,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        hotelId: feature.properties.place_id,
        name: feature.properties.name || 'Unnamed Hotel',
        address: feature.properties.address_line2,
        distance: (feature.properties.distance / 1000).toFixed(1),
        rating: (Math.random() * 2 + 3).toFixed(1), // Geoapify doesn't always provide ratings
        lat: feature.properties.lat,
        lon: feature.properties.lon,
        isExternal: true
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching hotels from Geoapify:", error);
    return [];
  }
};

export const getNearbyRestaurants = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing.");
    return [];
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'catering.restaurant',
        filter: `circle:${lon},${lat},5000`,
        bias: `proximity:${lon},${lat}`,
        limit: 20,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        id: feature.properties.place_id,
        name: feature.properties.name || 'Unnamed Restaurant',
        cuisine: feature.properties.categories[0].split('.').pop().replace('_', ' '),
        address: feature.properties.address_line2,
        rating: (Math.random() * 1.5 + 3.5).toFixed(1),
        price: '$'.repeat(Math.floor(Math.random() * 3) + 1),
        lat: feature.properties.lat,
        lon: feature.properties.lon
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching restaurants from Geoapify:", error);
    return [];
  }
};

export const getGeocode = async (city) => {
  if (!API_KEY) return null;
  try {
    const response = await axios.get(`https://api.geoapify.com/v1/geocode/search`, {
      params: {
        text: city,
        apiKey: API_KEY
      }
    });
    if (response.data.features && response.data.features.length > 0) {
      const { lat, lon } = response.data.features[0].properties;
      return { lat, lon };
    }
    return null;
  } catch (error) {
    console.error("Geocoding error:", error);
    return null;
  }
};

export const getNearbyLandmarks = async (lat, lon) => {
  if (!API_KEY) {
    console.warn("Geoapify API key is missing.");
    return [];
  }

  try {
    const response = await axios.get(`${BASE_URL}/places`, {
      params: {
        categories: 'tourism.attraction,tourism.sights,entertainment.culture',
        filter: `circle:${lon},${lat},10000`,
        bias: `proximity:${lon},${lat}`,
        limit: 10,
        apiKey: API_KEY
      }
    });

    if (response.data && response.data.features) {
      return response.data.features.map(feature => ({
        id: feature.properties.place_id,
        name: feature.properties.name || 'Interesting Place',
        category: feature.properties.categories[0].split('.').pop().replace('_', ' '),
        address: feature.properties.address_line2,
        lat: feature.properties.lat,
        lon: feature.properties.lon
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching landmarks from Geoapify:", error);
    return [];
  }
};
