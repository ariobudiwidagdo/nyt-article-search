import { Container, Typography, Box, Paper } from '@mui/material';
import SearchBar from './SearchBar';
import ArticleList from './ArticleList';
import Pagination from './Pagination';
import useArticleSearch from '../hooks/useArticleSearch';

const HomePage = () => {
  const {
    articles,
    loading,
    error,
    searchQuery,
    page,
    totalPages,
    totalResults,
    handleSearch,
    handlePageChange,
  } = useArticleSearch();

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4, textAlign: 'center' }}>
        <Typography 
          variant="h3" 
          component="h2" 
          gutterBottom
          sx={{ 
            fontWeight: 700,
            mb: 2,
          }}
        >
          Search New York Times Articles
        </Typography>
        <Typography 
          variant="subtitle1" 
          color="text.secondary"
          sx={{ 
            maxWidth: '700px',
            mx: 'auto',
            mb: 3,
          }}
        >
          Enter a keyword to search for articles from The New York Times archive. 
          Browse through thousands of articles and discover world-class journalism.
        </Typography>
      </Box>

      <Paper 
        elevation={3} 
        sx={{ 
          p: { xs: 2, md: 3 }, 
          mb: 4, 
          borderRadius: 2,
          background: 'linear-gradient(135deg, #1a237e 0%, #121212 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        }}
      >
        <SearchBar onSearch={handleSearch} />
      </Paper>

      {searchQuery && (
        <Box sx={{ mb: 2 }}>
          <Typography variant="h5" component="h3" gutterBottom>
            {loading ? 'Searching...' : `Results for "${searchQuery}"`}
          </Typography>
        </Box>
      )}

      <ArticleList 
        articles={articles} 
        loading={loading} 
        error={error} 
      />

      {articles.length > 0 && (
        <Pagination
          page={page}
          totalPages={totalPages}
          totalResults={totalResults}
          onPageChange={handlePageChange}
        />
      )}
    </Container>
  );
};

export default HomePage;