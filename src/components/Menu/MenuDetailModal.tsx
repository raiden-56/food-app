import { Box, Typography, IconButton, Button, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { closeMenuModal, incrementQty, decrementQty } from '../../store/uiSlice';
import { addToCart } from '../../store/cartSlice';

const Overlay = styled(Box)({
  display: 'none', position: 'fixed', inset: 0, zIndex: 99999,
  background: 'rgba(0,0,0,0.84)', backdropFilter: 'blur(5px)',
  alignItems: 'center', justifyContent: 'center', p: 2,
  '&.open': { display: 'flex', animation: 'fadeOv 0.28s ease' },
  '@keyframes fadeOv': { from: { opacity: 0 }, to: { opacity: 1 } },
});

const ModalBox = styled(Box)({
  background: '#fff', borderRadius: 3, maxWidth: 800, width: '100%',
  maxHeight: '88vh', overflowY: 'auto', position: 'relative',
  display: 'flex', flexWrap: 'wrap',
  '&::-webkit-scrollbar': { width: 3 },
  '&::-webkit-scrollbar-thumb': { background: '#e8281a' },
});

export default function MenuDetailModal() {
  const dispatch = useAppDispatch();
  const { menuModalOpen, selectedMenuItem, menuQty } = useAppSelector((s) => s.ui);

  if (!selectedMenuItem) return null;

  const item = selectedMenuItem;

  const handleAddToCart = () => {
    dispatch(addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      img: item.img,
      quantity: menuQty,
    }));
    dispatch(closeMenuModal());
  };

  return (
    <Overlay className={menuModalOpen ? 'open' : ''} onClick={() => dispatch(closeMenuModal())}>
      <ModalBox onClick={(e) => e.stopPropagation()}>
        <IconButton
          onClick={() => dispatch(closeMenuModal())}
          sx={{ position: 'absolute', top: 14, right: 14, zIndex: 2, bgcolor: '#f2f2f2', '&:hover': { bgcolor: '#e8281a', color: '#fff' } }}
        >
          <i className="fas fa-times" />
        </IconButton>
        <Box sx={{
          width: { xs: '100%', md: '44%' }, background: '#fef0dc',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          borderRadius: { xs: '22px 22px 0 0', md: '22px 0 0 22px' },
          overflow: 'hidden', minHeight: { xs: 240, md: 400 },
        }}>
          <Box component="img" src={item.img} alt={item.title} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </Box>
        <Box sx={{ width: { xs: '100%', md: '56%' }, p: { xs: '22px 18px', md: '34px 30px' } }}>
          <Typography sx={{ fontSize: '0.7rem', fontWeight: 700, color: '#f6a623', textTransform: 'uppercase', letterSpacing: 1.3, mb: 1 }}>
            {item.cat}
          </Typography>
          <Typography sx={{ fontSize: '1.7rem', fontWeight: 900, fontFamily: '"Playfair Display",serif', color: '#1a1a1a', mb: 1 }}>
            {item.title}
          </Typography>
          <Box sx={{ color: '#f6a623', fontSize: '0.88rem', mb: 1.5 }}>
            {[1, 2, 3, 4, 5].map((s) => (
              <i key={s} className={`fas fa-star${s <= Math.round(parseFloat(item.rating)) ? '' : '-o'}`} />
            ))}
            <Typography component="span" sx={{ color: '#bbb', fontSize: '0.78rem', ml: 1 }}>{item.rating} ({item.reviews} reviews)</Typography>
          </Box>
          <Typography sx={{ fontSize: '0.88rem', color: '#777', lineHeight: 1.8, mb: 2 }}>{item.desc}</Typography>
          <Typography sx={{ fontSize: '1.9rem', fontWeight: 900, color: '#e8281a', fontFamily: '"Playfair Display",serif', mb: 1.5 }}>
            {item.price}
            {item.old && <Box component="small" sx={{ fontSize: '0.95rem', color: '#ccc', textDecoration: 'line-through', ml: 1 }}>{item.old}</Box>}
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', mb: 2.5 }}>
            {[
              { label: `${item.cal} kcal`, sub: 'Calories' },
              { label: `${item.time} min`, sub: 'Prep Time' },
              { label: `${item.rating}/5`, sub: 'Rating' },
            ].map((m) => (
              <Box key={m.label} sx={{ textAlign: 'center', bgcolor: '#f9f5f0', borderRadius: 1, p: '9px 14px' }}>
                <Typography sx={{ fontWeight: 700, fontSize: '0.92rem', color: '#1a1a1a' }}>{m.label}</Typography>
                <Typography sx={{ fontSize: '0.68rem', color: '#bbb' }}>{m.sub}</Typography>
              </Box>
            ))}
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mb: 2 }}>
            <Box sx={{
              width: 34, height: 34, borderRadius: '50%', border: '2px solid #e8281a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontWeight: 700, fontSize: '1.05rem', color: '#e8281a',
              '&:hover': { bgcolor: '#e8281a', color: '#fff' },
            }} onClick={() => dispatch(decrementQty())}>-</Box>
            <Typography sx={{ fontSize: '1.15rem', fontWeight: 700, color: '#1a1a1a', minWidth: 30, textAlign: 'center' }}>{menuQty}</Typography>
            <Box sx={{
              width: 34, height: 34, borderRadius: '50%', border: '2px solid #e8281a',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', fontWeight: 700, fontSize: '1.05rem', color: '#e8281a',
              '&:hover': { bgcolor: '#e8281a', color: '#fff' },
            }} onClick={() => dispatch(incrementQty())}>+</Box>
            <Typography sx={{ fontSize: '0.82rem', color: '#aaa', ml: 1 }}>portion</Typography>
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ flexWrap: 'wrap', mb: 2.5 }}>
            {item.tags.split(',').filter(Boolean).map((t) => (
              <Box key={t} sx={{
                background: 'rgba(246,166,35,0.11)', color: '#1a1a1a',
                borderRadius: 20, px: 1.5, py: 0.3, fontSize: '0.73rem', fontWeight: 600,
              }}>{t.trim()}</Box>
            ))}
          </Stack>
          <Button
            fullWidth
            onClick={handleAddToCart}
            sx={{
              background: 'linear-gradient(135deg, #e8281a, #c01e12)', color: '#fff',
              borderRadius: 1.5, py: 1.5, fontWeight: 700, fontSize: '0.96rem',
              '&:hover': { transform: 'translateY(-3px)', boxShadow: '0 10px 28px rgba(232,40,26,0.38)' },
            }}
            startIcon={<i className="fas fa-shopping-cart" />}
          >
            Add to Cart
          </Button>
        </Box>
      </ModalBox>
    </Overlay>
  );
}

