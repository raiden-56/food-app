import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import timeline from '../../data/timeline';
import SectionHeader from '../UI/SectionHeader';

const TL = styled(Box)({
  position: 'relative', padding: '18px 0',
  '&::before': {
    content: '""', position: 'absolute', left: '50%',
    transform: 'translateX(-50%)', width: 2,
    background: 'linear-gradient(to bottom, #e8281a, #f6a623)',
    top: 0, bottom: 0,
  },
  '@media (max-width: 767px)': { '&::before': { left: 16 } },
});

const TLI = styled(Box)({
  display: 'grid', gridTemplateColumns: '1fr 36px 1fr', marginBottom: 50, alignItems: 'start',
  '&:nth-child(odd) .tl-right': { visibility: 'hidden' },
  '&:nth-child(even) .tl-left': { visibility: 'hidden' },
  '@media (max-width: 767px)': {
    gridTemplateColumns: '32px 1fr',
    '& .tl-left': { display: 'none' },
    '& .tl-right': { display: 'block !important', visibility: 'visible !important', paddingLeft: 2, textAlign: 'left' },
    '&:nth-child(odd) .tl-right, &:nth-child(even) .tl-right': { visibility: 'visible !important', display: 'block !important' },
    '&:nth-child(even) .tl-left': { display: 'none' },
  },
});

export default function HistorySection() {
  return (
    <Box sx={{ background: '#fff8f0', py: { xs: 7, md: 11 } }} id="history">
      <Container>
        <SectionHeader
          sub="Our Journey"
          title="A History of"
          highlight="Restaurant"
          desc="From humble beginnings to the city's most beloved restaurant - every chapter written with passion."
        />
        <TL data-aos="fade-up">
          {timeline.map((ev, i) => (
            <TLI key={i}>
              <Box className="tl-left" sx={{ textAlign: 'right', pr: 4 }}>
                <Typography sx={{ fontFamily: '"Dancing Script",cursive', color: '#e8281a', fontSize: '1.15rem' }}>{ev.year}</Typography>
                <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: '"Playfair Display",serif', color: '#1a1a1a', mb: 0.5 }}>{ev.title}</Typography>
                <Typography sx={{ fontSize: '0.83rem', color: '#888', lineHeight: 1.7 }}>{ev.desc}</Typography>
              </Box>
              <Box className="tl-center" sx={{ display: 'flex', justifyContent: 'center', pt: 0.5 }}>
                <Box sx={{
                  width: 18, height: 18, borderRadius: '50%', background: '#e8281a',
                  border: '4px solid #fff', boxShadow: '0 0 0 3px rgba(232,40,26,0.3)', flexShrink: 0,
                }} />
              </Box>
              <Box className="tl-right" sx={{ pl: 4, textAlign: 'left' }}>
                <Typography sx={{ fontFamily: '"Dancing Script",cursive', color: '#e8281a', fontSize: '1.15rem' }}>{ev.year}</Typography>
                <Typography sx={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: '"Playfair Display",serif', color: '#1a1a1a', mb: 0.5 }}>{ev.title}</Typography>
                <Typography sx={{ fontSize: '0.83rem', color: '#888', lineHeight: 1.7 }}>{ev.desc}</Typography>
              </Box>
            </TLI>
          ))}
        </TL>
      </Container>
    </Box>
  );
}
