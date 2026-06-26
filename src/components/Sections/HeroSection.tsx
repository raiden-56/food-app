import { useState } from "react";
import { Box, Container, Grid, Typography, Stack } from "@mui/material";
import { styled, keyframes } from "@mui/material/styles";
import RedButton from "../UI/RedButton";

const float = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-28px); }
`;

const floatCard = keyframes`
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-9px); }
`;

const HeroRoot = styled(Box)({
  background: "#fff8f0",
  minHeight: "92vh",
  display: "flex",
  alignItems: "center",
  position: "relative",
  overflow: "hidden",
});

const BgText = styled(Typography)({
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%,-50%)",
  fontSize: "22vw",
  fontWeight: 900,
  fontFamily: '"Playfair Display", serif',
  color: "rgba(0,0,0,0.04)",
  pointerEvents: "none",
  whiteSpace: "nowrap",
});

const Circle = styled(Box)({
  position: "absolute",
  borderRadius: "50%",
});

const HeroCircle = styled(Box)({
  width: 480,
  height: 480,
  borderRadius: "50%",
  background: "radial-gradient(circle at 40% 40%, #fff8f0, #ffe5c8)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  margin: "0 auto",
  position: "relative",
  boxShadow: "0 28px 76px rgba(232,40,26,0.14)",
  "@media (max-width: 991px)": { width: 320, height: 320 },
  "@media (max-width: 767px)": { width: 260, height: 260 },
  "@media (max-width: 480px)": { width: 220, height: 220 },
  "& img": {
    width: "90%",
    height: "90%",
    objectFit: "cover",
    borderRadius: "50%",
  },
});

const FloatCard = styled(Box)({
  position: "absolute",
  background: "#fff",
  borderRadius: 2,
  padding: "10px 15px",
  boxShadow: "0 8px 40px rgba(0,0,0,0.1)",
  display: "flex",
  alignItems: "center",
  gap: 9,
});

export default function HeroSection() {
  const [, setVideoOpen] = useState(false);

  return (
    <HeroRoot id="hero">
      <Circle
        sx={{
          width: 480,
          height: 480,
          background:
            "radial-gradient(circle, rgba(232,40,26,0.07), transparent 70%)",
          top: -90,
          right: -80,
          animation: `${float} 8s ease-in-out infinite`,
          "@media (max-width: 991px)": { width: 280, height: 280 },
        }}
      />
      <Circle
        sx={{
          width: 280,
          height: 280,
          background:
            "radial-gradient(circle, rgba(246,166,35,0.09), transparent 70%)",
          bottom: -50,
          left: "8%",
          animation: `${float} 10s ease-in-out infinite reverse`,
        }}
      />
      <BgText>FOOD</BgText>
      <Container>
        <Grid
          container
          spacing={5}
          sx={{ alignItems: "center", minHeight: "88vh" }}
        >
          <Grid size={{ xs: 12, lg: 6 }}>
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                gap: 1,
                background: "#fff",
                borderRadius: 30,
                p: "6px 16px 6px 6px",
                boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                mb: 2.5,
                display: "inline-flex",
              }}
            >
              <Box
                sx={{
                  width: 30,
                  height: 30,
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #e8281a, #f6a623)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  fontSize: "0.78rem",
                }}
              >
                <i className="fas fa-star" />
              </Box>
              <Typography
                sx={{ fontSize: "0.76rem", fontWeight: 600, color: "#1a1a1a" }}
              >
                #1 Rated Fast Food Restaurant in New York
              </Typography>
            </Stack>

            <Typography
              variant="h5"
              sx={{
                fontSize: "clamp(2.7rem, 6vw, 3.8rem)",
                lineHeight: 1.1,
                mb: 1.5,
              }}
            >
              Delicious{" "}
              <Box
                component="span"
                sx={{
                  color: "#e8281a",
                  position: "relative",
                  display: "inline-block",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    bottom: 2,
                    left: 0,
                    right: 0,
                    height: 7,
                    background: "rgba(232,40,26,0.14)",
                    borderRadius: 1,
                    zIndex: -1,
                  },
                }}
              >
                Fast Food
              </Box>
              <br />
              for Every Moment
            </Typography>

            <Typography
              sx={{
                fontSize: "1rem",
                color: "#666",
                lineHeight: 1.8,
                maxWidth: 470,
                mb: 3.5,
              }}
            >
              Experience bold flavors crafted from premium ingredients. From
              crispy burgers to gourmet pizzas - every bite is an adventure
              worth savoring.
            </Typography>

            <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap", mb: 2 }}>
              <RedButton
                startIcon={<i className="fas fa-utensils" />}
                onClick={() =>
                  document
                    .getElementById("menu")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Menu
              </RedButton>
              <Stack
                direction="row"
                spacing={1.5}
                onClick={() => setVideoOpen(true)}
                sx={{
                  alignItems: "center",
                  cursor: "pointer",
                  color: "#1a1a1a",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  p: "10px 16px",
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "#fff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
                    color: "#e8281a",
                    flexShrink: 0,
                    transition: "0.3s",
                    "&:hover": {
                      background: "#e8281a",
                      color: "#fff",
                      transform: "scale(1.1)",
                    },
                  }}
                >
                  <i className="fas fa-play" />
                </Box>
                <span>Watch Our Story</span>
              </Stack>
            </Stack>

            <Stack
              direction="row"
              spacing={2.5}
              sx={{ flexWrap: "wrap", mt: 4 }}
            >
              {[
                { num: "850", suffix: "+", label: "Happy Customers" },
                { num: "120", suffix: "+", label: "Menu Items" },
                { num: "15", suffix: "+", label: "Expert Chefs" },
                { num: "12", suffix: "yr", label: "Experience" },
              ].map((s, i) => (
                <Stack
                  direction="row"
                  spacing={1}
                  key={s.label}
                  sx={{ alignItems: "center" }}
                >
                  {i > 0 && (
                    <Box sx={{ width: 1, height: 38, background: "#ddd" }} />
                  )}
                  <Box>
                    <Typography
                      sx={{
                        fontFamily: '"Playfair Display", serif',
                        fontSize: "1.9rem",
                        fontWeight: 900,
                        color: "#1a1a1a",
                        lineHeight: 1,
                      }}
                    >
                      {s.num}
                      <Box
                        component="em"
                        sx={{ color: "#e8281a", fontStyle: "normal" }}
                      >
                        {s.suffix}
                      </Box>
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: "0.7rem",
                        color: "#aaa",
                        textTransform: "uppercase",
                        letterSpacing: 1,
                      }}
                    >
                      {s.label}
                    </Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, lg: 6 }}>
            <Box sx={{ position: "relative", textAlign: "center" }}>
              <HeroCircle>
                <img src="/img/banner-img.jpg" alt="Burger" />
              </HeroCircle>
              <FloatCard
                sx={{
                  top: 55,
                  left: -15,
                  animation: `${floatCard} 4s ease-in-out infinite`,
                  display: { xs: "none", md: "flex" },
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1,
                    background: "rgba(232,40,26,0.11)",
                    color: "#e8281a",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <i className="fas fa-fire" />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "#1a1a1a",
                      lineHeight: 1,
                    }}
                  >
                    Hot Deal
                  </Typography>
                  <Typography sx={{ fontSize: "0.66rem", color: "#999" }}>
                    30% off today
                  </Typography>
                </Box>
              </FloatCard>
              <FloatCard
                sx={{
                  bottom: 75,
                  right: -25,
                  animation: `${floatCard} 4s ease-in-out infinite 1.5s`,
                  display: { xs: "none", md: "flex" },
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1,
                    background: "rgba(246,166,35,0.14)",
                    color: "#f6a623",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <i className="fas fa-star" />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "#1a1a1a",
                      lineHeight: 1,
                    }}
                  >
                    4.9/5
                  </Typography>
                  <Typography sx={{ fontSize: "0.66rem", color: "#999" }}>
                    2k+ reviews
                  </Typography>
                </Box>
              </FloatCard>
              <FloatCard
                sx={{
                  top: "38%",
                  right: -45,
                  animation: `${floatCard} 4s ease-in-out infinite 0.8s`,
                  display: { xs: "none", md: "flex" },
                }}
              >
                <Box
                  sx={{
                    width: 34,
                    height: 34,
                    borderRadius: 1,
                    background: "rgba(45,106,79,0.11)",
                    color: "#2d6a4f",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <i className="fas fa-clock" />
                </Box>
                <Box>
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontSize: "0.92rem",
                      color: "#1a1a1a",
                      lineHeight: 1,
                    }}
                  >
                    20 min
                  </Typography>
                  <Typography sx={{ fontSize: "0.66rem", color: "#999" }}>
                    Fast delivery
                  </Typography>
                </Box>
              </FloatCard>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </HeroRoot>
  );
}
