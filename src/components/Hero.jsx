import Box from "@mui/material/Box";
import Navbar from "./Navbar";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
export default function Hero() {
  return (
    <Box
      sx={{
        backgroundColor: "#3b5d50 !important",
        m: "0 !important",
      }}
    >
      <Navbar />
      <Container>
        <Box
          sx={{
            display: "flex",
            flexWrap: "wrap", // 👈 مهم
            alignItems: "center",
            justifyContent: "space-between",
            mt: 5,
            minHeight: "80vh", // 👈 أفضل من height
          }}
        >
          {/* LEFT SIDE */}
          <Box
            sx={{
              flex: 1,
              minWidth: "300px",
              color: "white",
              p: 4,
            }}
          >
            <Typography sx={{ fontSize: "40px", fontWeight: "bold" }}>
              Modern Interior Design Studio
            </Typography>

            <Typography
              variant="subtitle1"
              sx={{ mt: 2, color: "rgba(255,255,255,0.5)" }}
            >
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Stack spacing={2} direction="row" sx={{ mt: 4 }}>
              <Button
                variant="contained"
                sx={{
                  background: "#f9bf29",
                  fontWeight: "bold",
                  py: "10px",
                  px: "20px",
                  borderRadius: "20px",
                  color: "rgb(47,47,47)",
                  "&:hover": {
                    background: "#e0aa20",
                  },
                }}
              >
                shop now
              </Button>

              <Button
                variant="outlined"
                sx={{
                  fontWeight: "bold",
                  py: "10px",
                  px: "20px",
                  borderRadius: "20px",
                  border: "2px solid #fff",
                  color: "white",
                  "&:hover": {
                    background: "white",
                    color: "black",
                  },
                }}
              >
                explore
              </Button>
            </Stack>
          </Box>

          {/* RIGHT SIDE */}
          <Box
            sx={{
              flex: 1,
              minWidth: "300px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <Box
              component="img"
              src="https://themewagon.github.io/furni/images/couch.png"
              alt="Hero"
              sx={{
                width: "100%",
                maxWidth: "500px",
                transform: "scale(1.1) rotate(2deg)", // 👈 صح
              }}
            />
          </Box>
        </Box>
      </Container>
    </Box>
  );
}
