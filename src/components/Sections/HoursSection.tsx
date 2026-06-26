import { Box, Container, Grid, Typography } from '@mui/material';

const hours = [
  { day: 'Monday - Tuesday', time: 'Closed', status: 'off' },
  { day: 'Wednesday - Thursday', time: '09:00 AM - 10:00 PM', status: 'on' },
  { day: 'Friday', time: '09:00 AM - 11:00 PM', status: 'on' },
  { day: 'Saturday', time: '10:00 AM - 11:30 PM', status: 'on' },
  { day: 'Sunday', time: '11:00 AM - 09:00 PM', status: 'on' },
];

const contactInfo = [
  { icon: 'fa-location-dot', label: 'Address', value: '42 Flavor Street, NY' },
  { icon: 'fa-phone', label: 'Phone', value: '+1 (800) 123-4567' },
  { icon: 'fa-envelope', label: 'Email', value: 'hello@sarabfood.com' },
];

export default function HoursSection() {
  return (
    <Box sx={{
      background: 'linear-gradient(135deg, #2d6a4f, #1a4a35)',
      position: 'relative', overflow: 'hidden', py: { xs: 7, md: 11 },
    }} id="hours">
      <Box sx={{
        position: 'absolute', inset: 0, opacity: 0.05,
        background: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
        backgroundSize: '28px 28px',
      }} />
      <Container sx={{ position: 'relative', zIndex: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 5 }} data-aos="fade-up">
          <Typography sx={{ fontFamily: '"Dancing Script",cursive', fontSize: '1.35rem', color: '#a5d6bc', display: 'block' }}>Opening Hours</Typography>
          <Typography variant="h2" sx={{ fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', fontWeight: 900, color: '#fff' }}>
            We're Open <Box component="span" sx={{ color: '#f6a623' }}>For You</Box>
          </Typography>
          <Box sx={{ width: 58, height: 4, borderRadius: 4, background: 'linear-gradient(90deg, #e8281a, #f6a623)', mx: 'auto', my: 1.5 }} />
        </Box>
        <Grid container spacing={3} sx={{ alignItems: 'start' }}>
          <Grid size={{ xs: 12, lg: 5 }} data-aos="fade-right">
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 2, p: 3.5 }}>
              {hours.map((h) => (
                <Box key={h.day} sx={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.09)',
                  '&:last-child': { border: 'none' },
                }}>
                  <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem', fontWeight: 500 }}>
                    <i className="fas fa-calendar-day" style={{ color: '#f6a623', marginRight: 8 }} />
                    {h.day}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Box sx={{
                      width: 7, height: 7, borderRadius: '50%',
                      background: h.status === 'on' ? '#4ade80' : '#ff6b6b',
                      boxShadow: h.status === 'on' ? '0 0 7px #4ade80' : 'none',
                    }} />
                    <Typography sx={{
                      color: h.status === 'on' ? '#fff' : '#ff6b6b',
                      fontWeight: 700, fontSize: '0.9rem',
                    }}>{h.time}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 3 }} data-aos="zoom-in">
            <Box sx={{
              background: '#e8281a', borderRadius: 2, p: 3.5,
              textAlign: 'center', boxShadow: '0 18px 48px rgba(232,40,26,0.4)',
            }}>
              <i className="fas fa-truck-fast" style={{ fontSize: '2rem', color: 'rgba(255,255,255,0.8)', marginBottom: 16 }} />
              <Typography sx={{ color: '#fff', fontSize: '1.4rem', fontWeight: 800 }}>Order Online</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.86rem', my: 1 }}>Get hot food delivered in 25 minutes</Typography>
              <Box component="a" href="#menu"
                sx={{
                  display: 'inline-block', bgcolor: '#fff', color: '#e8281a',
                  borderRadius: 50, px: 4, py: 1.5, fontWeight: 700,
                  fontSize: '0.88rem', textDecoration: 'none',
                  '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 24px rgba(0,0,0,0.2)' },
                }}>
                Order Now
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 4 }} data-aos="fade-left">
            <Box sx={{ bgcolor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', borderRadius: 2, p: 3.5 }}>
              <Typography sx={{ color: '#fff', mb: 2, fontFamily: '"Poppins",sans-serif', fontSize: '0.95rem', fontWeight: 700 }}>
                <i className="fas fa-map-marker-alt" style={{ color: '#f6a623', marginRight: 8 }} />Find Us
              </Typography>
              {contactInfo.map((c) => (
                <Box key={c.label} sx={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  py: 1.5, borderBottom: '1px solid rgba(255,255,255,0.09)',
                  '&:last-child': { border: 'none' },
                }}>
                  <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.9rem', fontWeight: 500 }}>
                    <i className={`fas ${c.icon}`} style={{ color: '#f6a623', marginRight: 8 }} />
                    {c.label}
                  </Typography>
                  <Typography sx={{ color: '#fff', fontWeight: 700, fontSize: '0.8rem' }}>{c.value}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
