import { Card, CardContent, CardActionArea, Typography, Box, Chip } from '@mui/material';
import { formatDate } from '../utils/formatters';

const ArticleCard = ({ article }) => {
  // Ekstrak data yang diperlukan dari artikel
  const {
    headline,
    byline,
    pub_date,
    web_url,
    section_name,
    snippet,
  } = article;

  // Buka artikel di tab baru saat diklik
  const handleClick = () => {
    window.open(web_url, '_blank', 'noopener,noreferrer');
  };

  return (
    <Card 
      elevation={3}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        background: 'linear-gradient(145deg, #1e1e1e 0%, #0d1426 100%)',
        borderLeft: '3px solid #4a51a3',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 8px 20px rgba(26, 35, 126, 0.3)',
          borderLeft: '3px solid #5472d3',
        },
      }}
    >
      <CardActionArea 
        onClick={handleClick}
        sx={{ 
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'flex-start',
        }}
      >
        <CardContent sx={{ width: '100%', flexGrow: 1 }}>
          {section_name && (
            <Chip 
              label={section_name} 
              size="small" 
              color="secondary" 
              sx={{ 
                mb: 1.5, 
                fontWeight: 500, 
                background: 'linear-gradient(90deg, #1a237e 0%, #0d47a1 100%)',
                color: '#ffffff',
              }}
            />
          )}
          
          <Typography variant="h5" component="h2" gutterBottom sx={{ fontWeight: 'bold' }}>
            {headline.main}
          </Typography>
          
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {snippet}
          </Typography>
          
          <Box sx={{ mt: 'auto', pt: 2 }}>
            {byline?.original && (
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                {byline.original}
              </Typography>
            )}
            
            {pub_date && (
              <Typography variant="caption" color="text.secondary">
                {formatDate(pub_date)}
              </Typography>
            )}
          </Box>
        </CardContent>
      </CardActionArea>
    </Card>
  );
};

export default ArticleCard;