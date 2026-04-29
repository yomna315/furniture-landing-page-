import Stack from "@mui/material/Card";
import Box from "@mui/material/Card";
import Button from "@mui/material/Card";
import Card from "@mui/material/Card";
import Container from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";

export default function Crafted() {
  const products = [
    {
      id: 1,
      name: "Nordic Chair",
      price: "$50.00",
      image: "https://themewagon.github.io/furni/images/product-1.png",
    },
    {
      id: 2,
      name: "Kruzo Aero Chair",
      price: "$78.00",
      image: "https://themewagon.github.io/furni/images/product-2.png",
    },
    {
      id: 3,
      name: "Ergonomic Chair",
      price: "$43.00",
      image: "https://themewagon.github.io/furni/images/product-3.png",
    },
  ];
  return (
    <Container>
      <Box
        sx={{
          py: 10,
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          justifyContent: "center",
          background: "#eff2f1",
        }}
      >
        <Card
          sx={{
            width: 300,
            flex: "0 0 auto",
            background: "transparent",
            boxShadow: "none",
            border: "none",
          }}
        >
          <CardActionArea>
            <CardContent
              sx={{
                background: "transparent",
                boxshadow: "none !important",
                border: "none",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 2,
              }}
            >
              <Typography
                gutterBottom
                sx={{
                  fontSize: "32px",
                  fontWeight: "500",
                  color: " rgb(47, 47, 47)",
                }}
              >
                Crafted with excellent material.
              </Typography>

              <Typography
                sx={{
                  fontSize: "14px",
                  fontWeight: "400",
                  color: " rgb(106, 106, 106)",
                }}
                gutterBottom
              >
                Donec vitae odio quis nisl dapibus malesuada. Nullam ac aliquet
                velit. Aliquam vulputate velit imperdiet dolor tempor tristique.
              </Typography>
              <Button
                variant="outlined"
                sx={{
                  alignSelf: "flex-start",
                  fontWeight: "bold",
                  py: "15px",
                  px: "25px",
                  borderRadius: "20px",
                  background: "#2f2f2f",
                  fontSize: "16px",
                  color: "#ffffff",
                  "&:hover": {
                    border: "2px solid #000",
                    background: "white",
                    color: "black",
                  },
                }}
              >
                Explore
              </Button>
            </CardContent>
          </CardActionArea>
        </Card>
        {products.map((product) => (
          <Card
            sx={{
              width: 300,
              flex: "0 0 auto",
              background: "transparent",
              boxShadow: "none",
              border: "none",
            }}
          >
            <CardActionArea>
              <CardMedia
                component="img"
                height="340"
                image={product.image}
                alt={product.name}
              />

              <CardContent
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography
                  gutterBottom
                  sx={{ textAlign: "center", fontWeight: "bold" }}
                  variant="h5"
                >
                  {product.name}
                </Typography>

                <Typography
                  sx={{ textAlign: "center", fontWeight: "bold" }}
                  gutterBottom
                  variant="h5"
                >
                  {product.price}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        ))}
      </Box>
    </Container>
  );
}
