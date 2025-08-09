import axios from 'axios';

// Buat instance axios dengan base URL API NYT
const nytApi = axios.create({
  baseURL: 'https://api.nytimes.com/svc/search/v2',
});

// Fungsi untuk mencari artikel berdasarkan kata kunci
export const searchArticles = async (query, page = 0) => {
  try {
    // API key dari variabel lingkungan
    const API_KEY = import.meta.env.VITE_NYT_API_KEY;
    
    const response = await nytApi.get('/articlesearch.json', {
      params: {
        'q': query,
        'page': page,
        'api-key': API_KEY
      }
    });
    
    return response.data;
  } catch (error) {
    console.error('Error fetching articles:', error);
    throw error;
  }
};

export default nytApi;