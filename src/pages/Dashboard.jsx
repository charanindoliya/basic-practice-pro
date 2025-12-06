import { Box,
  CssBaseline,
  Toolbar,
  Typography,
  Button,
} from "@mui/material";
import AppBar from "@mui/material/AppBar";
import logo from "../assets/logo.png";
import { useNavigate, Outlet } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authSlice";
import { clearUser } from "../redux/userSlice";

import SideDrawer from "../components/Drawer";

export default function Dashboard() {
  
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearUser());
    navigate("/");
  };

  const { user } = useSelector((state) => state.user);

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (theme) => theme.zIndex.drawer + 1,
          backgroundColor: "#110b0eff",
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <img
              src={logo}
              alt="Logo"
              style={{ height: 64, marginLeft: "0px" }}
            />
          </Box>

          <Typography
            variant="h6"
            component="div"
            sx={{
              textAlign: "center",
              flexGrow: 1,
              fontWeight: "bold",
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)",
              lineHeight: 1.2,
            }}
          >
            DELED-2025-27 <br /> Online Application Form
          </Typography>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="subtitle1" component="div" sx={{ ml: 20 }}>
              {user?.name}
            </Typography>

            <Button
              onClick={handleLogout}
              variant="contained"
              color="error"
              sx={{ marginLeft: "auto" }}
            >
              Logout
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      <SideDrawer />
      <Box
        component="main"
        sx={{ flexGrow: 1, bgcolor: "background.default", p: 3 }}
      >
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
}
