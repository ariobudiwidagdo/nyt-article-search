import { Box, Container, Typography, Link } from '@mui/material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        mt: 'auto',
        backgroundColor: (theme) => theme.palette.grey[100],
        borderTop: '1px solid',
        borderColor: 'divider',
      }}
    >
      <Container maxWidth="lg">
        <Typography variant="body2" color="text.secondary" align="center">
          {'Data provided by '}
          <Link
            color="inherit"
            href="https://developer.nytimes.com/"
            target="_blank"
            rel="noopener noreferrer"
            underline="hover"
          >
            The New York Times API
          </Link>
          {' © '}
          {new Date().getFullYear()}
        </Typography>
        <Typography variant="caption" color="text.secondary" align="center" display="block" sx={{ mt: 1 }}>
          This is a demo application. All content belongs to their respective owners.
        </Typography>
      </Container>
    </Box>
  );
};

export default Footer;