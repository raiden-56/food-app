import {
  Box,
  Container,
  Grid,
  Typography,
  Stack,
  Link as MuiLink,
} from "@mui/material";
import { styled } from "@mui/material/styles";

const FooterRoot = styled(Box)({
  background: "#1a1a1a",
  padding: "68px 0 0",
});

const BrandName = styled(Typography)({
  fontFamily: '"Playfair Display", serif',
  fontSize: "1.9rem",
  fontWeight: 900,
  color: "#fff",
  "& span": { color: "#e8281a" },
});

const FTitle = styled(Typography)({
  color: "#fff",
  fontSize: "0.95rem",
  fontWeight: 700,
  marginBottom: 18,
  paddingBottom: 9,
  borderBottom: "2px solid #e8281a",
  display: "inline-block",
  fontFamily: '"Poppins", sans-serif',
});

const FLink = styled(MuiLink)({
  color: "#777",
  fontSize: "0.86rem",
  display: "inline-flex",
  alignItems: "center",
  gap: 7,
  cursor: "pointer",
  "&:hover": { color: "#f6a623", paddingLeft: 5 },
  "& i": { color: "#e8281a", fontSize: "0.68rem" },
});

const SocBtn = styled(IconButton)({
  width: 36,
  height: 36,
  borderRadius: "9px",
  background: "rgba(255,255,255,0.06)",
  color: "#777",
  fontSize: "0.88rem",
  "&:hover": {
    background: "#e8281a",
    color: "#fff",
    transform: "translateY(-3px)",
  },
});

function IconButton({ children, ...props }: any) {
  return (
    <Box
      component="a"
      href="#"
      sx={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
      }}
      {...props}
    >
      {children}
    </Box>
  );
}

export default function Footer() {
  return (
    <FooterRoot>
      <Container>
        <Grid container spacing={5}>
          <Grid size={{ xs: 12, md: 4 }}>
            <BrandName>
              Fo<span>od</span>
            </BrandName>
            <Typography
              sx={{
                color: "#777",
                fontSize: "0.86rem",
                lineHeight: 1.8,
                mt: 1,
              }}
            >
              We bring the world's finest flavors together in a fast, friendly,
              and affordable experience. Every meal crafted with love.
            </Typography>
            <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
              <SocBtn>
                <i className="fab fa-facebook-f" />
              </SocBtn>
              <SocBtn>
                <i className="fab fa-instagram" />
              </SocBtn>
              <SocBtn>
                <i className="fab fa-twitter" />
              </SocBtn>
              <SocBtn>
                <i className="fab fa-youtube" />
              </SocBtn>
              <SocBtn>
                <i className="fab fa-tiktok" />
              </SocBtn>
            </Stack>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <FTitle>Quick Links</FTitle>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
              {[
                "Home",
                "About Us",
                "Our Menu",
                "Reservation",
                "Blog",
                "Contact",
              ].map((l) => (
                <Box component="li" key={l} sx={{ mb: 1 }}>
                  <FLink href={`#${l.toLowerCase().replace(/\s+/g, "-")}`}>
                    <i className="fas fa-chevron-right" />
                    {l}
                  </FLink>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid size={{ xs: 6, md: 2 }}>
            <FTitle>Our Menu</FTitle>
            <Box component="ul" sx={{ listStyle: "none", p: 0, m: 0 }}>
              {[
                "Burgers",
                "Pizza",
                "Fried Chicken",
                "Wraps & Rolls",
                "Pasta",
                "Desserts",
              ].map((l) => (
                <Box component="li" key={l} sx={{ mb: 1 }}>
                  <FLink href="#menu">
                    <i className="fas fa-chevron-right" />
                    {l}
                  </FLink>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid size={{ xs: 12, md: 4 }}>
            <FTitle>Get In Touch</FTitle>
            {[
              {
                icon: "fa-map-marker-alt",
                label: "Address",
                val: "42 Flavor Street, Manhattan, NY 10001",
              },
              {
                icon: "fa-phone-alt",
                label: "Phone",
                val: "+1 (800) 123-4567",
              },
              {
                icon: "fa-envelope",
                label: "Email",
                val: "hello@sarabfood.com",
              },
              {
                icon: "fa-clock",
                label: "Hours",
                val: "Wed - Sun: 09 AM - 11 PM",
              },
            ].map((item) => (
              <Stack
                direction="row"
                spacing={1.5}
                key={item.label}
                sx={{ mb: 1.5 }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1,
                    background: "rgba(232,40,26,0.14)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#e8281a",
                    fontSize: "0.82rem",
                    flexShrink: 0,
                  }}
                >
                  <i className={`fas ${item.icon}`} />
                </Box>
                <Box
                  sx={{ color: "#777", fontSize: "0.83rem", lineHeight: 1.6 }}
                >
                  <strong
                    style={{
                      color: "#bbb",
                      display: "block",
                      fontSize: "0.77rem",
                    }}
                  >
                    {item.label}
                  </strong>
                  {item.val}
                </Box>
              </Stack>
            ))}
          </Grid>
        </Grid>
        <Box
          sx={{
            borderTop: "1px solid rgba(255,255,255,0.06)",
            py: 1.5,
            mt: 5,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 1,
          }}
        >
          <Typography sx={{ color: "#555", fontSize: "0.8rem" }}>
            &copy; 2026{" "}
            <Box component="span" sx={{ color: "#e8281a" }}>
              Sarab Restaurant
            </Box>
            . All Rights Reserved.
          </Typography>
          <Stack direction="row" spacing={2}>
            <MuiLink href="#" sx={{ color: "#555", fontSize: "0.8rem" }}>
              Privacy Policy
            </MuiLink>
            <MuiLink href="#" sx={{ color: "#555", fontSize: "0.8rem" }}>
              Terms
            </MuiLink>
            <MuiLink href="#" sx={{ color: "#555", fontSize: "0.8rem" }}>
              Cookies
            </MuiLink>
          </Stack>
        </Box>
      </Container>
    </FooterRoot>
  );
}
