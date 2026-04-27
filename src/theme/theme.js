import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    background: {
      default: "#080B10",
      paper: "#0F1318",
    },
    primary: {
      main: "#FF6B35",
    },
    secondary: {
      main: "#aa3bff",
    },
    text: {
      primary: "#F0F4F8",
      secondary: "#8A95A3",
    },
    divider: "rgba(255,255,255,0.07)",
  },
  typography: {
    fontFamily: "'Syne', sans-serif",
    h1: { fontFamily: "'Syne', sans-serif", fontWeight: 800 },
    h2: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h3: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h4: { fontFamily: "'Syne', sans-serif", fontWeight: 700 },
    h5: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
    h6: { fontFamily: "'Syne', sans-serif", fontWeight: 600 },
    body1: { fontFamily: "'DM Sans', sans-serif" },
    body2: { fontFamily: "'DM Sans', sans-serif" },
    caption: { fontFamily: "'DM Mono', monospace" },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiCssBaseline: {
      styleOverrides: `
        @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:wght@300;400;500&family=DM+Mono:wght@400;500&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #080B10; }
        ::-webkit-scrollbar-thumb { background: #2A3040; border-radius: 4px; }
        html { scroll-behavior: smooth; }
      `,
    },
    MuiCard: {
      styleOverrides: {
        root: {
          background: "#0F1318",
          border: "1px solid rgba(255,255,255,0.06)",
          transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { fontFamily: "'DM Mono', monospace", fontWeight: 500 },
      },
    },
  },
});

export default theme;
