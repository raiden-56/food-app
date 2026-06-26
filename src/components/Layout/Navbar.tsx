import { useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  Typography,
  Button,
  IconButton,
  Stack,
  useMediaQuery,
  useTheme,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { styled } from "@mui/material/styles";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import { useAppDispatch } from "../../hooks/useAppDispatch";

const LogoBox = styled(Box)({
  display: "flex",
  alignItems: "center",
  gap: 10,
});

const LogoIcon = styled(Box)({
  width: 46,
  height: 46,
  borderRadius: "50%",
  background: "linear-gradient(135deg, #e8281a, #f6a623)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  fontSize: "1.3rem",
  color: "#fff",
  boxShadow: "0 4px 15px rgba(232,40,26,0.35)",
});

const BrandName = styled(Typography)({
  fontFamily: '"Playfair Display", serif',
  fontSize: "1.5rem",
  fontWeight: 900,
  color: "#1a1a1a",
  lineHeight: 1.1,
  "& span": { color: "#e8281a" },
});

const NavBtn = styled(Button)({
  fontSize: "0.87rem",
  fontWeight: 500,
  color: "#333",
  padding: "26px 13px",
  borderRadius: 0,
  position: "relative",
  minWidth: "auto",
  "&::after": {
    content: '""',
    position: "absolute",
    bottom: 0,
    left: "50%",
    transform: "translateX(-50%)",
    width: 0,
    height: 3,
    background: "#e8281a",
    borderRadius: "3px 3px 0 0",
    transition: "0.3s",
  },
  "&:hover::after, &.active::after": { width: "55%" },
  "&:hover": { color: "#e8281a !important", background: "transparent" },
});

const CtaBtn = styled(Button)({
  background: "linear-gradient(135deg, #e8281a, #c01e12)",
  color: "#fff",
  borderRadius: 2,
  padding: "10px 20px",
  fontSize: "0.84rem",
  fontWeight: 600,
  boxShadow: "0 4px 15px rgba(232,40,26,0.3)",
  "&:hover": {
    transform: "translateY(-2px)",
    boxShadow: "0 8px 22px rgba(232,40,26,0.4)",
    background: "linear-gradient(135deg, #e8281a, #c01e12)",
  },
});

const sections = [
  { id: "hero", label: "Home" },
  { id: "about", label: "About" },
  { id: "menu", label: "Menu" },
  { id: "chefs", label: "Chefs" },
  { id: "reservation", label: "Reservation" },
  { id: "testimonials", label: "Reviews" },
  { id: "contact-section", label: "Contact" },
];

export default function Navbar() {
  const dispatch = useAppDispatch();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("lg"));
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop - 110;
          const bot = top + el.offsetHeight;
          if (window.scrollY >= top && window.scrollY < bot) {
            setActiveSection(sec.id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setDrawerOpen(false);
    }
  };

  return (
    <>
      <AppBar
        position="sticky"
        elevation={scrolled ? 4 : 0}
        sx={{ bgcolor: "#fff", transition: "0.4s", zIndex: 990 }}
      >
        <Container>
          <Toolbar disableGutters sx={{ minHeight: "auto !important", py: 0 }}>
            <LogoBox>
              <LogoIcon>
                <i className="fas fa-utensils" />
              </LogoIcon>
              <Box>
                <BrandName>
                  Fo<span>od</span>
                </BrandName>
                <Typography
                  sx={{
                    fontSize: "0.62rem",
                    textTransform: "uppercase",
                    letterSpacing: 2,
                    color: "#aaa",
                  }}
                >
                  Fast Food & Restaurant
                </Typography>
              </Box>
            </LogoBox>

            {!isMobile && (
              <Stack direction="row" sx={{ mx: "auto" }}>
                {sections.map((s) => (
                  <NavBtn
                    key={s.id}
                    className={activeSection === s.id ? "active" : ""}
                    onClick={() => scrollTo(s.id)}
                  >
                    {s.label}
                  </NavBtn>
                ))}
              </Stack>
            )}

            <Stack
              direction="row"
              spacing={0.5}
              sx={{ alignItems: "center", ml: isMobile ? "auto" : 0 }}
            >
              <IconButton
                onClick={() => dispatch({ type: "ui/openSearch" })}
                sx={{ color: "#555" }}
              >
                <SearchIcon />
              </IconButton>
              {!isMobile && (
                <CtaBtn
                  startIcon={<ShoppingBagIcon />}
                  onClick={() => scrollTo("menu")}
                >
                  Order Now
                </CtaBtn>
              )}
              {isMobile && (
                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  sx={{ color: "#e8281a" }}
                >
                  <MenuIcon />
                </IconButton>
              )}
            </Stack>
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box sx={{ width: 260, pt: 2 }}>
          <List>
            {sections.map((s) => (
              <ListItemButton
                key={s.id}
                onClick={() => scrollTo(s.id)}
                selected={activeSection === s.id}
              >
                <ListItemText primary={s.label} />
              </ListItemButton>
            ))}
            <ListItemButton onClick={() => scrollTo("menu")}>
              <ListItemText
                primary="Order Now"
                sx={{
                  "& .MuiListItemText-primary": {
                    color: "#e8281a",
                    fontWeight: 700,
                  },
                }}
              />
            </ListItemButton>
          </List>
        </Box>
      </Drawer>
    </>
  );
}
