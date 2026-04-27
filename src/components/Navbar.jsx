import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  useScrollTrigger,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import useGetCategories from "../hooks/useGetCategories";
import DriveEtaIcon from "@mui/icons-material/DriveEta";
import StorefrontIcon from "@mui/icons-material/Storefront";

export default function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { CATEGORY_META, getCategories } = useGetCategories();
  const categories = getCategories();
  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 20 });

  const isHome = location.pathname === "/";

  const scrollToCategory = (cat) => {
    if (!isHome) {
      navigate("/");
      setTimeout(() => {
        document
          .getElementById(`cat-${cat}`)
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document
        .getElementById(`cat-${cat}`)
        ?.scrollIntoView({ behavior: "smooth" });
    }
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          background: trigger ? "rgba(8, 11, 16, 0.92)" : "transparent",
          backdropFilter: trigger ? "blur(20px)" : "none",
          borderBottom: trigger
            ? "1px solid rgba(255,255,255,0.06)"
            : "1px solid transparent",
          transition: "all 0.3s ease",
        }}
      >
        <Toolbar
          sx={{
            px: { xs: 2, md: 4 },
            maxWidth: 1400,
            width: "100%",
            mx: "auto",
          }}
        >
          {/* Logo */}
          <Box
            onClick={() => navigate("/")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              cursor: "pointer",
              mr: 4,
              flexShrink: 0,
              backgroundColor: "secondary.main",
              padding: 0.5,
              borderRadius: "8px",
            }}
          >
            <StorefrontIcon sx={{ color: "primary.main" }} />

            <Typography
              variant="h6"
              sx={{
                fontWeight: 800,
                fontSize: "1.1rem",
                letterSpacing: "-0.02em",
                background: "linear-gradient(90deg, #F0F4F8, #8A95A3)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              KATALOG
            </Typography>
          </Box>

          {/* Desktop nav */}
          <Box
            sx={{ display: { xs: "none", md: "flex" }, gap: 0.5, flexGrow: 1 }}
          >
            {categories.map((cat) => {
              const meta = CATEGORY_META[cat];
              const Icon = meta.icon;
              return (
                <Button
                  key={cat}
                  startIcon={<Icon style={{ color: meta.color }} />}
                  onClick={() => scrollToCategory(cat)}
                  size="small"
                  sx={{
                    color: "text.secondary",
                    textTransform: "none",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.85rem",
                    borderRadius: "100px",
                    px: 1.8,
                    "&:hover": {
                      color: meta.color,
                      background: meta.bg,
                    },
                  }}
                >
                  {cat}
                </Button>
              );
            })}
          </Box>

          {/* Mobile menu */}
          <IconButton
            sx={{
              ml: "auto",
              display: { xs: "flex", md: "none" },
              color: "text.secondary",
            }}
            onClick={() => setDrawerOpen(true)}
          >
            <MenuIcon />
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 260,
            background: "#0F1318",
            borderLeft: "1px solid rgba(255,255,255,0.07)",
            pt: 2,
          },
        }}
      >
        <Box sx={{ px: 2, pb: 2, mb: 1 }}>
          <Typography
            variant="caption"
            sx={{ color: "text.secondary", fontFamily: "'DM Mono', monospace" }}
          >
            CATEGORIES
          </Typography>
        </Box>
        <List>
          {categories.map((cat) => {
            const meta = CATEGORY_META[cat];
            const Icon = meta.icon;
            return (
              <ListItem key={cat} disablePadding>
                <ListItemButton
                  onClick={() => scrollToCategory(cat)}
                  sx={{
                    mx: 1,
                    borderRadius: "12px",
                    mb: 0.5,
                    gap: 2,
                    "&:hover": { background: meta.bg },
                  }}
                >
                  <Typography sx={{ fontSize: "1.2rem" }}>
                    <Icon sx={{ color: meta.color }} />
                  </Typography>
                  <Typography sx={{ fontWeight: 600, color: meta.color }}>
                    {cat}
                  </Typography>
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Drawer>
    </>
  );
}
