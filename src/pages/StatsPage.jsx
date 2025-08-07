// src/pages/StatsPage.jsx
import { Card, CardContent, Typography } from "@mui/material";

export default function StatsPage() {
  
  const stats = JSON.parse(localStorage.getItem("stats") || "[]");

  return (
    <div style={{ padding: "2rem" }}>
      <h2>Shortened URL Stats</h2>
      {stats.map((stat, i) => (
        <Card key={i} sx={{ my: 2 }}>
          <CardContent>
            <Typography>Short: {stat.shortcode}</Typography>
            <Typography>Original: {stat.original}</Typography>
            <Typography>Clicks: {stat.clicks}</Typography>
            <Typography>Created: {stat.created}</Typography>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
