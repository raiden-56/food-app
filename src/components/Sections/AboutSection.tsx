import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import RedButton from '../UI/RedButton';

const FeatureIcon = styled(Box)({
  width: 46, height: 46, borderRadius: 1.5, flexShrink: 0,
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: '1.15rem', transition: '0.3s',
});

const features = [
  { icon: 'fa-leaf', color: '#e8281a', bg: 'rgba(232,40,26,0.1)', title: '100% Fresh Ingredients', desc: 'We source locally and sustainably. Every ingredient is hand-picked daily for maximum freshness.' },
  { icon: 'fa-award', color: '#f6a623', bg: 'rgba(246,166,35,0.11)', title: 'Award-Winning Recipes', desc: 'Our signature recipes have won national culinary awards 5 years in a row.' },
  { icon: 'fa-shipping-fast', color: '#2d6a4f', bg: 'rgba(45,106,79,0.1)', title: 'Lightning-Fast Delivery', desc: 'Order online and get hot, fresh food at your door in under 25 minutes, guaranteed.' },
];

export default function AboutSection() {
  return (
    <Box sx={{ py: { xs: 7, md: 11 } }} id="about">
      <Container>
        <Grid container spacing={5} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, lg: 5 }} data-aos="fade-right">
            <Box sx={{ position: 'relative' }}>
              <Box sx={{
                position: 'absolute', top: 28, left: -16, background: '#e8281a', color: '#fff',
                borderRadius: 2, p: '18px 22px', textAlign: 'center', zIndex: 2,
                boxShadow: '0 10px 28px rgba(232,40,26,0.4)',
              }}>
                <Typography sx={{ fontFamily: '"Playfair Display", serif', fontSize: '2.3rem', fontWeight: 900, lineHeight: 1, color: '#fff' }}>
                  12+
                </Typography>
                <Typography sx={{ fontSize: '0.7rem', opacity: 0.9, color: '#fff' }}>Years of<br/>Excellence</Typography>
              </Box>
              <Box sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' }}>
                <Box component="img" src="/img/about1.jpg" alt="Restaurant" sx={{ width: '100%', height: 440, objectFit: 'cover', display: 'block' }} />
              </Box>
              <Box sx={{
                position: 'absolute', bottom: -26, right: -26, width: 170, height: 170,
                borderRadius: 2, overflow: 'hidden', border: '5px solid #fff',
                boxShadow: '0 8px 40px rgba(0,0,0,0.1)',
                display: { xs: 'none', md: 'block' },
              }}>
                <Box component="img" src="/img/about2.jpg" alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 7 }} data-aos="fade-left">
            <Box sx={{ textAlign: 'left', mb: 2 }}>
              <Typography sx={{ fontFamily: '"Dancing Script", cursive', fontSize: '1.35rem', color: '#e8281a', display: 'block' }}>Our Story</Typography>
              <Typography variant="h2" sx={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', fontWeight: 900, lineHeight: 1.2 }}>
                We Invite You to Visit<br />Our <Box component="span" sx={{ color: '#e8281a' }}>Food Restaurant</Box>
              </Typography>
              <Box sx={{ width: 58, height: 4, borderRadius: 4, background: 'linear-gradient(90deg, #e8281a, #f6a623)', my: 1.5 }} />
            </Box>
            <Typography sx={{ color: '#777', fontSize: '0.93rem', lineHeight: 1.8, mb: 4 }}>
              Founded in 2012, Sarab began as a small corner joint with a big dream - to serve food that brings people together. Today we're proud to serve thousands of happy customers every week with the same passion that started it all.
            </Typography>
            <Box sx={{ mb: 4 }}>
              {features.map((f) => (
                <Stack direction="row" spacing={1.5} key={f.title} sx={{ mb: 2 }}>
                  <FeatureIcon sx={{ background: f.bg, color: f.color }}><i className={`fas ${f.icon}`} /></FeatureIcon>
                  <Box>
                    <Typography sx={{ fontSize: '0.9rem', fontWeight: 700, color: '#1a1a1a', fontFamily: '"Poppins",sans-serif' }}>{f.title}</Typography>
                    <Typography sx={{ fontSize: '0.8rem', color: '#888', lineHeight: 1.6 }}>{f.desc}</Typography>
                  </Box>
                </Stack>
              ))}
            </Box>
            <RedButton startIcon={<i className="fas fa-book-open" />} onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
              View Full Menu
            </RedButton>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
