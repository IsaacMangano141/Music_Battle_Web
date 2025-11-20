import "@fontsource/roboto/300.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "@fontsource/roboto/700.css";
import { Button, Stack, Typography } from "@mui/material";
import Image from "next/image";

export default function Home() {
  return (
    <Stack
      sx={{
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
        gap: 10,
      }}
    >
      <Stack
        sx={{
          width: "100%",
          alignItems: "center",
          gap: 2,
        }}
      >
        <Image alt="logo" src="/Logo.png" width={200} height={200}></Image>
        <Typography variant="h1">Staff Battle</Typography>
        <Typography variant="h3">Conquer the musical kingdom</Typography>
      </Stack>
      <Stack
        sx={{
          flexDirection: "row",
          gap: 5,
        }}
      >
        <Button
          variant="contained"
          href="login"
          sx={{
            padding: 10,
            px: 4,
            py: 1.5,
          }}
        >
          Sign In
        </Button>
        <Button
          variant="outlined"
          href="signup"
          sx={{
            px: 4,
            py: 1.5,
          }}
        >
          Sign Up
        </Button>
      </Stack>
    </Stack>
  );
}
