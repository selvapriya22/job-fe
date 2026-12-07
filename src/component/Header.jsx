import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import { Link } from "react-router-dom";
import { Stack } from "@mui/material";

const Header = () => {
  return (
    <>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
              JOB PORTAL MANAGEMENT
            </Typography>
            <Stack direction={"row"} sx={{ gap: 10, fontSize: 20 }}>
              <Link to={"/"}>ADD</Link>
              <Link to={"/display"}>DISPLAY</Link>
              <Link to={"/search"}>SEARCH</Link>
            </Stack>
          </Toolbar>
        </AppBar>
      </Box>
    </>
  );
};

export default Header;
