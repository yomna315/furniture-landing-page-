import { Box, Grid, Typography, Button } from "@mui/material";

export default function InteriorDesign() {
  const items = [
    {
      title: "Nordic Chair",
      img: "https://themewagon.github.io/furni/images/product-1.png",
    },
    {
      title: "Kruzo Aero Chair",
      img: "https://themewagon.github.io/furni/images/product-2.png",
    },
    {
      title: "Ergonomic Chair",
      img: "https://themewagon.github.io/furni/images/product-3.png",
    },
  ];
  return (
    <Box sx={{ py: 8, px: { xs: 2, md: 8 }, backgroundColor: "#eff2f1" }}>
      <Grid container spacing={6} alignItems="center">
        {/* LEFT */}
        <Grid size={{ xs: 12, md: 7 }}>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "2fr 1fr",
              gridTemplateRows: "1fr 1fr",
              gap: 2,
            }}
          >
            {/* Large Image */}
            <Box
              component="img"
              src="https://themewagon.github.io/furni/images/img-grid-1.jpg"
              alt="main"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: 3,
                gridRow: "1 / span 2",
              }}
            />

            {/* Top Right */}
            <Box
              component="img"
              src="https://themewagon.github.io/furni/images/img-grid-2.jpg"
              alt="top"
              sx={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderRadius: 3,
              }}
            />

            {/* Bottom Right */}
            <Box
              component="img"
              src="https://themewagon.github.io/furni/images/img-grid-3.jpg"
              alt="bottom"
              sx={{
                width: "100%",
                height: "100%",
                transform: "scaleX(1.5) scaleY(1.4)",
                position: "relative",
                top: "50px",
                right: "60px",
                objectFit: "cover",
                borderRadius: 3,
              }}
            />
          </Box>
        </Grid>

        {/* RIGHT */}
        <Grid item size={5} xs={12} md={6}>
          <Typography
            variant="h4"
            fontWeight="bold"
            sx={{ mb: 2, lineHeight: 1.3 }}
          >
            We Help You Make Modern Interior Design
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Donec facilisis quam ut purus rutrum lobortis. Donec vitae odio quis
            nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate
            velit imperdiet dolor tempor tristique. Pellentesque habitant morbi
            tristique senectus et netus et malesuada.
          </Typography>

          {/* Bullet Points */}
          <Grid container spacing={2} sx={{ mb: 3 }}>
            {Array(4)
              .fill("Donec vitae odio quis nisl dapibus malesuada")
              .map((text, i) => (
                <Grid item size={6} xs={12} sm={6} key={i}>
                  <Box sx={{ display: "flex", alignItems: "start", gap: 1 }}>
                    <Box
                      sx={{
                        width: 8,
                        height: 8,
                        // bgcolor: "#4CAF50",
                        border: "2px solid black",
                        borderRadius: "50%",
                        mt: "8px",
                      }}
                    />
                    <Typography variant="body2">{text}</Typography>
                  </Box>
                </Grid>
              ))}
          </Grid>

          <Button
            variant="contained"
            sx={{
              backgroundColor: "#333",
              borderRadius: "30px",
              px: 4,
              py: 1,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#000",
              },
            }}
          >
            Explore
          </Button>
        </Grid>
      </Grid>
      <Box sx={{ mt: 30 }}>
        <Grid container spacing={4}>
          {items.map((item, index) => (
            <Grid key={index} size={{ xs: 12, md: 4 }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {/* Image Box */}
                <Box
                  sx={{
                    width: 90,
                    height: 90,
                    backgroundColor: "#dfe6e3",
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Box
                    component="img"
                    src={item.img}
                    alt={item.title}
                    sx={{
                      width: 100,
                      objectFit: "contain",
                    }}
                  />
                </Box>

                {/* Text */}
                <Box>
                  <Typography sx={{ mb: 0.5, fontWeight: "600" }}>
                    {item.title}
                  </Typography>

                  <Typography
                    variant="body2"
                    sx={{
                      mb: 0.5,
                      maxWidth: 220,
                      color: " rgb(106, 106, 106)",
                    }}
                  >
                    Donec facilisis quam ut purus rutrum lobortis. Donec vitae
                    odio
                  </Typography>

                  <Typography
                    href="#"
                    underline="none"
                    sx={{
                      fontSize: 14,
                      color: "black",
                      fontWeight: 500,
                    }}
                  >
                    Read More
                  </Typography>
                </Box>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
