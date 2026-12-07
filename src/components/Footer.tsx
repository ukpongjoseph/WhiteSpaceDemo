import { Box } from "@mui/material";
import type { cardCommon, footerType, linkList } from "../types";
import { cardColor } from "../theme/palette";

type footerProp = {
  navigable: footerType[];
  marketing: cardCommon;
  extras: linkList[];
  style?: {
    width: {
      mobile: string;
      tablet: string;
      laptop: string;
      desktop: string;
      largerDesktop: string;
    };
    marginX: string;
  };
};

export default function Footer({
  navigable,
  marketing,
  extras,
  style,
}: footerProp) {
  return (
    <Box
      sx={{
        backgroundColor: cardColor.background,
      }}
    >
      <Box
        sx={{
          ...style,
          py: 4,
          display: "flex",
          justifyContent: {
            mobile: "start",
            laptop: "center",
          },
          alignItems: "center",
        }}
      >
        {/* direct parent  box */}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            flexDirection: "column",
          }}
        >
          {/* top */}
          <Box></Box>

          {/* bottom */}
          <Box></Box>
        </Box>
      </Box>
    </Box>
  );
}
