import { Box, Container, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import testimonials from '../../data/testimonials';
import SectionHeader from '../UI/SectionHeader';

const TestCard = styled(Box)({
  background: '#fff8f0', borderRadius: 2, p: 3.5,
  position: 'relative', overflow: 'hidden', transition: '0.4s',
  '&:hover': { transform: 'translateY(-5px)', boxShadow: '0 8px 40px rgba(0,0,0,0.1)' },
});

export default function TestimonialsSection() {
  return (
    <Box sx={{ py: { xs: 7, md: 11 } }} id="testimonials">
      <Container>
        <SectionHeader sub="What People Say" title="Our Customers" highlight="Feedback" />
        <Box data-aos="fade-up">
          <Swiper
            modules={[Autoplay, Pagination]}
            spaceBetween={22}
            slidesPerView={1}
            loop
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map((t) => (
              <SwiperSlide key={t.id}>
                <TestCard>
                  <Typography sx={{
                    position: 'absolute', top: 18, right: 22,
                    fontSize: '4.5rem', color: 'rgba(232,40,26,0.07)',
                    fontFamily: '"Playfair Display",serif', lineHeight: 1,
                  }}>"</Typography>
                  <Box sx={{ color: '#f6a623', fontSize: '0.83rem', mb: 1.5 }}>
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <i key={i} className="fas fa-star" />
                    ))}
                  </Box>
                  <Typography sx={{ fontSize: '0.88rem', color: '#666', lineHeight: 1.8, mb: 2 }}>
                    {t.text}
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Box component="img" src={t.img} alt={t.name}
                      sx={{ width: 46, height: 46, borderRadius: '50%', objectFit: 'cover', border: '3px solid #e8281a' }} />
                    <Box>
                      <Typography sx={{ fontWeight: 700, fontSize: '0.88rem', color: '#1a1a1a' }}>{t.name}</Typography>
                      <Typography sx={{ fontSize: '0.73rem', color: '#aaa' }}>{t.role}</Typography>
                    </Box>
                  </Box>
                </TestCard>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
      </Container>
    </Box>
  );
}
