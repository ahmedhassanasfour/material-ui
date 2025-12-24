import {
  Grid,
  Card,
  CardContent,
  Typography,
  Container,
  CardMedia,
  Box,
} from "@mui/material";

const items = [
  {
    title: "Grilled Salmon",
    sub: "With lemon butter sauce",
    price: "$32",
    img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400",
  },
  {
    title: "Lobster Tail",
    sub: "Served with garlic butter",
    price: "$48",
    img: "https://images.unsplash.com/photo-1559737558-2f5a35f4523b?w=400",
  },
  {
    title: "Shrimp Pasta",
    sub: "Creamy alfredo sauce",
    price: "$26",
    img: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400",
  },
];

export default function Menu() {
  return (
    <Box sx={{ bgcolor: "#143c2d", width: "100%" }}>
      <Container
        maxWidth="lg"
        sx={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          py: 6,
        }}
      >
        <Typography
          variant="h3"
          align="center"
          gutterBottom
          sx={{ mb: 5, color: "#f4c430", fontWeight: "bold" }}
        >
          Our Specialties
        </Typography>

        <Grid container spacing={4} justifyContent="center">
          {items.map((item) => (
            <Grid
              item
              xs={12}
              sm={6}
              md={4}
              key={item.title}
              sx={{ display: "flex", justifyContent: "center" }}
            >
              <Card
                sx={{
                  maxWidth: 345,
                  width: "100%",
                  bgcolor: "#1f4d3a",
                  color: "#fff",
                  borderRadius: 3,
                  boxShadow: "0 12px 30px rgba(0,0,0,0.35)",
                  transition: "transform 0.3s ease",
                  "&:hover": { transform: "translateY(-6px)" },
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={item.img}
                  alt={item.title}
                />

                <CardContent>
                  <Typography variant="h5" sx={{ fontWeight: "bold" }}>
                    {item.title}
                  </Typography>

                  <Typography sx={{ color: "#e6f2ed", opacity: 0.85 }}>
                    {item.sub}
                  </Typography>

                  <Typography
                    variant="h6"
                    sx={{ color: "#f4c430", mt: 1, fontWeight: "bold" }}
                  >
                    {item.price}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
