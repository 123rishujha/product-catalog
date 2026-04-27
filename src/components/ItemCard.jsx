import { Box, Card, CardMedia, Typography, Chip, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";
import useGetCategories from "../hooks/useGetCategories";

export default function ItemCard({ item, index = 0 }) {
  const navigate = useNavigate();
  const { CATEGORY_META, getItemsByCategory } = useGetCategories();
  const meta = CATEGORY_META[item.category] || CATEGORY_META.Cars;

  const handleClick = () => {
    navigate(`/item/${item.itemname}`);
  };

  return (
    <Card
      onClick={handleClick}
      sx={{
        cursor: "pointer",
        borderRadius: "20px",
        overflow: "hidden",
        position: "relative",
        animationDelay: `${index * 60}ms`,
        animation: "fadeSlideUp 0.5s both ease-out",
        "@keyframes fadeSlideUp": {
          from: { opacity: 0, transform: "translateY(20px)" },
          to: { opacity: 1, transform: "translateY(0)" },
        },
        "&:hover": {
          transform: "translateY(-6px)",
          boxShadow: `0 20px 60px ${meta.color}22`,
          border: `1px solid ${meta.color}44`,
          "& .item-img": {
            transform: "scale(1.06)",
          },
          "& .item-overlay": {
            opacity: 1,
          },
        },
      }}
    >
      {/* Image */}
      <Box sx={{ position: "relative", overflow: "hidden", height: 200 }}>
        <CardMedia
          component="img"
          image={item.image}
          alt={item.itemname}
          className="item-img"
          sx={{
            height: "100%",
            objectFit: "cover",
            transition: "transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
          }}
        />
        {/* gradient overlay */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, #0F1318 0%, transparent 60%)`,
          }}
        />
        {/* hover tint */}
        <Box
          className="item-overlay"
          sx={{
            position: "absolute",
            inset: 0,
            background: `${meta.color}18`,
            opacity: 0,
            transition: "opacity 0.3s",
          }}
        />
      </Box>

      {/* Content */}
      <Box sx={{ p: 2, pt: 1.5 }}>
        <Typography
          variant="h6"
          sx={{
            fontSize: "1rem",
            fontWeight: 700,
            color: "text.primary",
            lineHeight: 1.2,
            mb: 1,
          }}
        >
          {item.itemname}
        </Typography>

        {/* Props as mono tags */}
        <Stack direction="row" flexWrap="wrap" gap={0.6}>
          {item.itemprops.slice(0, 3).map((prop) => (
            <Chip
              key={prop.label}
              label={`${prop.label}: ${prop.value}`}
              size="small"
              sx={{
                fontSize: "0.65rem",
                height: 22,
                backgroundColor: meta.bg,
                color: meta.color,
                border: `1px solid ${meta.color}30`,
                "& .MuiChip-label": { px: 1 },
              }}
            />
          ))}
          {item.itemprops.length > 3 && (
            <Chip
              label={`+${item.itemprops.length - 3} more`}
              size="small"
              sx={{
                fontSize: "0.65rem",
                height: 22,
                backgroundColor: "rgba(255,255,255,0.04)",
                color: "text.secondary",
                "& .MuiChip-label": { px: 1 },
              }}
            />
          )}
        </Stack>
      </Box>

      {/* Bottom accent line */}
      <Box
        sx={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 2,
          background: meta.gradient,
          opacity: 0.5,
        }}
      />
    </Card>
  );
}
