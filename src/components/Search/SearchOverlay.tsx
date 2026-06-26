import { useState } from 'react';
import { Box, Typography, IconButton, TextField, Chip, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { closeSearch } from '../../store/uiSlice';
import categories from '../../data/categories';

const Overlay = styled(Box)({
  display: 'none', position: 'fixed', inset: 0, zIndex: 99999,
  background: 'rgba(5,5,5,0.97)', flexDirection: 'column',
  alignItems: 'center', justifyContent: 'flex-start', paddingTop: 78,
  '&.open': { display: 'flex', animation: 'fadeOv 0.28s ease' },
  '@keyframes fadeOv': { from: { opacity: 0 }, to: { opacity: 1 } },
});

const CloseBtn = styled(IconButton)({
  position: 'absolute', top: 22, right: 28,
  background: 'rgba(255,255,255,0.08)', color: '#fff',
  '&:hover': { background: '#e8281a' },
});

const CatChip = styled(Chip)({
  background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.13)',
  color: 'rgba(255,255,255,0.78)', fontSize: '0.83rem',
  '&:hover, &.active': { background: '#e8281a', borderColor: '#e8281a', color: '#fff' },
});

const TrendTag = styled('span')({
  display: 'inline-block', margin: 3,
  background: 'rgba(246,166,35,0.13)', border: '1px solid rgba(246,166,35,0.28)',
  color: '#f6a623', borderRadius: 20, padding: '3px 13px',
  fontSize: '0.76rem', cursor: 'pointer', transition: '0.3s',
  '&:hover': { background: '#f6a623', color: '#1a1a1a' },
});

interface Props {
  onFilterCategory: (cat: string) => void;
}

export default function SearchOverlay({ onFilterCategory }: Props) {
  const dispatch = useAppDispatch();
  const open = useAppSelector((s) => s.ui.searchOpen);
  const [activeCat, setActiveCat] = useState('all');
  const [searchVal, setSearchVal] = useState('');

  const handleClose = () => dispatch(closeSearch());

  const handleCatClick = (cat: string) => {
    setActiveCat(cat);
    handleClose();
    setTimeout(() => {
      onFilterCategory(cat);
      document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
  };

  return (
    <Overlay className={open ? 'open' : ''}>
      <CloseBtn onClick={handleClose}><i className="fas fa-times" /></CloseBtn>
      <Box sx={{ width: '100%', maxWidth: 680, px: 2 }}>
        <Typography sx={{ color: '#fff', textAlign: 'center', fontSize: '1.5rem', fontFamily: '"Playfair Display",serif', mb: 3 }}>
          What are you craving today?
        </Typography>
        <Box sx={{
          display: 'flex', border: '2px solid rgba(255,255,255,0.18)',
          borderRadius: 60, overflow: 'hidden', background: 'rgba(255,255,255,0.05)',
        }}>
          <TextField
            fullWidth
            variant="standard"
            placeholder="Search burgers, pizza, chicken..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            slotProps={{ input: { disableUnderline: true, sx: { color: '#fff', fontSize: '1.05rem', px: 3, py: 1.7, '&::placeholder': { color: 'rgba(255,255,255,0.38)' } } } }}
          />
          <Box sx={{ background: '#e8281a', display: 'flex', alignItems: 'center', px: 3, cursor: 'pointer' }}>
            <i className="fas fa-search" style={{ color: '#fff', fontSize: '1.1rem' }} />
          </Box>
        </Box>
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', justifyContent: 'center', mt: 3 }}>
          {categories.map((cat) => (
            <CatChip
              key={cat.filter}
              label={cat.name}
              onClick={() => handleCatClick(cat.filter === 'all' ? 'all' : cat.filter)}
              className={activeCat === cat.filter ? 'active' : ''}
              avatar={cat.filter !== 'all' ? <Box component="img" src={cat.img} sx={{ width: 26, height: 26, borderRadius: '50%', objectFit: 'cover' }} /> : undefined}
            />
          ))}
        </Stack>
        <Box sx={{ textAlign: 'center', mt: 3 }}>
          <Typography sx={{ color: 'rgba(255,255,255,0.45)', fontSize: '0.8rem', mb: 1 }}>
            <i className="fas fa-fire" style={{ color: '#f6a623', marginRight: 4 }} />Trending Searches
          </Typography>
          {['Smash Burger', 'Nashville Chicken', 'Truffle Pizza', 'Lava Cake', 'Loaded Fries', 'Mango Shake'].map((t) => (
            <TrendTag key={t} onClick={() => setSearchVal(t)}>{t}</TrendTag>
          ))}
        </Box>
      </Box>
    </Overlay>
  );
}
