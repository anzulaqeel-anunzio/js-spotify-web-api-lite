// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

const SpotifyClient = require('./index');
require('dotenv').config();

const client = new SpotifyClient({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET
});

(async () => {
    try {
        console.log("Authenticating...");
        await client.authenticate();
        console.log("Authenticated!");

        console.log("\nSearching for 'Imagine'...");
        const results = await client.search('Imagine', 'track', 1);
        if (results.tracks.items.length > 0) {
            const track = results.tracks.items[0];
            console.log(`Track: ${track.name}`);
            console.log(`Artist: ${track.artists[0].name}`);
            console.log(`Album: ${track.album.name}`);
        } else {
            console.log("No tracks found.");
        }

    } catch (error) {
        console.error("Error:", error.message);
    }
})();

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
