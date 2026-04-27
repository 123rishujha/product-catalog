import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Divider,
  Card,
  Stack,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import useGetCategories from "../hooks/useGetCategories";
import ItemCard from "../components/ItemCard";

export default function ItemDetail() {
  const { itemname: name } = useParams();
  const navigate = useNavigate();
  const { CATEGORY_META, getItemsByCategory, getItemByName } =
    useGetCategories();
  const item = getItemByName(name);

  if (!item) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080B10",
          flexDirection: "column",
          gap: 2,
        }}
      >
        <Typography variant="h4">Item not found</Typography>
        <Button onClick={() => navigate("/")} variant="outlined">
          Go Home
        </Button>
      </Box>
    );
  }

  const meta = CATEGORY_META[item.category] || CATEGORY_META.Cars;
  const related = getItemsByCategory(item.category)
    .filter((i) => i.itemname !== item.itemname)
    .slice(0, 4);

  return (
    <Box sx={{ minHeight: "100vh", background: "#080B10" }}>
      {/* Full-bleed hero image */}
      <Box
        sx={{
          position: "relative",
          height: { xs: 300, sm: 420, md: 540 },
          overflow: "hidden",
        }}
      >
        <Box
          component="img"
          src={item.image}
          alt={item.itemname}
          sx={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            animation: "heroReveal 0.8s ease-out",
            "@keyframes heroReveal": {
              from: { transform: "scale(1.08)", opacity: 0.6 },
              to: { transform: "scale(1)", opacity: 1 },
            },
          }}
        />

        {/* Gradient overlays */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, rgba(8,11,16,0.5) 0%, transparent 40%, rgba(8,11,16,0.95) 100%)",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(120deg, ${meta.color}15 0%, transparent 50%)`,
          }}
        />

        {/* Back button overlaid */}
        <Box
          sx={{
            position: "absolute",
            top: { xs: 70, md: 80 },
            left: { xs: 16, md: 40 },
          }}
        >
          <Button
            startIcon={<ArrowBackIcon />}
            onClick={() => navigate(-1)}
            sx={{
              color: "rgba(255,255,255,0.8)",
              background: "rgba(8,11,16,0.6)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.12)",
              textTransform: "none",
              fontFamily: "'DM Sans', sans-serif",
              borderRadius: "100px",
              px: 2,
              "&:hover": { background: "rgba(255,255,255,0.1)" },
            }}
          >
            Back
          </Button>
        </Box>

        {/* Category label bottom-left */}
        <Box
          sx={{
            position: "absolute",
            bottom: 28,
            left: { xs: 16, md: 40 },
          }}
        >
          <Chip
            label={`${item.category}`}
            size="small"
            sx={{
              background: meta.bg,
              color: meta.color,
              border: `1px solid ${meta.color}40`,
              fontFamily: "'DM Mono', monospace",
              fontWeight: 500,
              fontSize: "0.75rem",
              backdropFilter: "blur(10px)",
            }}
          />
        </Box>
      </Box>

      {/* Content */}
      <Container maxWidth="xl" sx={{ px: { xs: 2, md: 4 } }}>
        <Grid
          container
          spacing={4}
          sx={{ mt: -2, position: "relative", zIndex: 2 }}
        >
          {/* Left — title + specs */}
          <Grid item xs={12} md={7}>
            <Typography
              variant="h2"
              sx={{
                fontWeight: 800,
                fontSize: { xs: "2rem", sm: "2.8rem", md: "3.5rem" },
                letterSpacing: "-0.03em",
                lineHeight: 1.05,
                mb: 1,
                animation: "fadeUp 0.5s 0.1s both",
                "@keyframes fadeUp": {
                  from: { opacity: 0, transform: "translateY(16px)" },
                  to: { opacity: 1, transform: "translateY(0)" },
                },
              }}
            >
              {item.itemname}
            </Typography>

            <Button
              size="small"
              onClick={() => navigate(`/category/${item.category}`)}
              sx={{
                color: meta.color,
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.75rem",
                textTransform: "none",
                p: 0,
                mb: 4,
                "&:hover": { background: "transparent", opacity: 0.7 },
              }}
            >
              View all {item.category} →
            </Button>

            {/* Specs */}
            <Typography
              variant="caption"
              sx={{
                color: "text.secondary",
                fontFamily: "'DM Mono', monospace",
                letterSpacing: "0.1em",
                fontSize: "0.7rem",
                display: "block",
                mb: 2,
              }}
            >
              SPECIFICATIONS
            </Typography>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 0,
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
            >
              {item.itemprops.map((prop, idx) => (
                <Box
                  key={prop.label}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    px: 3,
                    py: 2,
                    background:
                      idx % 2 === 0
                        ? "rgba(255,255,255,0.02)"
                        : "rgba(255,255,255,0.015)",
                    borderBottom:
                      idx < item.itemprops.length - 1
                        ? "1px solid rgba(255,255,255,0.05)"
                        : "none",
                    animation: `fadeUp 0.4s ${idx * 0.06 + 0.2}s both`,
                    gap: 2,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.secondary",
                      fontFamily: "'DM Mono', monospace",
                      fontSize: "0.78rem",
                      flexShrink: 0,
                    }}
                  >
                    {prop.label}
                  </Typography>
                  <Typography
                    variant="body1"
                    sx={{
                      fontWeight: 600,
                      fontSize: "0.95rem",
                      textAlign: "right",
                      color: "text.primary",
                    }}
                  >
                    {prop.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Grid>

          {/* Right — stat cards */}
          <Grid item xs={12} md={5}>
            <Box
              sx={{
                position: { md: "sticky" },
                top: { md: 90 },
                pt: { xs: 0, md: 2 },
              }}
            >
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  fontFamily: "'DM Mono', monospace",
                  letterSpacing: "0.1em",
                  fontSize: "0.7rem",
                  display: "block",
                  mb: 2,
                }}
              >
                QUICK STATS
              </Typography>

              <Grid container spacing={1.5}>
                {item.itemprops.map((prop, idx) => (
                  <Grid item xs={6} key={prop.label}>
                    <Card
                      sx={{
                        p: 2.5,
                        borderRadius: "16px",
                        background: meta.bg,
                        border: `1px solid ${meta.color}20`,
                        animation: `fadeUp 0.4s ${idx * 0.08 + 0.3}s both`,
                        textAlign: "center",
                      }}
                    >
                      <Typography
                        variant="caption"
                        sx={{
                          display: "block",
                          color: meta.color,
                          fontFamily: "'DM Mono', monospace",
                          fontSize: "0.65rem",
                          letterSpacing: "0.08em",
                          mb: 0.8,
                          opacity: 0.8,
                        }}
                      >
                        {prop.label.toUpperCase()}
                      </Typography>
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 700,
                          fontSize: { xs: "0.9rem", sm: "1rem" },
                          color: "text.primary",
                          lineHeight: 1.2,
                        }}
                      >
                        {prop.value}
                      </Typography>
                    </Card>
                  </Grid>
                ))}
              </Grid>

              {/* Accent bar */}
              <Box
                sx={{
                  mt: 3,
                  height: 4,
                  borderRadius: "100px",
                  background: meta.gradient,
                  opacity: 0.6,
                }}
              />
            </Box>
          </Grid>
        </Grid>

        {/* Related Items */}
        {related.length > 0 && (
          <Box sx={{ mt: 8, mb: 8 }}>
            <Divider sx={{ mb: 4, borderColor: "rgba(255,255,255,0.05)" }} />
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
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 700,
                  fontSize: { xs: "1.1rem", md: "1.4rem" },
                }}
              >
                More in{" "}
                <Box component="span" sx={{ color: meta.color }}>
                  {item.category}
                </Box>
              </Typography>
              <Button
                size="small"
                onClick={() => navigate(`/category/${item.category}`)}
                sx={{
                  color: meta.color,
                  fontFamily: "'DM Sans', sans-serif",
                  textTransform: "none",
                  borderRadius: "100px",
                  px: 2,
                  background: meta.bg,
                  border: `1px solid ${meta.color}25`,
                  "&:hover": { background: `${meta.color}15` },
                }}
              >
                View all →
              </Button>
            </Box>
            <Grid container spacing={2}>
              {related.map((rel, idx) => (
                <Grid item xs={12} sm={6} md={3} key={rel.itemname}>
                  <ItemCard item={rel} index={idx} />
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </Container>
    </Box>
  );
}
