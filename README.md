# Spotify Web API Lite (JS)

A minimalist Node.js wrapper for the Spotify Web API.

## Features

-   **Client Credentials Flow**: Authenticate without user login.
-   **Search**: Find tracks, artists, albums, or playlists.
-   **Audio Features**: Get detailed audio analysis for tracks.
-   **Lightweight**: Zero fluff, just the essentials.

## Installation

```bash
npm install
```

## Usage

```javascript
const SpotifyClient = require('./index');
require('dotenv').config();

const client = new SpotifyClient({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET
});

async function main() {
    try {
        await client.authenticate();

        // Search for a track
        const results = await client.search('Bohemian Rhapsody', 'track');
        const track = results.tracks.items[0];
        console.log(`Found: ${track.name} by ${track.artists[0].name}`);

        // Get audio features
        const features = await client.getAudioFeatures(track.id);
        console.log(`Danceability: ${features.danceability}`);
        console.log(`Energy: ${features.energy}`);

    } catch (error) {
        console.error(error.message);
    }
}

main();
```

## Contact

Developed for Anunzio International by Anzul Aqeel.
Contact +971545822608 or +971585515742.

## License

MIT


---
### 🔗 Part of the "Ultimate Utility Toolkit"
This tool is part of the **[Anunzio International Utility Toolkit](https://github.com/anzulaqeel-anunzio/ultimate-utility-toolkit)**.
Check out the full collection of **180+ developer tools, scripts, and templates** in the master repository.

Developed for Anunzio International by Anzul Aqeel.
