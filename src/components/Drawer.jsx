import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemButton from "@mui/material/ListItemButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Drawer from "@mui/material/Drawer";
import Toolbar from "@mui/material/Toolbar";
import { useNavigate } from "react-router-dom";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFile";
import CloudDownloadIcon from "@mui/icons-material/CloudDownload";
import ReceiptIcon from "@mui/icons-material/Receipt";
import PasswordIcon from "@mui/icons-material/Password";
import FileCopyIcon from "@mui/icons-material/FileCopy";

const drawerWidth = 220;

const menuItems = [
  { text: "Registration Form", icon: <InsertDriveFileIcon />, path: "" },
  { text: "Download Reg. Form", icon: <CloudDownloadIcon />, path: "download" },
  { text: "Acknowledgement Slip", icon: <ReceiptIcon />, path: "ack" },
  { text: "Change Password", icon: <PasswordIcon />, path: "change-password" },
  { text: "Second Dummy AdmitCard", icon: <FileCopyIcon />, path: "admitcard" },
];
export default function SideDrawer() {
  const navigate = useNavigate();
  return (
    <>
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          ["& .MuiDrawer-paper"]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#579bc3ff",
            color: "white",
            borderRight: "none",
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar />
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{ "&:hover": { backgroundColor: "#f2f4f5ff", color: "black" } }}
              >
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>
    </>
  );
}
