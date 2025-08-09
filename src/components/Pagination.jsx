import { Box, Pagination as MuiPagination, Typography } from '@mui/material';

const Pagination = ({ page, totalPages, totalResults, onPageChange }) => {
  // Jika tidak ada hasil, jangan tampilkan pagination
  if (totalResults === 0 || totalPages === 0) {
    return null;
  }

  // Handler untuk perubahan halaman
  const handleChange = (event, value) => {
    onPageChange(value - 1); // API NYT menggunakan indeks 0, UI menggunakan indeks 1
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        justifyContent: 'space-between',
        mt: 4,
        mb: 2,
        gap: 2,
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Showing page {page + 1} of {Math.min(totalPages, 100)} {/* NYT API membatasi hingga 100 halaman */}
        <Typography component="span" variant="body2" color="text.secondary" sx={{ ml: 1 }}>
          ({totalResults.toLocaleString()} results)
        </Typography>
      </Typography>

      <MuiPagination
        count={Math.min(totalPages, 100)} // NYT API membatasi hingga 100 halaman
        page={page + 1} // Konversi dari indeks 0 ke indeks 1 untuk UI
        onChange={handleChange}
        color="primary"
        size="large"
        showFirstButton
        showLastButton
        sx={{
          '& .MuiPaginationItem-root': {
            fontWeight: 500,
            color: '#b0bec5',
            borderColor: 'rgba(74, 81, 163, 0.3)',
          },
          '& .MuiPaginationItem-page.Mui-selected': {
            background: 'linear-gradient(135deg, #1a237e 0%, #0d47a1 100%)',
            color: '#ffffff',
            fontWeight: 700,
            boxShadow: '0 2px 8px rgba(26, 35, 126, 0.3)',
          },
          '& .MuiPaginationItem-page:hover': {
            backgroundColor: 'rgba(74, 81, 163, 0.2)',
          },
          '& .MuiPaginationItem-icon': {
            color: '#5472d3',
          },
        }}
      />
    </Box>
  );
};

export default Pagination;