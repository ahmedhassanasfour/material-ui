import { Grid, Typography, Container, Box } from "@mui/material";

export default function About() {
  return (
    <Box sx={{ bgcolor: "#143c2d", width: "100%" }}>
      <Container sx={{ py: 8 }}>
        <Grid container spacing={4} alignItems="center">
          
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600"
              alt="Restaurant interior"
              sx={{
                width: "100%",
                borderRadius: 3,
                objectFit: "cover",
                boxShadow: "0 10px 30px rgba(0,0,0,0.4)",
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              mb={2}
              sx={{ color: "#f4c430", fontWeight: "bold" }}
            >
              Our Story
            </Typography>

            <Typography
              sx={{
                color: "#e6f2ed",
                lineHeight: 1.9,
                fontWeight: 300,
              }}
            >
              Ocean Grill brings the freshest catch from sea to table.
              Our chefs craft each dish with passion, using locally sourced
              ingredients and time-honored recipes. Experience the taste of
              the ocean in every bite.
            </Typography>
          </Grid>

        </Grid>
      </Container>
    </Box>
  );
}
