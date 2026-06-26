import { Button, styled } from '@mui/material';

const RedButton = styled(Button)({
  background: 'linear-gradient(135deg, #e8281a, #c01e12)',
  color: '#fff', border: 'none', borderRadius: 50,
  padding: '14px 32px', fontWeight: 600, fontSize: '0.93rem',
  boxShadow: '0 8px 24px rgba(232,40,26,0.35)',
  fontFamily: '"Poppins", sans-serif',
  '&:hover': {
    transform: 'translateY(-3px)',
    boxShadow: '0 14px 34px rgba(232,40,26,0.45)',
    background: 'linear-gradient(135deg, #e8281a, #c01e12)',
  },
});

export default RedButton;
