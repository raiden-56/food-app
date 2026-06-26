import { Box, Container, Grid, Typography, Button } from "@mui/material";
import { styled } from "@mui/material/styles";
import menuItems from "../../data/menuItems";
import { filterButtons } from "../../data/categories";
import { useAppDispatch } from "../../hooks/useAppDispatch";
import { openMenuModal } from "../../store/uiSlice";
import RedButton from "../UI/RedButton";
import SectionHeader from "../UI/SectionHeader";

const FilterBtn = styled(Button)({
  border: "2px solid #e5e5e5",
  background: "#fff",
  borderRadius: 50,
  px: 3,
  py: 1,
  fontSize: "0.84rem",
  fontWeight: 600,
  color: "#666",
  m: 0.5,
  minWidth: "auto",
  "&.active, &:hover": {
    background: "#e8281a",
    borderColor: "#e8281a",
    color: "#fff",
    boxShadow: "0 5px 18px rgba(232,40,26,0.24)",
  },
});

const MenuCard = styled(Box)({
  background: "#fff",
  borderRadius: 2,
  overflow: "hidden",
  transition: "0.4s",
  cursor: "pointer",
  boxShadow: "0 4px 22px rgba(0,0,0,0.07)",
  "&:hover": {
    transform: "translateY(-9px)",
    boxShadow: "0 18px 48px rgba(0,0,0,0.13)",
  },
  "&:hover .menu-img": { transform: "scale(1.09)" },
});

interface Props {
  activeFilter: string;
  setActiveFilter: (f: string) => void;
}

export default function MenuSection({ activeFilter, setActiveFilter }: Props) {
  const dispatch = useAppDispatch();
  const filtered =
    activeFilter === "all"
      ? menuItems
      : menuItems.filter((m) => m.cat === activeFilter);

  return (
    <Box sx={{ background: "#f9f5f0", py: { xs: 7, md: 11 } }} id="menu">
      <Container>
        <SectionHeader
          sub="What's Cooking"
          title="Our Delicious"
          highlight="Menu"
        />

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 1.5,
            mb: 4,
          }}
          data-aos="fade-up"
        >
          {filterButtons.map((f) => (
            <FilterBtn
              key={f}
              className={activeFilter === f ? "active" : ""}
              onClick={() => setActiveFilter(f)}
            >
              {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
            </FilterBtn>
          ))}
        </Box>

        <Grid container spacing={3}>
          {filtered.map((item, i) => (
            <Grid
              size={{ xs: 12, sm: 6, lg: 4 }}
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={(i % 3) * 80}
            >
              <MenuCard onClick={() => dispatch(openMenuModal(item))}>
                <Box
                  sx={{
                    position: "relative",
                    overflow: "hidden",
                    height: 215,
                    bgcolor: "#fef0dc",
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.title}
                    className="menu-img"
                    sx={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      transition: "0.5s",
                    }}
                  />
                  {item.badge && (
                    <Box
                      sx={{
                        position: "absolute",
                        top: 13,
                        left: 13,
                        borderRadius: 1,
                        px: 1.5,
                        py: 0.3,
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        color: item.badge.type === "hot" ? "#1a1a1a" : "#fff",
                        background:
                          item.badge.type === "new"
                            ? "#2d6a4f"
                            : item.badge.type === "hot"
                              ? "#f6a623"
                              : "#e8281a",
                      }}
                    >
                      {item.badge.type === "hot" && (
                        <i className="fas fa-star" style={{ marginRight: 3 }} />
                      )}
                      {item.badge.type === "new" && (
                        <i className="fas fa-star" style={{ marginRight: 3 }} />
                      )}
                      {item.badge.label}
                    </Box>
                  )}
                  <Box
                    sx={{
                      position: "absolute",
                      top: 13,
                      right: 13,
                      width: 33,
                      height: 33,
                      borderRadius: "50%",
                      background: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#ccc",
                      cursor: "pointer",
                      boxShadow: "0 2px 9px rgba(0,0,0,0.1)",
                      "&:hover": { color: "#e8281a", transform: "scale(1.18)" },
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <i className="far fa-heart" />
                  </Box>
                </Box>
                <Box sx={{ p: 2 }}>
                  <Typography
                    sx={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      color: "#f6a623",
                      textTransform: "uppercase",
                      letterSpacing: 1,
                      mb: 0.5,
                    }}
                  >
                    {item.cat}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "1.05rem",
                      fontWeight: 700,
                      fontFamily: '"Playfair Display",serif',
                      mb: 0.5,
                    }}
                  >
                    {item.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.78rem",
                      color: "#aaa",
                      mb: 1.5,
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc.length > 80
                      ? item.desc.slice(0, 80) + "..."
                      : item.desc}
                  </Typography>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Box>
                      <Typography
                        sx={{
                          fontSize: "1.25rem",
                          fontWeight: 800,
                          color: "#e8281a",
                          fontFamily: '"Playfair Display",serif',
                        }}
                      >
                        {item.price}
                        {item.old && (
                          <Box
                            component="small"
                            sx={{
                              fontSize: "0.72rem",
                              fontWeight: 400,
                              color: "#ccc",
                              textDecoration: "line-through",
                              ml: 0.5,
                            }}
                          >
                            {item.old}
                          </Box>
                        )}
                      </Typography>
                      <Typography
                        sx={{ fontSize: "0.73rem", color: "#f6a623" }}
                      >
                        <i className="fas fa-star" />{" "}
                        <Typography
                          component="span"
                          sx={{ color: "#bbb", fontSize: "0.7rem" }}
                        >
                          ({item.reviews})
                        </Typography>
                      </Typography>
                    </Box>
                    <Box
                      sx={{
                        width: 36,
                        height: 36,
                        borderRadius: "50%",
                        background: "linear-gradient(135deg, #e8281a, #c01e12)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        cursor: "pointer",
                        fontSize: "1rem",
                        boxShadow: "0 4px 11px rgba(232,40,26,0.28)",
                        "&:hover": { transform: "scale(1.15) rotate(90deg)" },
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        dispatch(openMenuModal(item));
                      }}
                    >
                      <i className="fas fa-plus" />
                    </Box>
                  </Box>
                </Box>
              </MenuCard>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: "center", mt: 5 }}>
          <RedButton startIcon={<i className="fas fa-th-large" />}>
            View Full Menu
          </RedButton>
        </Box>
      </Container>
    </Box>
  );
}
