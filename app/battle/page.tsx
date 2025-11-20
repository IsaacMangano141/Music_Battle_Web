import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Button, Stack, Typography } from "@mui/material";

export default function Home() {
  return (
    <Stack
      sx={{
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Stack
        sx={{
          width: "100%",
          alignItems: "center",
          margin: 20,
        }}
      >
        <img src="" alt="" />
        <Typography variant="h1">Staff Battle</Typography>
        <Typography variant="h3">Conquer the musical kingdom</Typography>
      </Stack>
      <Stack
        sx={{
          flexDirection: "row",
        }}
      >
        <Button
          href="google.com"
          sx={{
            margin: 5,
            padding: 10,
          }}
        >
          Sign In
        </Button>
        <Button
          sx={{
            margin: 5,
            padding: 10,
          }}
        >
          Sign Up
        </Button>
      </Stack>
    </Stack>
  );
}
