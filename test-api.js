// Skrip sederhana untuk menguji API NYT
import axios from 'axios';

const API_KEY = 'NWEuKn3LvoqUDEVtn4TxpFz7MAusporR';
const query = 'technology'; // Kata kunci pencarian untuk pengujian

async function testNytApi() {
  try {
    const response = await axios.get('https://api.nytimes.com/svc/search/v2/articlesearch.json', {
      params: {
        'q': query,
        'page': 0,
        'api-key': API_KEY
      }
    });
    
    console.log('API Response Status:', response.status);
    console.log('Status:', response.data.status);
    console.log('Copyright:', response.data.copyright);
    
    // Memeriksa struktur respons
    console.log('\nResponse Structure:');
    console.log('response.data keys:', Object.keys(response.data));
    console.log('response.data.response keys:', Object.keys(response.data.response));
    console.log('\nMeta info:', response.data.response.meta);
    console.log('Number of docs:', response.data.response?.docs?.length);
    
    // Tampilkan informasi singkat tentang artikel pertama jika ada
    if (response.data.response?.docs?.length > 0) {
      const firstArticle = response.data.response.docs[0];
      console.log('\nFirst Article Info:');
      console.log('Headline:', firstArticle.headline?.main);
      console.log('Snippet:', firstArticle.snippet);
      console.log('Web URL:', firstArticle.web_url);
    } else {
      console.log('\nNo articles found!');
    }
  } catch (error) {
    console.error('Error fetching articles:');
    if (error.response) {
      // Respons diterima tapi dengan status error
      console.error('Status:', error.response.status);
      console.error('Data:', error.response.data);
    } else if (error.request) {
      // Tidak ada respons yang diterima
      console.error('No response received:', error.request);
    } else {
      // Error lainnya
      console.error('Error message:', error.message);
    }
  }
}

testNytApi();