import { Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import galleryItems from '../../data/gallery';
import { useAppDispatch } from '../../hooks/useAppDispatch';
import { openGallery } from '../../store/uiSlice';
import SectionHeader from '../UI/SectionHeader';

const GridRoot = styled(Box)({
  display: 'grid',
  gridTemplateColumns: 'repeat(3, 1fr)',
  gridTemplateRows: 'repeat(2, 215px)',
  gap: 13,
  '& .gitem:first-child': { gridRow: 'span 2' },
  '@media (max-width: 991px)': {
    gridTemplateColumns: '1fr 1fr',
    gridTemplateRows: 'auto',
    '& .gitem:first-child': { gridRow: 'span 1' },
  },
  '@media (max-width: 767px)': {
    gridTemplateColumns: '1fr 1fr',
  },
});

const GItem = styled(Box)({
  borderRadius: 2, overflow: 'hidden', position: 'relative', cursor: 'pointer',
  '& img': { width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' },
  '&:hover img': { transform: 'scale(1.08)' },
  '&:hover .gover': { opacity: 1 },
});

const Overlay = styled(Box)({
  position: 'absolute', inset: 0,
  background: 'linear-gradient(to top, rgba(0,0,0,0.76), transparent 60%)',
  opacity: 0, transition: '0.4s', display: 'flex',
  alignItems: 'flex-end', p: 2,
  '& span': { color: '#fff', fontWeight: 600, fontSize: '0.88rem' },
  '& i': { color: '#f6a623', marginRight: 5 },
});

export default function GallerySection() {
  const dispatch = useAppDispatch();

  return (
    <Box sx={{ background: '#f9f5f0', py: { xs: 7, md: 11 } }} id="gallery">
      <Container>
        <SectionHeader sub="Food Showcase" title="Let's See Our" highlight="Fast Food" />
        <GridRoot data-aos="fade-up">
          {galleryItems.map((item) => (
            <GItem key={item.id} className="gitem" onClick={() => dispatch(openGallery(item.id))}>
              <img src={item.img} alt={item.title} />
              <Overlay className="gover">
                <span><i className="fas fa-expand-alt" />{item.title}</span>
              </Overlay>
            </GItem>
          ))}
        </GridRoot>
      </Container>
    </Box>
  );
}
