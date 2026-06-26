import { Box, Container, Grid, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import categories from '../../data/categories';
import SectionHeader from '../UI/SectionHeader';

const CatCard = styled(Box)({
  background: '#fff', borderRadius: 3, padding: '22px 14px',
  textAlign: 'center', cursor: 'pointer', transition: '0.4s',
  boxShadow: '0 4px 18px rgba(0,0,0,0.06)', border: '2px solid transparent',
  '&:hover, &.active': {
    transform: 'translateY(-7px)',
    boxShadow: '0 14px 38px rgba(232,40,26,0.14)',
    borderColor: '#e8281a',
  },
  '&:hover img': { transform: 'scale(1.1) rotate(-4deg)' },
});

const CatImg = styled('img')({
  width: 86, height: 86, borderRadius: '50%', objectFit: 'cover',
  margin: '0 auto 12px', display: 'block', transition: '0.4s',
});

interface Props {
  activeFilter: string;
  onFilter: (f: string) => void;
}

export default function CategorySection({ activeFilter, onFilter }: Props) {
  return (
    <Box sx={{ background: '#fff8f0', py: { xs: 7, md: 11 } }} id="category">
      <Container>
        <SectionHeader
          sub="What We Offer"
          title="Browse by"
          highlight="Category"
          desc="From sizzling burgers to exotic world cuisines - find your favourite in our menu"
        />
        <Grid container spacing={1.5} sx={{ justifyContent: 'center' }}>
          {categories.map((cat, i) => (
            <Grid size={{ xs: 6, sm: 4, md: 3, lg: 2 }} key={cat.filter}
              data-aos="zoom-in" data-aos-delay={i * 70}>
              <CatCard className={activeFilter === cat.filter ? 'active' : ''}
                onClick={() => onFilter(cat.filter)}>
                <CatImg src={cat.img} alt={cat.name} />
                <Typography sx={{ fontSize: '0.86rem', fontWeight: 600, color: '#1a1a1a', mb: 0.5 }}>{cat.name}</Typography>
                <Typography sx={{ fontSize: '0.73rem', color: '#bbb' }}>{cat.count}</Typography>
              </CatCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
