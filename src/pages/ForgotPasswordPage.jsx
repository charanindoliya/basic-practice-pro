import { useState } from "react";
import { Box, TextField, Button, Typography } from "@mui/material";
import { forgotPassword } from "../api/pass";
import Header from "../components/Header";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await forgotPassword(email);
      toast.success(response.message  || "Password reset link sent to your email!");
    } catch (err) {
      toast.error(err.response?.data?.message || "Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Box  sx={{
          background: "linear-gradient(90deg, #21CBF3  0%, #de9d10ff 100%)", 
          p: 0.5, m: 0,         
        }}>
      <Header />
    </Box>
      
    <Box
      sx={{
        maxWidth: 400,
        mx: "auto",
        mt: 10,
        p: 4,
        boxShadow: 3,
        borderRadius: 2,
        backgroundColor: "#fff",
        //background: "linear-gradient(90deg, #de9d10ff 0%, #21CBF3 100%)",
      }}
    >
      <Typography variant="h5" gutterBottom align="center">
        Forgot Password
      </Typography>

      <Typography variant="body2" align="center" color="text.secondary" mb={2}>
        Enter your registered email to receive a reset link.
      </Typography>

      <form onSubmit={handleSubmit}>
        <TextField
          label="Email"
          fullWidth
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          sx={{ mb: 2 }}
        />

        <Button
          variant="contained"
          fullWidth
          type="submit"
          disabled={loading}
          
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </Button>
      </form>

    </Box>
  <ToastContainer position="top-center" autoClose={3000} hideProgressBar />
  </>
  );
}
