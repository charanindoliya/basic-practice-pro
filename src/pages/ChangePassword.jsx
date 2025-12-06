import { useState } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import Container from "@mui/material/Container";
import Button from "@mui/material/Button";
import { Typography, IconButton, InputAdornment } from "@mui/material";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";

export default function ChangePassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleToggle = () => setShowPassword(!showPassword);
  const handleSubmit = (e) => {
    e.preventDefault();
  
  if (!password || !confirmPassword) {
    setMessage("⚠️Please enter both password and confirm password.");
    return;
  }
  if (password !== confirmPassword) {
    setMessage("Passwords do not match.");
    return;
  }
  setMessage("Password changed successfully.");
  setPassword("");
  setConfirmPassword("");
};

return (
  <>
   <Container
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        height: "100vh",
      }}
    >
      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 400,
          borderRadius: 2,
          boxShadow:
            "0px 4px 10px rgba(0,0,0,0.2), 1px 4px 1px rgba(172, 20, 55, 0.8)",
          textAlign: "center",
        }}
      >
        <Typography variant="h5" gutterBottom>
          Change Password
        </Typography>

        <TextField
          required
          fullWidth
          margin="normal"
          label="New Password"
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={handleToggle} edge="end">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }}
        />

        <TextField
          required
          fullWidth
          margin="normal"
          label="Confirm New Password"
          type={showPassword ? "text" : "password"}
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <Button
          sx={{ mt: 2 }}
          variant="contained"
          color="primary"
          fullWidth
          type="submit"
        >
          Submit
        </Button>

        {message && (
          <Typography
            variant="body2"
            sx={{ mt: 2, color: message.includes("success") ? "green" : "red" }}
          >
            {message}
          </Typography>
        )}
      </Box>
    </Container>
  </>
);
}
