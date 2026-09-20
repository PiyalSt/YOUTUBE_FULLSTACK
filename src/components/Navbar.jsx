import React from "react";
import assets from "../assets/assets";
import { IoSearch } from "react-icons/io5";
import { Button, IconButton } from "@mui/material";
import { Link } from "react-router";

const Navbar = () => {

  return (
    <>
      <div className="flex justify-between items-center mx-4">
        <div className="w-18">
          <img
            className="w-full h-full rounded-full cursor-pointer"
            src={assets.logo}
            alt="youtube_logo"
          />
        </div>
        <div className="w-100 flex items-center gap-2 border-2 border-primary/30 rounded-full px-2">
          <IconButton sx={{ color: "var(--color-primary)" }}>
            <IoSearch className="text-xl text-primary/50" />
          </IconButton>
          <input
            className="w-full py-2 text-gray-300 outline-0"
            type="text"
            placeholder="Search..."
          />
        </div>
        <div className="flex items-center gap-2">
          <Button
            LinkComponent={Link}
            to={'/login'}
            sx={{
              bgcolor: "var(--color-primary)",
              color: "white",
              "&:hover": { bgcolor: "var(--color-primary-dark)" },
              padding: "8px 16px",
            }}
          >
            Log in
          </Button>
          <Button
            variant="outlined"
            LinkComponent={Link}
            to={'/register'}
            sx={{
              color: "var(--color-primary)",
              border: "2px solid var(--color-primary-dark)",
            }}
          >
            Sign Up
          </Button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
