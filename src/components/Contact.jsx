import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
} from "@mui/material";

export default function Contact() {
  return (
    <Box sx={{ bgcolor: "#143c2d", width: "100%" }}>
      <Container sx={{ py: 8 }}>
        <Typography
          variant="h4"
          textAlign="center"
          mb={4}
          sx={{ color: "#f4c430", fontWeight: "bold" }}
        >
          Reserve Your Table
        </Typography>

        <Box maxWidth={500} mx="auto">
          <TextField
            fullWidth
            label="Your Name"
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "#f4c430" },
                "&:hover fieldset": { borderColor: "#d4af37" },
                "&.Mui-focused fieldset": { borderColor: "#f4c430" },
              },
              "& .MuiInputLabel-root": { color: "#e6f2ed" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#f4c430" },
            }}
          />

          <TextField
            fullWidth
            label="Email Address"
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "#f4c430" },
                "&:hover fieldset": { borderColor: "#d4af37" },
                "&.Mui-focused fieldset": { borderColor: "#f4c430" },
              },
              "& .MuiInputLabel-root": { color: "#e6f2ed" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#f4c430" },
            }}
          />

          <TextField
            fullWidth
            label="Special Requests"
            multiline
            rows={4}
            margin="normal"
            sx={{
              "& .MuiOutlinedInput-root": {
                color: "#fff",
                "& fieldset": { borderColor: "#f4c430" },
                "&:hover fieldset": { borderColor: "#d4af37" },
                "&.Mui-focused fieldset": { borderColor: "#f4c430" },
              },
              "& .MuiInputLabel-root": { color: "#e6f2ed" },
              "& .MuiInputLabel-root.Mui-focused": { color: "#f4c430" },
            }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              mt: 3,
              py: 1.4,
              bgcolor: "#f4c430",
              color: "#143c2d",
              fontWeight: "bold",
              "&:hover": { bgcolor: "#d4af37" },
            }}
          >
            Make Reservation
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
