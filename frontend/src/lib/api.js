const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://127.0.0.1:8000';

/**
 * Fetches the active profile picture from the backend API
 * @returns {Promise<Object>} The profile picture data
 */
export const fetchActiveProfilePicture = async () => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/profile-pictures/active/`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching profile picture:', {
      message: error.message,
      stack: error.stack,
      url: `${BACKEND_URL}/api/profile-pictures/active/`,
      timestamp: new Date().toISOString()
    });
    throw error;
  }
};

/**
 * Fetches experiences from the backend API
 * @param {number} limit - Number of experiences to fetch (default: 5)
 * @returns {Promise<Object>} The experiences data
 */
export const fetchExperiences = async (limit = 5) => {
  try {
    const response = await fetch(`${BACKEND_URL}/api/experiences/?limit=${limit}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching experiences:', {
      message: error.message,
      stack: error.stack,
      url: `${BACKEND_URL}/api/experiences/?limit=${limit}`,
      timestamp: new Date().toISOString()
    });
    throw error;
  }
};