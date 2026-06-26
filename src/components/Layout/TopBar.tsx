import { Box, Container, IconButton, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';

const TopBarRoot = styled(Box)({
  background: '#111',
  padding: '8px 0',
  fontSize: '0.82rem',
  '& span': { color: '#aaa', marginRight: 16 },
  '& span i': { color: '#f6a623', marginRight: 5 },
});

const SocLink = styled(IconButton)({
  width: 27, height: 27, borderRadius: '50%',
  background: 'rgba(255,255,255,0.08)',
  color: '#bbb', fontSize: '0.75rem',
  '&:hover': { background: '#e8281a', color: '#fff' },
});

const Tag = styled('span')({
  background: '#e8281a', color: '#fff',
  padding: '2px 10px', borderRadius: 20,
  fontSize: '0.7rem', fontWeight: 600,
  textTransform: 'uppercase',
});

export default function TopBar() {
  return (
    <TopBarRoot>
      <Container>
        <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
          <Stack direction="row" sx={{ flexWrap: 'wrap' }}>
            <span><i className="fas fa-phone-alt" />+1 (800) 123-4567</span>
            <span><i className="fas fa-envelope" />hello@sarabfood.com</span>
            <span><i className="fas fa-map-marker-alt" />42 Flavor Street, NY</span>
          </Stack>
          <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
            <Tag><i className="fas fa-fire" style={{ marginRight: 4 }} />Free Delivery Today!</Tag>
            <Stack direction="row">
              <SocLink size="small"><i className="fab fa-facebook-f" /></SocLink>
              <SocLink size="small"><i className="fab fa-instagram" /></SocLink>
              <SocLink size="small"><i className="fab fa-tiktok" /></SocLink>
              <SocLink size="small"><i className="fab fa-youtube" /></SocLink>
            </Stack>
          </Stack>
        </Stack>
      </Container>
    </TopBarRoot>
  );
}
