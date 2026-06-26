import { Box, Typography, IconButton, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import galleryItems from '../../data/gallery';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { closeGallery, setGalleryIndex } from '../../store/uiSlice';

const Overlay = styled(Box)({
  display: 'none', position: 'fixed', inset: 0, zIndex: 99999,
  background: 'rgba(0,0,0,0.96)', alignItems: 'center', justifyContent: 'center',
  '&.open': { display: 'flex', animation: 'fadeOv 0.28s ease' },
  '@keyframes fadeOv': { from: { opacity: 0 }, to: { opacity: 1 } },
});

export default function GalleryPopup() {
  const dispatch = useAppDispatch();
  const { galleryOpen, galleryIndex } = useAppSelector((s) => s.ui);
  const item = galleryItems[galleryIndex];

  const handlePrev = () => {
    dispatch(setGalleryIndex((galleryIndex - 1 + galleryItems.length) % galleryItems.length));
  };
  const handleNext = () => {
    dispatch(setGalleryIndex((galleryIndex + 1) % galleryItems.length));
  };

  if (!item) return null;

  return (
    <Overlay className={galleryOpen ? 'open' : ''} onClick={() => dispatch(closeGallery())}>
      <Box sx={{ maxWidth: 880, width: '100%', position: 'relative', textAlign: 'center' }} onClick={(e) => e.stopPropagation()}>
        <IconButton
          onClick={() => dispatch(closeGallery())}
          sx={{ position: 'absolute', top: -46, right: 0, bgcolor: 'rgba(255,255,255,0.13)', color: '#fff', '&:hover': { bgcolor: '#e8281a' } }}
        >
          <i className="fas fa-times" />
        </IconButton>
        <Box component="img" src={item.img} alt={item.title}
          sx={{ width: '100%', maxHeight: '64vh', objectFit: 'contain', borderRadius: 2 }} />
        <Box sx={{ color: '#fff', mt: 2 }}>
          <Typography sx={{ fontSize: '1.25rem', color: '#fff', mb: 0.5 }}>{item.title}</Typography>
          <Typography sx={{ color: 'rgba(255,255,255,0.58)', fontSize: '0.88rem' }}>{item.desc}</Typography>
        </Box>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1.5, mt: 2 }}>
          <Button onClick={handlePrev} startIcon={<i className="fas fa-chevron-left" />}
            sx={{ bgcolor: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.18)', color: '#fff', borderRadius: 50, px: 3, '&:hover': { bgcolor: '#e8281a', borderColor: '#e8281a' } }}>
            Prev
          </Button>
          <Button onClick={handleNext} endIcon={<i className="fas fa-chevron-right" />}
            sx={{ bgcolor: 'rgba(255,255,255,0.09)', border: '1px solid rgba(255,255,255,0.18)', color: '#fff', borderRadius: 50, px: 3, '&:hover': { bgcolor: '#e8281a', borderColor: '#e8281a' } }}>
            Next
          </Button>
        </Box>
      </Box>
    </Overlay>
  );
}
