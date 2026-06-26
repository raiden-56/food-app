import { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, MenuItem, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import SectionHeader from '../UI/SectionHeader';

const StyledField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: 2, fontFamily: '"Poppins",sans-serif',
    fontSize: '0.88rem', background: '#fff',
    '& fieldset': { borderColor: '#eee', borderWidth: 2 },
    '&:hover fieldset': { borderColor: '#ccc' },
    '&.Mui-focused fieldset': { borderColor: '#e8281a' },
  },
  '& .MuiInputLabel-root': {
    fontSize: '0.83rem', fontWeight: 600, color: '#1a1a1a',
    position: 'static', transform: 'none', mb: 0.5,
  },
});

export default function ReservationSection() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleBook = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);
    }, 1500);
  };

  return (
    <Box sx={{ background: '#f9f5f0', py: { xs: 7, md: 11 } }} id="reservation">
      <Container>
        <SectionHeader
          sub="Book a Table"
          title="Make a"
          highlight="Reservation"
          desc="Reserve your table for a memorable dining experience. We recommend booking 24 hours in advance for weekend evenings."
        />
        <Grid container spacing={3} sx={{ alignItems: 'start' }}>
          <Grid size={{ xs: 12, lg: 4 }} data-aos="fade-right">
            <Box sx={{ bgcolor: '#1a1a1a', borderRadius: 2, p: 4 }}>
              <Typography sx={{ color: '#fff', fontSize: '1.3rem', mb: 1 }}>Contact Info</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.85rem', mb: 3 }}>
                We're happy to help you plan the perfect dining experience.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                {[
                  { icon: 'fa-clock', label: 'Opening Hours', val: 'Wed - Sun, 9 AM - 11 PM' },
                  { icon: 'fa-phone-alt', label: 'Call for Booking', val: '+1 (800) 123-4567' },
                  { icon: 'fa-users', label: 'Group Dining', val: 'Special menus for 10+ guests' },
                  { icon: 'fa-map-marker-alt', label: 'Location', val: '42 Flavor Street, NY' },
                ].map((item) => (
                  <Box key={item.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box sx={{
                      width: 46, height: 46, borderRadius: 1.5,
                      background: 'rgba(232,40,26,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#e8281a', fontSize: '1.1rem', flexShrink: 0,
                    }}>
                      <i className={`fas ${item.icon}`} />
                    </Box>
                    <Box>
                      <Typography sx={{ color: '#ccc', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block' }}>
                        {item.label}
                      </Typography>
                      <Typography sx={{ color: '#fff', fontSize: '0.87rem' }}>{item.val}</Typography>
                    </Box>
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 8 }} data-aos="fade-left">
            <Box sx={{ bgcolor: '#fff', borderRadius: 2, p: { xs: 2.5, md: 4 }, boxShadow: '0 6px 30px rgba(0,0,0,0.08)' }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Full Name *" placeholder="John Doe" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Phone Number *" placeholder="+1 (800) 000-0000" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Email Address *" placeholder="you@email.com" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Number of Guests *" select defaultValue="1 Person" fullWidth>
                    {['1 Person', '2 People', '3 - 4 People', '5 - 6 People', '7 -10 People', '10+ People'].map((opt) => (
                      <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                    ))}
                  </StyledField>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Date *" type="date" fullWidth slotProps={{ inputLabel: { shrink: true } }} />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Time *" select defaultValue="09:00 AM" fullWidth>
                    {['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM'].map((opt) => (
                      <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                    ))}
                  </StyledField>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <StyledField label="Special Requests" multiline rows={3} placeholder="Allergies, dietary needs, special occasions..." fullWidth />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button
                    fullWidth
                    onClick={handleBook}
                    disabled={loading}
                    sx={{
                      background: 'linear-gradient(135deg, #e8281a, #c01e12)',
                      color: '#fff', borderRadius: 50, py: 1.5, fontWeight: 600,
                      fontSize: '0.93rem', boxShadow: '0 8px 24px rgba(232,40,26,0.35)',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 14px 34px rgba(232,40,26,0.45)' },
                    }}
                    startIcon={loading ? <i className="fas fa-spinner fa-spin" /> : <i className="fas fa-calendar-check" />}
                  >
                    {loading ? 'Booking...' : 'Confirm Reservation'}
                  </Button>
                </Grid>
              </Grid>
              {showSuccess && (
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(45,106,79,0.07)', borderRadius: 1.5, mt: 2 }}>
                  <i className="fas fa-check-circle" style={{ color: '#2d6a4f', fontSize: '1.7rem', display: 'block', marginBottom: 7 }} />
                  <Typography sx={{ color: '#2d6a4f', fontWeight: 600, fontSize: '0.88rem' }}>Table reserved! We'll confirm via email shortly.</Typography>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
