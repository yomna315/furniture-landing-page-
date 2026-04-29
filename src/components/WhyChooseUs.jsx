import { Box, Container, Grid, Typography } from "@mui/material";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import SupportIcon from "@mui/icons-material/Support";
import AutorenewIcon from "@mui/icons-material/Autorenew";
const features = [
  {
    icon: <LocalShippingIcon sx={{ fontSize: 35 }} />,
    title: "Fast & Free Shipping",
    desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: <ShoppingBagIcon sx={{ fontSize: 35 }} />,
    title: "Easy to Shop",
    desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: <SupportIcon sx={{ fontSize: 35 }} />,
    title: "24/7 Support",
    desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
  {
    icon: <AutorenewIcon sx={{ fontSize: 35 }} />,
    title: "Hassle Free Returns",
    desc: "Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet velit. Aliquam vulputate.",
  },
];

export default function WhyChooseUs() {
  return (
    <Box sx={{ background: "#eff2f1", py: 10 }}>
      <Container>
        {/* <Box sx={{ background: "#f5f6f7", py: 10, display: "flex" }}> */}
        <Grid container spacing={6} alignItems="center">
          {/* LEFT  */}
          <Grid item size={6} xs={12} md={6}>
            <Typography variant="h4" sx={{ fontWeight: "bold", mb: 2 }}>
              Why Choose Us
            </Typography>

            <Typography sx={{ color: "#6c757d", mb: 5 }}>
              Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
              velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
            </Typography>

            <Grid container spacing={4}>
              {features.map((item, i) => (
                <Grid item size={6} xs={12} sm={6} key={i}>
                  <Box
                    sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        width: 40,
                        height: 40,
                      }}
                    >
                      <Box
                        sx={{
                          position: "absolute",
                          width: 40,
                          height: 40,
                          borderRadius: "50%",
                          background: "#dce5e4",
                          top: 6,
                          left: 6,
                          zIndex: 0,
                        }}
                      />
                      <Box
                        sx={{
                          position: "relative",
                          zIndex: 1,
                          color: "#2f2f2f",
                        }}
                      >
                        {item.icon}
                      </Box>
                    </Box>

                    <Box>
                      <Typography sx={{ fontWeight: "bold", mb: 1 }}>
                        {item.title}
                      </Typography>
                      <Typography sx={{ color: "#6c757d", fontSize: "14px" }}>
                        {item.desc}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* RIGHT  */}
          <Grid item size={6} xs={12} md={6}>
            <Box
              sx={{
                position: "relative",
                borderRadius: "20px",
                overflow: "hidden",
              }}
            >
              {/* dots */}
              <Box
                sx={{
                  position: "absolute",
                  top: -20,
                  left: -20,
                  display: "grid",
                  gridTemplateColumns: "repeat(8, 8px)",
                  gap: "10px",
                  zIndex: 0,
                }}
              >
                {Array.from({ length: 40 }).map((_, i) => (
                  <Box
                    key={i}
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "#f9bf29",
                    }}
                  />
                ))}
              </Box>

              <Box
                component="img"
                src="https://themewagon.github.io/furni/images/why-choose-us-img.jpg"
                alt="interior"
                sx={{
                  width: "100%",
                  borderRadius: "20px",
                  position: "relative",
                  zIndex: 1,
                }}
              />
            </Box>
          </Grid>
        </Grid>
        {/* </Box> */}
      </Container>
    </Box>
  );
}
