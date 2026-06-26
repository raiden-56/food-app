import { Box, styled, keyframes } from '@mui/material';

const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;

const Root = styled(Box)({
  background: '#e8281a', padding: '13px 0', overflow: 'hidden',
});

const Track = styled(Box)({
  display: 'flex', gap: 38, whiteSpace: 'nowrap',
  animation: `${marquee} 22s linear infinite`,
});

const Item = styled(Box)({
  display: 'inline-flex', alignItems: 'center', gap: 10,
  color: '#fff', fontSize: '0.86rem', fontWeight: 500,
  '& i': { color: 'rgba(255,255,255,0.55)', fontSize: '0.55rem' },
});

const items = [
  'Crispy Fried Chicken', 'Gourmet Burgers', 'Artisan Pizzas',
  'Fresh Wraps & Rolls', 'Loaded Fries', 'Ice Cream Shakes',
  'Grilled Sandwiches',
];

export default function MarqueeSection() {
  return (
    <Root>
      <Track>
        {[...items, ...items].map((item, i) => (
          <Item key={i}><i className="fas fa-circle" />{item}</Item>
        ))}
      </Track>
    </Root>
  );
}
