import { Box, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

const SubLabel = styled(Typography)({
  fontFamily: '"Dancing Script", cursive',
  fontSize: '1.35rem', color: '#e8281a', display: 'block', mb: 0.5,
});

const Title = styled(Typography)({
  fontSize: 'clamp(1.9rem, 4vw, 2.7rem)', fontWeight: 900,
  lineHeight: 1.2, mb: 1.5, '& span': { color: '#e8281a' },
});

const Line = styled(Box)({
  width: 58, height: 4, borderRadius: 4,
  background: 'linear-gradient(90deg, #e8281a, #f6a623)',
  margin: '0 auto 12px',
});

interface Props {
  sub: string;
  title: string;
  highlight?: string;
  desc?: string;
  align?: 'center' | 'left';
}

export default function SectionHeader({ sub, title, highlight, desc, align = 'center' }: Props) {
  return (
    <Box sx={{ textAlign: align, mb: 5 }} data-aos="fade-up">
      <SubLabel>{sub}</SubLabel>
      <Title>
        {title} {highlight && <Box component="span">{highlight}</Box>}
      </Title>
      <Line sx={align === 'left' ? { ml: 0 } : undefined} />
      {desc && (
        <Typography sx={{ color: '#777', fontSize: '0.93rem', lineHeight: 1.8, maxWidth: 480, mx: align === 'center' ? 'auto' : 0 }}>
          {desc}
        </Typography>
      )}
    </Box>
  );
}
