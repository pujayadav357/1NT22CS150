// src/components/URLItem.jsx
import { Card, CardContent, Typography } from "@mui/material";

export default function URLItem({ url }) {
  return (
    <Card sx={{ my: 2 }}>
      <CardContent>
        <Typography>Original: {url.original}</Typography>
        <Typography>Short URL: http://localhost:3000/{url.shortcode}</Typography>
        <Typography>Expires At: {url.expiresAt}</Typography>
      </CardContent>
    </Card>
  );
}
