import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import EastIcon from "@mui/icons-material/East";
import logo from "../assets/Logo.png";
import { Box, Button, IconButton, Typography } from "@mui/material";
import type { linkList } from "../types";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonStyles } from "../styles";
import { useEffect, useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";

type NavProps = {
  data: linkList[];
  style?: {
    width: {
      mobile?: string;
      tablet?: string;
      laptop?: string;
      desktop?: string;
      largerDesktop?: string;
    };
    marginX: string;
  };
};

type screenBreakPoint =
  | "mobile"
  | "tablet"
  | "laptop"
  | "desktop"
  | "largerDesktop";

export default function Nav({ data, style }: NavProps) {
  // resolves breakPoint from screensize
  const handleScreenType: (size: number) => screenBreakPoint = (
    screenSize: number,
  ) => {
    let screenType: screenBreakPoint;
    if (screenSize < 600) {
      screenType = "mobile";
    } else if (screenSize >= 600 && screenSize < 1000) {
      screenType = "tablet";
    } else if (screenSize >= 1000 && screenSize < 1400) {
      screenType = "laptop";
    } else if (screenSize >= 1400 && screenSize < 1800) {
      screenType = "desktop";
    } else {
      screenType = "largerDesktop";
    }
    return screenType;
  };

  // state
  const [screenType, setScreenType] = useState<screenBreakPoint>(() =>
    handleScreenType(window.innerWidth),
  );

  // sets the appropraite breakPoint on render
  useEffect(() => {
    const handleResize = () => {
      setScreenType(handleScreenType(window.innerWidth));
    }
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [screenType]);

  return (
    <>
      <Box
        sx={{
          backgroundColor: cardColor.background,
          maxWidth: "100%",
          minWidth: "0%",
        }}
      >
        <Box
          sx={[
            {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              py: 2,
            },
            ...(Array.isArray(style) ? style : [style]),
          ]}
        >
          <Box component="span">
            <Box component="img" src={logo} />
          </Box>
          <Box
            component="div"
            sx={{
              display: "flex",
              gap: 4,
              justifyContent: "space-between",
            }}
          >
            {["desktop", "largerDesktop"].includes(screenType) && (
              <Box
                sx={{
                  display: "flex",
                }}
              >
                {data.map((link) => (
                  <Box
                    key={link.text}
                    sx={{ display: "flex", alignItems: "center" }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        gap: 1.5,
                        justifyContent: "center",
                        px: 1,
                      }}
                      component={"div"}
                    >
                      <Typography
                        sx={{
                          color: textColors.whiteVariant,
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                        variant="subtitle2"
                      >
                        {link.text}
                      </Typography>
                      <Box component="span">
                        <KeyboardArrowDownIcon
                          sx={{ color: textColors.whiteVariant }}
                        />
                      </Box>
                    </Box>
                  </Box>
                ))}
              </Box>
            )}
            <Box
              sx={{
                display: "flex",
                gap: 3,
                alignItems: "center",
              }}
            >
              {["laptop", "desktop", "largerDesktop"].includes(screenType) && (
                <>
                  <Button
                    sx={{
                      ...buttonStyles,
                      backgroundColor: buttonColors.login,
                      py: 2,
                      px: 4,
                    }}
                    component="button"
                  >
                    Login
                  </Button>
                  <Button
                    sx={{
                      ...buttonStyles,
                      color: "white",
                      backgroundColor: buttonColors.normal,
                      p: 2,
                    }}
                    component="button"
                    endIcon={<EastIcon />}
                  >
                    Try Whitespace free
                  </Button>
                </>
              )}
              {!["desktop", "largerDesktop"].includes(screenType) && (
                <IconButton>
                  <MenuIcon
                    fontSize="large"
                    sx={{ color: textColors.whiteVariant }}
                  />
                </IconButton>
              )}
            </Box>
          </Box>
        </Box>
      </Box>
    </>
  );
}
