// src/components/URLForm.jsx
import { TextField, Button, Box } from "@mui/material";
import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { loggerMiddleware } from "../utils/loggerMiddleware";

export default function URLForm({ onSubmit }) {
  const [inputs, setInputs] = useState([{ longURL: "", validity: "", shortcode: "" }]);

  const handleChange = (index, field, value) => {
    const updated = [...inputs];
    updated[index][field] = value;
    setInputs(updated);
  };

  const handleAddField = () => {
    if (inputs.length < 5) {
      setInputs([...inputs, { longURL: "", validity: "", shortcode: "" }]);
    }
  };

  const handleSubmit = () => {
    const result = inputs.map(input => {
      const short = input.shortcode || uuidv4().slice(0, 6);
      const valid = parseInt(input.validity || 30);
      return {
        original: input.longURL,
        shortcode: short,
        expiresAt: new Date(Date.now() + valid * 60000).toISOString()
      };
    });
    loggerMiddleware("Form Submission", result);
    onSubmit(result);
  };

  return (
    <Box>
      {inputs.map((input, i) => (
        <Box key={i} sx={{ display: "flex", gap: 2, my: 1 }}>
          <TextField
            label="Long URL"
            value={input.longURL}
            onChange={(e) => handleChange(i, "longURL", e.target.value)}
            fullWidth
          />
          <TextField
            label="Validity (min)"
            value={input.validity}
            type="number"
            onChange={(e) => handleChange(i, "validity", e.target.value)}
            sx={{ width: "150px" }}
          />
          <TextField
            label="Shortcode (optional)"
            value={input.shortcode}
            onChange={(e) => handleChange(i, "shortcode", e.target.value)}
            sx={{ width: "180px" }}
          />
        </Box>
      ))}
      <Box sx={{ mt: 2 }}>
        <Button variant="outlined" onClick={handleAddField}>Add URL</Button>
        <Button variant="contained" sx={{ ml: 2 }} onClick={handleSubmit}>Shorten</Button>
      </Box>
    </Box>
  );
}
