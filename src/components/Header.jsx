import { Box, AppBar, Toolbar, Typography } from "@mui/material";
import Divider from '@mui/material/Divider';
import logo from '../assets/logo.png';
export default function Header() {
  return (
    <Box sx={{ flexGrow: 1, m: 0, p: 0 }}>
      <AppBar position="static" color='default' elevation={0} 
      sx={{ width: "100vw", left: 0, top: 0, m: 0, px: 2, boxShadow: 'none' }}>
        <Toolbar 
        sx={{ justifyContent: "space-between",
          alignItems: "center", px: 2, minHeight: "64px",
         }}>
          <img src={logo} alt="Logo" style={{  height: 60 }} />
          <Typography
            variant="h5"
            sx={{ flexGrow: 1, textAlign: "center", fontWeight: "600", color: "#e4174eff" }}
          >
           DIPLOMA IN ELEMENTARY EDUCATION (SESSION- 2025-27) 
           <br/> APPLICATION FORM
          </Typography>

           <Divider orientation="vertical" variant="middle" flexItem sx={{mx: 2}} />
         
           <Box sx={{ textAlign: "right", fontSize: "15px", lineHeight: 1.5 }}>
            <div>Help Desk Email: deledhelpdesk1@gmail.com</div>
            <div>Help Desk no: 0612-2232074, 9122902055</div>
            <div>Timing: (10 AM to 6 PM)</div>
          </Box>

        </Toolbar>
      </AppBar>
      
    </Box>
  );
}
