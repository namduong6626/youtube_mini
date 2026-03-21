import axios from 'axios';

const KEY = 'AIzaSyCSomRsOLSPQsnykAJ5KQw1zBm8dwMbv74';

export default axios.create({
    baseURL: 'https://www.googleapis.com/youtube/v3',
    params: {
        part: 'snippet',
        maxResults: 12,
        key: KEY,
        type: 'video'
    }
});