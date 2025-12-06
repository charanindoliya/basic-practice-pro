import {
  Typography,
  Box,
  Divider,
  TextField,
  Button,
} from "@mui/material";
import Header from "../components/Header";
import { useNavigate, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import { login } from "../api/auth";
import { login as loginAction } from "../redux/authSlice";
import "../assets/Alert.css";
import { setUser } from "../redux/userSlice";
import { getUserProfile } from "../api/user";

export default function LoginPage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, token } = useSelector((state) => state.auth);

  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const response = await login({ mobile, password });
    const token = response.data.token;
    dispatch(loginAction(token));
    const userProfile = await getUserProfile();

    dispatch(setUser(userProfile.data));
    navigate("/dashboard");
  };

  return (
    <div>
      <Header />
      <div id="alert-section">
        <Box
          sx={{
            overflow: "hidden",
            whiteSpace: "nowrap",
            backgroundColor: "rgba(70, 82, 238, 0.93)",
            color: "white",
            py: 1,
          }}
        >
          <Typography variant="h6" component="div" className="scroll-text">
            IMPORTANT:- For any notice /information regarding D.EL.ED exam, the
            candidates should visit official websites only. If any
            information/notice being circulated in social media regarding
            D.EL.ED may please be ignored.
          </Typography>
        </Box>
      </div>
      <div id="main-section">
        <Box sx={{ textAlign: "center", color: "red", fontSize: 20, mb: 2 }}>
          NOTE:
          <br />
          For any notice/information regarding D.EL.ED exam, candidates should
          visit official websites only.
        </Box>

        <Box
          sx={{
            display: "flex",
            minHeight: "80vh",
            p: 2,
            justifyContent: "center",
            bgcolor: "#f5f5f5",
            alignItems: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              boxShadow: 3,
              color: "#f5f5f",
              justifyContent: "center",
              bgcolor: "background.paper",
              alignItems: "stretch",
              borderRadius: 3,
              width: { xs: "100%", md: "80%" },
              border: "3px solid",
              borderColor: "divider",
            }}
          >
            <Box
              sx={{
                width: "50%",
                display: "flex",
                flex: 1,
                justifyContent: "center",
                alignItems: "center",
                p: 3,
              }}
            >
              <div id="info">
                <Box
                  sx={{
                    textAlign: "center",
                    fontSize: "12px",
                    fontWeight: "bold",
                    width: "50%",
                    display: "flex",
                    justifyContent: "center",
                    flexDirection: "column",
                    alignItems: "center",
                    margin: "0 auto",
                  }}
                >
                  <Typography variant="h5" sx={{ color: "red", mb: 2 }}>
                    Important Links:
                  </Typography>

                  <Typography variant="body2">
                    नोट:- पेमेंट कटने के बाद अगर आपका आवेदन सबमिट नहीं होता है
                    तो कृपया १२ से २४ घंटे का इंतज़ार करें और Acknowledgment
                    Section में Verify Payment के बटन पर क्लिक अवश्य करें। इसके
                    बाद भी सबमिट न होने पर दिए गए email (ईमेल) पर ०१ ही request
                    भेजें । अपने email (ईमेल) में अपना रजिस्टर्ड मोबाइल नंबर एवं
                    जिस नंबर से पेमेंट किया गया है अनिवार्य रूप से अंकित करें।
                    ०१ email (ईमेल) भेजने के उपरांत उसके जवाब के लिए १२ से २४
                    घंटे का इन्तजार करें।
                  </Typography>
                </Box>
              </div>
            </Box>
            <Divider
              orientation="vertical"
              variant="middle"
              flexItem
              sx={{ borderColor: "grey.400", mx: 0 }}
            />
            <Box
              sx={{
                width: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                p: 3,
              }}
            >
              <div id="login-form">
                <h1 style={{ textAlign: "center" }}>Login </h1>
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    "& > :not(style)": { m: 1, width: "100%" },
                  }}
                >
                  <TextField
                    helperText="Please enter your mobile-number"
                    id="demo-helper-text-misaligned"
                    label="Mobile Number"
                    onInput={(e) => setMobile(e.target.value)}
                  />
                  <TextField
                    helperText="Please enter your password"
                    id="demo-helper-text-misaligned"
                    label="Password"
                    onInput={(e) => setPassword(e.target.value)}
                  />

                  <Typography
                    variant="body2"
                    component={Link}
                    to="/forgot-password"
                    sx={{
                      textAlign: "right",
                      color: "primary.main",
                      cursor: "pointer",
                      textDecoration: "underline",
                    }}
                  >
                    Forgot Password?
                  </Typography>

                  <Button
                    variant="contained"
                    onClick={handleLogin}
                    disabled={loading}
                  >
                    {loading ? "Logging in..." : "Login"}
                  </Button>
                </Box>
              </div>
            </Box>
          </Box>
        </Box>
      </div>
    </div>
  );
}
