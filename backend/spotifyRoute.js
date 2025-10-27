const express = require('express');
const axios = require('axios');
const querystring = require('querystring');
require('dotenv').config();

const router = express.Router();

// get Spotify credentials from env
const CLIENT_ID = process.env.SPOTIFY_CLIENT_ID;
const CLIENT_SECRET = process.env.SPOTIFY_CLIENT_SECRET;

// get Spotify access token
async function getSpotifyToken() {
  const response = await axios.post(
    "https://accounts.spotify.com/api/token",
    querystring.stringify({ grant_type: "client_credentials" }),
    {
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Authorization": "Basic " + Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64")
      }
    }
  );
  return response.data.access_token;
}

// route: get token (for testing)
router.get("/token", async (req, res) => {
  try {
    const access_token = await getSpotifyToken();
    res.json({ access_token });
  } catch (error) {
    console.error("Error fetching Spotify token:", error.message);
    res.status(500).json({ error: "Failed to get Spotify token" });
  }
});

// route: search songs
router.get("/search", async (req, res) => {
  try {
    const query = req.query.query;
    if (!query) return res.status(400).json({ error: "Missing search query" });

    const token = await getSpotifyToken();

    const response = await axios.get(
      `https://api.spotify.com/v1/search?q=${encodeURIComponent(query)}&type=track&limit=20`,
      {
        headers: { Authorization: `Bearer ${token}` }
      }
    );

    // simplify for frontend
    const tracks = response.data.tracks.items.map(track => ({
      id: track.id,
      name: track.name,
      artist: track.artists.map(a => a.name).join(', '),
      album: track.album.name,
      image: track.album.images[0]?.url,
      preview: track.preview_url,
      spotifyUrl: track.external_urls.spotify
    }));

    res.json(tracks);
  } catch (error) {
    console.error("Error searching Spotify tracks:", error.message);
    res.status(500).json({ error: "Failed to search songs" });
  }
});

module.exports = router;
