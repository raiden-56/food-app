import { useState } from 'react';
import { Box, Container, Grid, Typography, TextField, MenuItem, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import SectionHeader from '../UI/SectionHeader';

const StyledField = styled(TextField)({
  '& .MuiOutlinedInput-root': {
    borderRadius: 1.5, fontFamily: '"Poppins",sans-serif',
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

const contacts = [
  { icon: 'fa-map-marker-alt', label: 'Address', val: '42 Flavor Street, Manhattan,\nNew York, NY 10001' },
  { icon: 'fa-phone-alt', label: 'Phone', val: '+1 (800) 123-4567' },
  { icon: 'fa-envelope', label: 'Email', val: 'hello@sarabfood.com' },
  { icon: 'fa-clock', label: 'Working Hours', val: 'Wed - Sun: 9 AM - 11 PM' },
];

const socs = ['facebook-f', 'instagram', 'twitter', 'youtube'];

export default function ContactSection() {
  const [showSuccess, setShowSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSend = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 4000);
    }, 1500);
  };

  return (
    <Box sx={{ py: { xs: 7, md: 11 } }} id="contact-section">
      <Container>
        <SectionHeader sub="Get In Touch" title="Contact" highlight="Us" desc="Have a question, feedback, or want to plan a special event? We'd love to hear from you." />
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 4 }} data-aos="fade-right">
            <Box sx={{ bgcolor: '#1a1a1a', borderRadius: 2, p: 4 }}>
              <Typography sx={{ color: '#fff', mb: 0.5 }} variant="h4">Let's Talk</Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.58)', fontSize: '0.88rem', mb: 3 }}>
                We typically respond within 2 hours during business hours.
              </Typography>
              {contacts.map((c) => (
                <Box key={c.label} sx={{ display: 'flex', gap: 1.5, mb: 2.5, alignItems: 'flex-start' }}>
                  <Box sx={{
                    width: 40, height: 40, borderRadius: 1,
                    background: 'rgba(232,40,26,0.18)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: '#e8281a', fontSize: '0.9rem', flexShrink: 0,
                  }}>
                    <i className={`fas ${c.icon}`} />
                  </Box>
                  <Box>
                    <Typography sx={{ color: '#aaa', fontSize: '0.73rem', textTransform: 'uppercase', letterSpacing: 0.8, display: 'block', fontFamily: '"Poppins",sans-serif' }}>
                      {c.label}
                    </Typography>
                    <Typography sx={{ color: '#fff', fontSize: '0.87rem', whiteSpace: 'pre-line' }}>{c.val}</Typography>
                  </Box>
                </Box>
              ))}
              <Box sx={{ display: 'flex', gap: 1, mt: 1 }}>
                {socs.map((s) => (
                  <Box key={s} component="a" href="#"
                    sx={{
                      width: 35, height: 35, borderRadius: 1,
                      background: 'rgba(255,255,255,0.09)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: '#bbb', transition: '0.3s',
                      '&:hover': { background: '#e8281a', color: '#fff' },
                    }}>
                    <i className={`fab fa-${s}`} />
                  </Box>
                ))}
              </Box>
            </Box>
          </Grid>
          <Grid size={{ xs: 12, lg: 8 }} data-aos="fade-left">
            <Box sx={{ bgcolor: '#fff', borderRadius: 2, p: { xs: 2.5, md: 4 }, boxShadow: '0 6px 30px rgba(0,0,0,0.08)' }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Your Name *" placeholder="John Doe" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Email Address *" placeholder="you@email.com" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Phone Number" placeholder="+1 (800) 000-0000" fullWidth />
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <StyledField label="Subject *" select defaultValue="General Inquiry" fullWidth>
                    {['General Inquiry', 'Catering & Events', 'Feedback', 'Partnership', 'Media & Press'].map((opt) => (
                      <MenuItem key={opt} value={opt}>{opt}</MenuItem>
                    ))}
                  </StyledField>
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <StyledField label="Message *" multiline rows={5} placeholder="Write your message here..." fullWidth />
                </Grid>
                <Grid size={{ xs: 12 }}>
                  <Button
                    onClick={handleSend}
                    disabled={loading}
                    sx={{
                      background: 'linear-gradient(135deg, #e8281a, #c01e12)',
                      color: '#fff', borderRadius: 50, py: 1.5, px: 4, fontWeight: 600,
                      fontSize: '0.93rem', boxShadow: '0 8px 24px rgba(232,40,26,0.35)',
                      '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 14px 34px rgba(232,40,26,0.45)' },
                    }}
                    startIcon={loading ? <i className="fas fa-spinner fa-spin" /> : <i className="fas fa-paper-plane" />}
                  >
                    {loading ? 'Sending...' : 'Send Message'}
                  </Button>
                </Grid>
              </Grid>
              {showSuccess && (
                <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'rgba(45,106,79,0.07)', borderRadius: 1.5, mt: 2 }}>
                  <i className="fas fa-check-circle" style={{ color: '#2d6a4f', fontSize: '1.7rem', display: 'block', marginBottom: 7 }} />
                  <Typography sx={{ color: '#2d6a4f', fontWeight: 600, fontSize: '0.88rem' }}>Message sent! We'll reply within 2 hours.</Typography>
                </Box>
              )}
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
