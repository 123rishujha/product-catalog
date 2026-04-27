import { Box, Typography, Grid, Button, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ItemCard from "./ItemCard";
import useGetCategories from "../hooks/useGetCategories";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function CategorySection({ category, searchQuery }) {
  const navigate = useNavigate();

  const { CATEGORY_META, getItemsByCategory } = useGetCategories();

  const meta = CATEGORY_META[category] || CATEGORY_META.Cars;
  const Icon = meta.icon;
  const allItems = getItemsByCategory(category);

  const items = searchQuery
    ? allItems.filter((i) =>
        i.itemname.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : allItems;

  if (items.length === 0) return null;

  return (
    <Box
      id={`cat-${category}`}
      sx={{
        mb: { xs: 6, md: 8 },
        scrollMarginTop: "80px",
      }}
    >
      {/* Section Header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
          flexWrap: "wrap",
          gap: 1,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          {/* Icon pill */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              px: 2,
              py: 0.8,
              borderRadius: "100px",
              background: meta.bg,
              border: `1px solid ${meta.color}30`,
            }}
          >
            <Typography sx={{ fontSize: "1.2rem", lineHeight: 1 }}>
              <Icon sx={{ color: meta.color }} />
            </Typography>
            <Typography
              variant="h5"
              sx={{
                fontWeight: 700,
                color: meta.color,
                fontSize: { xs: "1rem", md: "1.2rem" },
              }}
            >
              {category}
            </Typography>
          </Box>
        </Box>

        <Button
          endIcon={<ArrowForwardIcon sx={{ fontSize: "0.9rem !important" }} />}
          onClick={() => navigate(`/category/${category}`)}
          size="small"
          sx={{
            color: meta.color,
            fontSize: "0.8rem",
            fontFamily: "'DM Sans', sans-serif",
            textTransform: "none",
            px: 2,
            py: 0.8,
            borderRadius: "100px",
            background: meta.bg,
            border: `1px solid ${meta.color}25`,
            "&:hover": {
              background: `${meta.color}15`,
            },
          }}
        >
          View All
        </Button>
      </Box>

      <Divider sx={{ mb: 3, borderColor: "rgba(255,255,255,0.05)" }} />

      {/* Items Grid */}
      <Grid container spacing={2}>
        {items.slice(0, 4).map((item, idx) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={item.itemname}>
            <ItemCard item={item} index={idx} />
          </Grid>
        ))}
      </Grid>

      {items.length > 4 && !searchQuery && (
        <Box sx={{ mt: 2.5, textAlign: "center" }}>
          <Button
            onClick={() => navigate(`/category/${category}`)}
            variant="outlined"
            size="small"
            sx={{
              color: meta.color,
              borderColor: `${meta.color}40`,
              borderRadius: "100px",
              textTransform: "none",
              fontFamily: "'DM Sans', sans-serif",
              px: 3,
              "&:hover": {
                borderColor: meta.color,
                background: meta.bg,
              },
            }}
          >
            See {items.length - 4} more in {category}
          </Button>
        </Box>
      )}
    </Box>
  );
}
