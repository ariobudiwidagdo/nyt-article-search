import { Grid, Box, Typography, CircularProgress } from '@mui/material';
import ArticleCard from './ArticleCard';

const ArticleList = ({ articles, loading, error }) => {
  // Tampilkan loading spinner jika sedang memuat data
  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', my: 4 }}>
        <CircularProgress />
      </Box>
    );
  }

  // Tampilkan pesan error jika terjadi kesalahan
  if (error) {
    return (
      <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography color="error" variant="h6">
          Error: {error.message || 'Failed to load articles'}
        </Typography>
      </Box>
    );
  }

  // Tampilkan pesan jika tidak ada artikel yang ditemukan
  if (!articles || articles.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography variant="h6" color="text.secondary">
          No articles found. Try a different search term.
        </Typography>
      </Box>
    );
  }

  // Tampilkan daftar artikel dalam grid
  return (
    <Grid container spacing={3} sx={{ mt: 1 }}>
      {articles.map((article, index) => (
        <Grid item xs={12} sm={6} md={4} key={article._id || index}>
          <ArticleCard article={article} />
        </Grid>
      ))}
    </Grid>
  );
};

export default ArticleList;