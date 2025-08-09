import { useState } from 'react';
import { Box, TextField, Button, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', sm: 'row' },
        alignItems: 'center',
        gap: 2,
        width: '100%',
        maxWidth: '800px',
        margin: '0 auto',
        p: 2,
      }}
    >
      <TextField
        fullWidth
        variant="outlined"
        placeholder="Search articles..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: '#5472d3' }} />
            </InputAdornment>
          ),
          sx: {
            color: '#ffffff',
            '& .MuiOutlinedInput-notchedOutline': {
              borderColor: 'rgba(74, 81, 163, 0.5)',
            },
            '&:hover .MuiOutlinedInput-notchedOutline': {
              borderColor: '#4a51a3',
            },
            '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
              borderColor: '#5472d3',
            },
            '&::placeholder': {
              color: '#b0bec5',
              opacity: 1,
            },
          },
        }}
        sx={{ 
          flexGrow: 1,
          '& .MuiInputLabel-root': {
            color: '#b0bec5',
          },
          '& .MuiInputBase-input': {
            color: '#ffffff',
          },
        }}
      />
      <Button
        type="submit"
        variant="contained"
        color="primary"
        size="large"
        disabled={!query.trim()}
        sx={{
          minWidth: { xs: '100%', sm: '120px' },
          height: '56px',
          background: 'linear-gradient(90deg, #1a237e 30%, #0d47a1 90%)',
          boxShadow: '0 4px 10px rgba(26, 35, 126, 0.3)',
          '&:hover': {
            background: 'linear-gradient(90deg, #0d47a1 30%, #1a237e 90%)',
            boxShadow: '0 6px 15px rgba(26, 35, 126, 0.4)',
          },
        }}
      >
        Search
      </Button>
    </Box>
  );
};

export default SearchBar;