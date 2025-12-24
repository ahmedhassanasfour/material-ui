import { Box, Typography, Button } from "@mui/material";

export default function Home() {
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        backgroundImage:
          "linear-gradient(rgba(89, 90, 89, 0.85), rgba(83, 85, 84, 0.85)), url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      <Typography
        variant="h3"
        gutterBottom
        sx={{ color: "#f4c430", fontWeight: "bold" }}
      >
        Fresh Seafood & Fine Dining
      </Typography>

      <Typography
        variant="h6"
        sx={{ mb: 4, maxWidth: "600px", fontWeight: 300, color: "#e0e0e0" }}
      >
        Dive into an ocean of flavors with our expertly crafted dishes.
      </Typography>

      <Button
        variant="contained"
        size="large"
        sx={{
          bgcolor: "#f4c430",
          color: "#143c2d",
          fontWeight: "bold",
          px: 4,
          "&:hover": { bgcolor: "#d4af37" },
        }}
      >
        View Our Menu
      </Button>
    </Box>
  );
}
