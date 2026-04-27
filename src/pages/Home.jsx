import { useState, useMemo } from "react";
import {
  Box,
  Container,
  Typography,
  InputAdornment,
  TextField,
  Grid,
  Chip,
  Stack,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CategorySection from "../components/CategorySection";
import useGetCategories from "../hooks/useGetCategories";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const { CATEGORY_META, getItemsByCategory, getCategories, catalog } =
    useGetCategories();
  const categories = getCategories();

  const filteredCategories = useMemo(() => {
    if (activeFilter !== "All") return [activeFilter];
    return categories;
  }, [activeFilter, categories]);

  const totalResults = useMemo(() => {
    if (!searchQuery) return null;
    return catalog.filter((i) =>
      i.itemname.toLowerCase().includes(searchQuery.toLowerCase())
    ).length;
  }, [searchQuery]);

  return (
    <Box sx={{ minHeight: "100vh", background: "#080B10" }}>
      {/* Hero */}
      <Box
        sx={{
          pt: { xs: 12, md: 14 },
          pb: { xs: 6, md: 8 },
          px: { xs: 2, md: 4 },
          position: "relative",
          overflow: "hidden",
          textAlign: { xs: "center", md: "left" },
        }}
      >
        {/* Ambient glows */}
        <Box
          sx={{
            position: "absolute",
            top: -80,
            left: "10%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(255,107,53,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <Box
          sx={{
            position: "absolute",
            top: 0,
            right: "15%",
            width: 400,
            height: 400,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <Container maxWidth="xl">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.4rem", sm: "3.2rem", md: "4.5rem" },
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
              mb: 2,
              maxWidth: 800,
            }}
          >
            Everything{" "}
            <Box
              component="span"
              sx={{
                background: "linear-gradient(90deg, #FF6B35, #A855F7)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              worth
            </Box>{" "}
            owning.
          </Typography>

          {/* Search */}
          <Box sx={{ maxWidth: 560, mx: { xs: "auto", md: 0 } }}>
            <TextField
              fullWidth
              placeholder="Search any item…"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveFilter("All");
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon
                      sx={{ color: "text.secondary", fontSize: "1.1rem" }}
                    />
                  </InputAdornment>
                ),
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "100px",
                  background: "rgba(255,255,255,0.04)",
                  backdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: "0.95rem",
                  "& fieldset": { border: "none" },
                  "&:hover": {
                    border: "1px solid rgba(255,255,255,0.15)",
                  },
                  "&.Mui-focused": {
                    border: "1px solid rgba(255,107,53,0.5)",
                    background: "rgba(255,107,53,0.04)",
                  },
                },
                "& input": { py: "12px" },
              }}
            />
            {searchQuery && (
              <Typography
                variant="caption"
                sx={{
                  color: "text.secondary",
                  pl: 2,
                  mt: 0.8,
                  display: "block",
                }}
              >
                {totalResults === 0
                  ? "No results found"
                  : `${totalResults} result${
                      totalResults !== 1 ? "s" : ""
                    } found`}
              </Typography>
            )}
          </Box>

          {/* Category filter pills */}
          {!searchQuery && (
            <Stack
              direction="row"
              gap={1}
              sx={{
                gap: 1,
                mt: 4,
                justifyContent: "flex-start",
                flexWrap: "wrap",
              }}
            >
              {["All", ...categories].map((cat) => {
                const meta = cat !== "All" ? CATEGORY_META[cat] : null;
                const Icon = meta?.icon;
                const isActive = activeFilter === cat;

                return (
                  <Chip
                    key={cat}
                    label={
                      meta ? (
                        <Stack direction="row" alignItems="center" gap={0.5}>
                          <Icon sx={{ fontSize: 18, color: meta.color }} />
                          {cat}
                        </Stack>
                      ) : (
                        "All"
                      )
                    }
                    onClick={() => setActiveFilter(cat)}
                    sx={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontWeight: 500,
                      fontSize: "0.83rem",
                      height: 34,
                      px: 0.5,
                      background: isActive
                        ? meta
                          ? meta.bg
                          : "rgba(255,255,255,0.08)"
                        : "rgba(255,255,255,0.03)",
                      color: isActive
                        ? meta
                          ? meta.color
                          : "#F0F4F8"
                        : "text.secondary",
                      border: isActive
                        ? `1px solid ${
                            meta ? meta.color + "50" : "rgba(255,255,255,0.2)"
                          }`
                        : "1px solid rgba(255,255,255,0.07)",
                      cursor: "pointer",
                      transition: "all 0.2s",
                      "&:hover": {
                        background: meta ? meta.bg : "rgba(255,255,255,0.07)",
                        color: meta ? meta.color : "#F0F4F8",
                      },
                    }}
                  />
                );
              })}
            </Stack>
          )}
        </Container>
      </Box>

      {/* Catalog Sections */}
      <Container maxWidth="xl" sx={{ pb: 10, px: { xs: 2, md: 4 } }}>
        {filteredCategories.map((cat) => (
          <CategorySection key={cat} category={cat} searchQuery={searchQuery} />
        ))}
      </Container>
    </Box>
  );
}
