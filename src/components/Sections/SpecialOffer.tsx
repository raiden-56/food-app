import { useEffect, useState } from 'react';
import { Box, Container, Grid, Typography } from '@mui/material';
import { keyframes } from '@mui/material/styles';
import RedButton from '../UI/RedButton';

const floatImg = keyframes`
  0%,100% { transform: translateY(0); }
  50% { transform: translateY(-17px); }
`;

const pulseBadge = keyframes`
  0%,100% { transform: scale(1); box-shadow: 0 8px 24px rgba(232,40,26,0.5); }
  50% { transform: scale(1.06); box-shadow: 0 12px 34px rgba(232,40,26,0.7); }
`;

export default function SpecialOffer() {
  const [time, setTime] = useState({ h: 8, m: 45, s: 30 });

  useEffect(() => {
    const iv = setInterval(() => {
      setTime((prev) => {
        let { h, m, s } = prev;
        s--;
        if (s < 0) { s = 59; m--; }
        if (m < 0) { m = 59; h--; }
        if (h < 0) return { h: 8, m: 45, s: 30 };
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(iv);
  }, []);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <Box sx={{
      background: 'linear-gradient(135deg, #1a0000 0%, #2d0000 100%)',
      position: 'relative', overflow: 'hidden', py: { xs: 7, md: 11 },
    }} id="special">
      <Box sx={{
        position: 'absolute', inset: 0, pointerEvents: 'none', opacity: 0.03,
        background: 'repeating-linear-gradient(45deg, #fff 0, #fff 1px, transparent 0, transparent 50%)',
        backgroundSize: '40px 40px',
      }} />
      <Container sx={{ position: 'relative', zIndex: 2 }}>
        <Grid container spacing={5} sx={{ alignItems: 'center' }}>
          <Grid size={{ xs: 12, lg: 6 }} data-aos="fade-right">
            <Box sx={{
              display: 'inline-block', bgcolor: '#f6a623', color: '#1a1a1a',
              borderRadius: 0.5, px: 2, py: 0.5, fontSize: '0.76rem', fontWeight: 700,
              textTransform: 'uppercase', letterSpacing: 2, mb: 1.5,
            }}>
              <i className="fas fa-bolt" style={{ marginRight: 4 }} />Limited Time Offer
            </Box>
            <Typography variant="h2" sx={{
              fontSize: 'clamp(2.3rem, 5vw, 3.8rem)', fontWeight: 900,
              color: '#fff', lineHeight: 1.1,
              '& span': { color: '#f6a623' },
            }}>
              Get 30% Off<br />Our Signature<br /><Box component="span">Burger</Box> Meal
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,0.62)', my: 2, fontSize: '0.93rem', lineHeight: 1.8 }}>
              Don't miss our weekend special - grab our award-winning signature burger combo with loaded fries and a premium shake at an unbeatable price.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, my: 3 }}>
              {[
                { label: 'Hours', val: time.h },
                { label: 'Minutes', val: time.m },
                { label: 'Seconds', val: time.s },
              ].map((t) => (
                <Box key={t.label} sx={{
                  textAlign: 'center', bgcolor: 'rgba(255,255,255,0.07)',
                  border: '1px solid rgba(255,255,255,0.11)', borderRadius: 1.5,
                  py: 1.5, px: 2.5, minWidth: 72,
                }}>
                  <Typography sx={{ fontFamily: '"Playfair Display",serif', fontSize: '2.1rem', fontWeight: 900, color: '#fff', lineHeight: 1 }}>
                    {pad(t.val)}
                  </Typography>
                  <Typography sx={{ fontSize: '0.63rem', textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(255,255,255,0.48)' }}>
                    {t.label}
                  </Typography>
                </Box>
              ))}
            </Box>
            <RedButton startIcon={<i className="fas fa-shopping-cart" />} onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}>
              Grab the Deal
            </RedButton>
          </Grid>
          <Grid size={{ xs: 12, lg: 6 }} data-aos="fade-left">
            <Box sx={{ position: 'relative', textAlign: 'center' }}>
              <Box sx={{
                position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
                width: 360, height: 360, borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(246,166,35,0.24), transparent 70%)',
              }} />
              <Box sx={{
                position: 'absolute', top: 18, left: 18, zIndex: 3,
                background: '#e8281a', color: '#fff', width: 86, height: 86,
                borderRadius: '50%', display: 'flex', flexDirection: 'column',
                alignItems: 'center', justifyContent: 'center', textAlign: 'center',
                boxShadow: '0 8px 24px rgba(232,40,26,0.5)',
                animation: `${pulseBadge} 2.5s ease-in-out infinite`,
              }}>
                <Typography sx={{ fontSize: '0.68rem', textDecoration: 'line-through', opacity: 0.7 }}>$24.99</Typography>
                <Typography sx={{ fontSize: '1.25rem', fontWeight: 900 }}>$17.49</Typography>
              </Box>
              <Box
                component="img"
                src="/img/off-img.jpg"
                alt="Special Burger"
                sx={{
                  position: 'relative', zIndex: 2, width: '100%', maxWidth: 440,
                  filter: 'drop-shadow(0 28px 56px rgba(246,166,35,0.28))',
                  animation: `${floatImg} 5s ease-in-out infinite`,
                }}
              />
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
