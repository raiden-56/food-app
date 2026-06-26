import { Box, Container, Grid, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import chefs from '../../data/chefs';
import SectionHeader from '../UI/SectionHeader';

const ChefCard = styled(Box)({
  borderRadius: 2, overflow: 'hidden', background: '#fff',
  transition: '0.4s', boxShadow: '0 4px 18px rgba(0,0,0,0.07)',
  '&:hover': { transform: 'translateY(-9px)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' },
  '&:hover .chimg': { transform: 'scale(1.05)' },
  '&:hover .chsoc': { bottom: 0 },
});

export default function ChefsSection() {
  return (
    <Box sx={{ py: { xs: 7, md: 11 } }} id="chefs">
      <Container>
        <SectionHeader sub="The Culinary Team" title="Meet Our Expert" highlight="Chefs" />
        <Grid container spacing={3}>
          {chefs.map((chef, i) => (
            <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={chef.id}
              data-aos="fade-up" data-aos-delay={i * 80}>
              <ChefCard>
                <Box sx={{ position: 'relative', overflow: 'hidden', height: 268, bgcolor: '#fef0dc' }}>
                  <Box component="img" src={chef.img} alt={chef.name}
                    className="chimg"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', transition: '0.5s' }} />
                  <Stack direction="row" spacing={1}
                    className="chsoc"
                    sx={{ justifyContent: 'center',
                      position: 'absolute', bottom: -50, left: 0, right: 0,
                      transition: '0.4s', py: 1,
                      background: 'linear-gradient(to top, rgba(0,0,0,0.7), transparent)',
                    }}>
                    {['instagram', 'facebook-f', 'twitter'].map((soc) => (
                      <Box key={soc} component="a" href="#"
                        sx={{
                          width: 33, height: 33, borderRadius: '50%',
                          background: 'rgba(255,255,255,0.2)', display: 'flex',
                          alignItems: 'center', justifyContent: 'center',
                          color: '#fff', fontSize: '0.78rem', transition: '0.3s',
                          '&:hover': { background: '#e8281a' },
                        }}>
                        <i className={`fab fa-${soc}`} />
                      </Box>
                    ))}
                  </Stack>
                </Box>
                <Box sx={{ p: 2, textAlign: 'center' }}>
                  <Typography sx={{ fontSize: '1.05rem', fontWeight: 700 }}>{chef.name}</Typography>
                  <Typography sx={{ fontSize: '0.78rem', color: '#e8281a', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.8 }}>
                    {chef.role}
                  </Typography>
                  <Typography sx={{ fontSize: '0.76rem', color: '#bbb', mt: 0.5 }}>{chef.exp}</Typography>
                </Box>
              </ChefCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
