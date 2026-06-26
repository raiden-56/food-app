import { useState } from 'react';
import { Box, Container, Typography, TextField, Button } from '@mui/material';

export default function NewsletterSection() {
  const [subscribed, setSubscribed] = useState(false);
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (email && email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 3000);
    }
  };

  return (
    <Box sx={{
      background: 'linear-gradient(135deg, #e8281a, #8b0000)',
      position: 'relative', overflow: 'hidden', py: { xs: 7, md: 10 },
    }} id="newsletter">
      <Box sx={{
        position: 'absolute', inset: 0,
        background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100'%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='white' stroke-width='.4' opacity='.1'/%3E%3C/svg%3E")`,
        backgroundSize: '75px',
      }} />
      <Container sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ textAlign: 'center' }} data-aos="zoom-in">
          <Typography sx={{ fontFamily: '"Dancing Script",cursive', fontSize: '1.35rem', color: 'rgba(255,255,255,0.7)', display: 'block', mb: 0.5 }}>
            Stay Connected
          </Typography>
          <Typography variant="h2" sx={{
            fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', fontWeight: 900,
            color: '#fff', mb: 1,
            '& span': { color: '#f6a623' },
          }}>
            Subscribe &amp; Get Exclusive <Box component="span">Deals</Box>
          </Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.78)', mb: 3 }}>
            Get 15% off your first order plus early access to new menu items
          </Typography>
          <Box sx={{
            display: 'flex', gap: 1.5, maxWidth: 560, mx: 'auto', alignItems: 'center',
            '@media (max-width: 540px)': { flexDirection: 'column', px: 1 },
          }}>
            <TextField
              fullWidth
              placeholder="Enter your email address..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              sx={{
                '& .MuiOutlinedInput-root': {
                  borderRadius: 50, bgcolor: '#fff',
                  '& input': { py: 1.7, fontFamily: '"Poppins",sans-serif' },
                  '& fieldset': { border: 'none' },
                },
                '@media (max-width: 540px)': { '& .MuiOutlinedInput-root': { borderRadius: 1.5 } },
              }}
            />
            <Button
              onClick={handleSubscribe}
              disabled={subscribed}
              sx={{
                bgcolor: subscribed ? '#4ade80' : '#f6a623',
                color: subscribed ? '#222' : '#1a1a1a',
                borderRadius: 50, px: 4, py: 1.7, fontWeight: 700, whiteSpace: 'nowrap',
                flexShrink: 0, fontFamily: '"Poppins",sans-serif', fontSize: '0.9rem',
                '&:hover': { transform: 'scale(1.05)', boxShadow: '0 6px 18px rgba(0,0,0,0.2)' },
                '@media (max-width: 540px)': { width: '100%', borderRadius: 1.5 },
              }}
              startIcon={subscribed ? <i className="fas fa-check" /> : <i className="fas fa-paper-plane" />}
            >
              {subscribed ? 'Subscribed!' : 'Subscribe'}
            </Button>
          </Box>
          <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.76rem', mt: 1.5 }}>
            <i className="fas fa-lock" style={{ marginRight: 4 }} />No spam, unsubscribe anytime.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}
