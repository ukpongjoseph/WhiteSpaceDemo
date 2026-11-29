import { Box, Button, Typography } from "@mui/material";
import type { cardCommon } from "../types";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonEffectOnHover, buttonStyles } from "../styles";
import { ArrowForward } from "@mui/icons-material";

type HeroProps = {
  data: cardCommon;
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
  reverse?: boolean;
  hasBackground?: boolean
};

export default function Hero({ data, style, reverse = false, hasBackground=false }: HeroProps) {
  return (
    <Box
      sx={{
        backgroundColor: hasBackground?cardColor.background:textColors.whiteVariant,
        py: "5rem",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: {
            mobile: reverse ? "column-reverse" : "column",
            laptop: reverse ? "row-reverse" : "row",
          },
          gap: {
            mobile : 9,
            laptop : 4
          },
          ...style,
        }}
      >
        <Box
          sx={{
            color: hasBackground?textColors.whiteVariant:textColors.blackVariant,
            display : "flex",
            flexDirection : "column",
            justifyContent : "center",
            flex: 1,
            gap : 5,
            alignItems : {
                mobile : "center",
                laptop : "start"
            },
            textAlign : {
                mobile : "center",
                laptop : "start"   
            }
          }}
        >
          <Typography variant="h2">{data.title}</Typography>
          <Typography variant="body2">{data.subtitle}</Typography>
          <Button
            sx={{
              "&:hover": buttonEffectOnHover,
              backgroundColor: buttonColors.normal,
              color: textColors.whiteVariant,
              p : 3,
              ...buttonStyles
            }}
          >
              {data.actionLabel}
            <ArrowForward sx={{ color: textColors.whiteVariant }} />
          </Button>
        </Box>
        <Box
          sx={{
            height: {
              mobile: "190px",
              tablet: "370px",
              laptop: "380px",
              dekstop: "450px",
              largerDestop: "550px",
            },
            backgroundColor: cardColor.innerCard,
            flexShrink: 0,
            width : {
                mobile : "100%",
                laptop : "50%"
            }
          }}
        ></Box>
      </Box>
    </Box>
  );
}
