import { Box, Button, Typography } from "@mui/material";
import type { cardCommon } from "../types";
import android from "../assets/android-logo 1.png";
import windows from "../assets/windows-logo 1.png";
import apple from "../assets/apple-black-logo 2.png";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonEffectOnHover, buttonStyles } from "../styles";
import { ArrowForward } from "@mui/icons-material";

type tryTodayProps = {
  data: cardCommon;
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

export default function TryToday({ data }: tryTodayProps) {
  return (
    <Box
      sx={{
        backgroundColor: cardColor.background,
        width: "100%",
        display: "flex",
        alignItems: {
          laptop: "center",
        },
        justifyContent: {
          laptop: "center",
        },
      }}
    >
      <Box
        sx={{
          py: {
            mobile: 10,
            laptop: 15,
          },
          color: textColors.whiteVariant,
          px: 2,
          width: {
            mobile: "95%",
            tablet: "80%",
            laptop: "55%",
            desktop: "45%",
            largerDesktop: "33%",
          },
          display: "flex",
          flexDirection: "column",
          alignItems: {
            mobile: "start",
            laptop: "center",
          },
          justifyContent: {
            mobile: "start",
            laptop: "center",
          },
          gap: 4,
        }}
      >
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: {
              mobile: "start",
              laptop: "center",
            },
            textAlign: {
              laptop: "center",
            },
            gap: 4,
          }}
        >
          <Typography variant="h1">{data.title}</Typography>
          <Box>
            <Typography variant="customH6">
              {data.subtitle.split(".")[0]}
            </Typography>
            <Typography variant="customH6">
              {data.subtitle.split(".")[1]}
            </Typography>
          </Box>
          <Button
            sx={{
              backgroundColor: buttonColors.normal,
              ...buttonStyles,
              color: textColors.whiteVariant,
              py: 2,
              px: {
                mobile: 2,
                laptop: 4,
              },
              '&:hover' : buttonEffectOnHover
            }}
          >
            {data.actionLabel}
            <ArrowForward sx={{ color: textColors.whiteVariant }} />
          </Button>
        </Box>
        <Typography variant="customH6">On a big team? Contact sales</Typography>
        <Box>
          <Box component={"span"}>
            <Box component={"img"} src={apple} />
          </Box>
          <Box component={"span"} sx={{ px: 5 }}>
            <Box component={"img"} src={windows} />
          </Box>
          <Box component={"span"}>
            <Box component={"img"} src={android} />
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
