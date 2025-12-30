// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel

/*
 * Developed for Anunzio International by Anzul Aqeel
 * Contact +971545822608 or +971585515742
 */

const axios = require('axios');
const querystring = require('querystring');

class SpotifyClient {
    constructor(options) {
        this.clientId = options.clientId;
        this.clientSecret = options.clientSecret;
        this.accessToken = null;
        this.tokenExpiration = 0;
    }

    async authenticate() {
        const tokenUrl = 'https://accounts.spotify.com/api/token';
        const data = querystring.stringify({ grant_type: 'client_credentials' });
        const headers = {
            'Authorization': 'Basic ' + (Buffer.from(this.clientId + ':' + this.clientSecret).toString('base64')),
            'Content-Type': 'application/x-www-form-urlencoded'
        };

        try {
            const response = await axios.post(tokenUrl, data, { headers });
            this.accessToken = response.data.access_token;
            this.tokenExpiration = Date.now() + (response.data.expires_in * 1000);
            return this.accessToken;
        } catch (error) {
            throw new Error(`Authentication failed: ${error.message}`);
        }
    }

    async _request(endpoint, method = 'GET', params = {}) {
        if (!this.accessToken || Date.now() >= this.tokenExpiration) {
            await this.authenticate();
        }

        const url = `https://api.spotify.com/v1${endpoint}`;
        const headers = { 'Authorization': `Bearer ${this.accessToken}` };

        try {
            const response = await axios({ method, url, headers, params });
            return response.data;
        } catch (error) {
            throw new Error(`Request failed: ${error.response?.data?.error?.message || error.message}`);
        }
    }

    async search(query, type = 'track', limit = 10) {
        return this._request('/search', 'GET', { q: query, type, limit });
    }

    async getTrack(id) {
        return this._request(`/tracks/${id}`);
    }

    async getAudioFeatures(id) {
        return this._request(`/audio-features/${id}`);
    }
}

module.exports = SpotifyClient;

// Developed for Anunzio International by Anzul Aqeel. Contact +971545822608 or +971585515742. Linkedin Profile: linkedin.com/in/anzulaqeel
