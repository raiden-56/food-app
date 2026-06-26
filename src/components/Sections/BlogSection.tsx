import { Box, Container, Grid, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import blogPosts from '../../data/blogPosts';
import SectionHeader from '../UI/SectionHeader';

const BlogCard = styled(Box)({
  background: '#fff', borderRadius: 2, overflow: 'hidden',
  transition: '0.4s', boxShadow: '0 4px 18px rgba(0,0,0,0.06)',
  '&:hover': { transform: 'translateY(-7px)', boxShadow: '0 20px 60px rgba(0,0,0,0.18)' },
  '&:hover .blimg-inner': { transform: 'scale(1.06)' },
});

export default function BlogSection() {
  return (
    <Box sx={{ background: '#f9f5f0', py: { xs: 7, md: 11 } }} id="blog">
      <Container>
        <SectionHeader sub="News & Updates" title="Our Latest" highlight="Blog Posts" />
        <Grid container spacing={3}>
          {blogPosts.map((post, i) => (
            <Grid size={{ xs: 12, md: 6, lg: 4 }} key={post.id}
              data-aos="fade-up" data-aos-delay={i * 80}>
              <BlogCard>
                <Box sx={{ position: 'relative', height: 195, overflow: 'hidden' }}>
                  <Box component="img" src={post.img} alt={post.title}
                    className="blimg-inner"
                    sx={{ width: '100%', height: '100%', objectFit: 'cover', transition: '0.5s' }} />
                  <Box sx={{
                    position: 'absolute', top: 14, left: 14, bgcolor: '#e8281a',
                    color: '#fff', borderRadius: 1, px: 1.5, py: 0.5, textAlign: 'center', lineHeight: 1.2,
                  }}>
                    <Typography sx={{ fontSize: '1.15rem', fontWeight: 800, display: 'block' }}>{post.day}</Typography>
                    <Typography sx={{ fontSize: '0.63rem', textTransform: 'uppercase', letterSpacing: 0.8 }}>{post.month}</Typography>
                  </Box>
                </Box>
                <Box sx={{ p: 2.5 }}>
                  <Typography sx={{ fontSize: '0.7rem', fontWeight: 600, color: '#e8281a', textTransform: 'uppercase', letterSpacing: 0.8, mb: 1 }}>
                    {post.tag}
                  </Typography>
                  <Typography sx={{ fontSize: '1rem', fontWeight: 700, mb: 1, lineHeight: 1.4 }}>
                    <Box component="a" href="#" sx={{ color: '#1a1a1a', textDecoration: 'none', '&:hover': { color: '#e8281a' } }}>
                      {post.title}
                    </Box>
                  </Typography>
                  <Box sx={{ display: 'flex', gap: 2, fontSize: '0.76rem', color: '#bbb', mb: 1.5 }}>
                    <span><i className="fas fa-user" style={{ color: '#e8281a', marginRight: 3 }} />{post.author}</span>
                    <span><i className="fas fa-comment" style={{ color: '#e8281a', marginRight: 3 }} />{post.comments}</span>
                  </Box>
                  <Box component="a" href="#"
                    sx={{
                      fontSize: '0.8rem', fontWeight: 600, color: '#e8281a',
                      display: 'inline-flex', alignItems: 'center', gap: 0.5, textDecoration: 'none',
                      '&:hover': { color: '#1a1a1a' },
                      '&:hover i': { transform: 'translateX(5px)' },
                    }}>
                    Read More <i className="fas fa-arrow-right" style={{ transition: '0.3s' }} />
                  </Box>
                </Box>
              </BlogCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
