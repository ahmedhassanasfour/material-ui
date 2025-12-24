import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "#0f2e22",
        color: "#fff",
        p: 4,
        textAlign: "center",
      }}
    >
      <Typography
        sx={{
          color: "#f4c430",
          fontWeight: "bold",
          fontSize: "1.2rem",
          letterSpacing: 1.5,
        }}
      >
        Ocean Grill
      </Typography>

      <Typography
        sx={{
          color: "#e6f2ed",
          mt: 1,
          fontWeight: 300,
        }}
      >
        Fresh From The Sea
      </Typography>

      <Typography
        sx={{
          color: "rgba(255,255,255,0.55)",
          mt: 2,
          fontSize: "0.85rem",
        }}
      >
        © 2024 Ocean Grill. All rights reserved.
      </Typography>
    </Box>
  );
}
