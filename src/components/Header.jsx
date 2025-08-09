import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import NewspaperIcon from '@mui/icons-material/Newspaper';

const Header = () => {
  return (
    <AppBar position="static" color="primary" elevation={0}>
      <Container maxWidth="lg">
        <Toolbar sx={{ py: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <NewspaperIcon sx={{ mr: 1.5, fontSize: 32 }} />
            <Typography
              variant="h4"
              component="h1"
              sx={{
                fontWeight: 700,
                letterSpacing: '-0.02em',
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'baseline' },
                gap: { xs: 0, sm: 1 },
              }}
            >
              <span>NYT</span>
              <Typography 
                component="span" 
                variant="h6" 
                sx={{ 
                  fontWeight: 400,
                  opacity: 0.9,
                  letterSpacing: 0,
                }}
              >
                Article Search
              </Typography>
            </Typography>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;