import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Grid,
  Button,
  Breadcrumbs,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useGetCategories from "../hooks/useGetCategories";
import ItemCard from "../components/ItemCard";

export default function CategoryPage() {
  const { category: cat } = useParams();
  const navigate = useNavigate();
  const { CATEGORY_META, getItemsByCategory } = useGetCategories();
  const items = getItemsByCategory(cat);
  const meta = CATEGORY_META[cat] || CATEGORY_META.Cars;
  const Icon = meta.icon;

  return (
    <Box sx={{ minHeight: "100vh", background: "#080B10" }}>
      {/* Hero bar */}
      <Box
        sx={{
          pt: 12,
          pb: 5,
          px: { xs: 2, md: 4 },
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        {/* Glow */}
        <Box
          sx={{
            position: "absolute",
            top: -100,
            left: "20%",
            width: 600,
            height: 400,
            borderRadius: "50%",
            background: `radial-gradient(circle, ${meta.color}18 0%, transparent 70%)`,
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="xl">
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate("/")}
            sx={{
              color: "text.secondary",
              textTransform: "none",
              fontFamily: "'DM Sans', sans-serif",
              mb: 3,
              borderRadius: "100px",
              px: 2,
              "&:hover": { color: meta.color, background: meta.bg },
            }}
          >
            Back to Catalog
          </Button>

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              flexWrap: "wrap",
            }}
          >
            <Typography sx={{ fontSize: "3rem", lineHeight: 1 }}>
              <Icon sx={{ color: meta.color, fontSize: "5rem" }} />
            </Typography>
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontWeight: 800,
                  fontSize: { xs: "2rem", md: "3rem" },
                  letterSpacing: "-0.03em",
                  background: meta.gradient,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                {cat}
              </Typography>
              <Typography variant="body2" sx={{ color: "text.secondary" }}>
                {items.length} items in this category
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Grid */}
      <Container maxWidth="xl" sx={{ py: 5, px: { xs: 2, md: 4 } }}>
        <Grid container spacing={2.5}>
          {items.map((item, idx) => (
            <Grid item xs={12} sm={6} md={4} lg={3} key={item.itemname}>
              <ItemCard item={item} index={idx} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
