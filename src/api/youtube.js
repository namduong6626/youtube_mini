import axios from 'axios';
import { getApiKey } from '../localStorage';

export const searchVideos = async (searchTerm, pageToken = '') => {
    // 1. Lấy key từ localStorage (người dùng nhập ở AuthForm)
    const currentKey = getApiKey();

    // 2. Nếu không có key thì báo lỗi
    if (!currentKey) {
        throw new Error("Chưa có API Key!");
    }

    // 3. Gọi API của Google
    return await axios.get('https://www.googleapis.com/youtube/v3/search', {
        params: {
            part: 'snippet',
            maxResults: 12,
            key: currentKey, // Dùng key ở đây
            q: searchTerm,
            type: 'video',
            pageToken: pageToken
        }
    });
};