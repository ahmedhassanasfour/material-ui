import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Button,
  Box,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const menuItems = ["Home", "Menu", "About", "Contact"];

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <Box
      onClick={handleDrawerToggle}
      sx={{
        width: 260,
        bgcolor: "#143c2d",
        height: "100%",
      }}
    >
      <List>
        {menuItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              sx={{
                "&:hover": { bgcolor: "rgba(244,196,48,0.12)" },
              }}
            >
              <ListItemText
                primary={item}
                sx={{
                  color: "#fff",
                  "& span": { fontWeight: 500 },
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky" sx={{ bgcolor: "#143c2d" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Typography
            variant="h6"
            sx={{
              color: "#f4c430",
              fontWeight: "bold",
              letterSpacing: 2,
            }}
          >
            Ocean Grill
          </Typography>

          {!isMobile && (
            <Box>
              {menuItems.map((item) => (
                <Button
                  key={item}
                  sx={{
                    color: "#fff",
                    fontWeight: 500,
                    "&:hover": { color: "#f4c430" },
                  }}
                >
                  {item}
                </Button>
              ))}
            </Box>
          )}

          {isMobile && (
            <IconButton
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ color: "#f4c430" }}
            >
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
      >
        {drawer}
      </Drawer>
    </>
  );
}
