import { Box, Button, Typography } from "@mui/material";
import type { cardCommon, footerType, linkList } from "../types";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import linkedln from '../assets/Linkedin.png'
import twitter from '../assets/Twitter.png'
import facebook from '../assets/_x30_1._Facebook.png'
import whitesapce from '../assets/Logo.png'
import { buttonEffectOnHover, buttonStyles } from "../styles";
import { ArrowForward } from "@mui/icons-material";

type footerProp = {
  navigables: footerType[];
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
  navigables,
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
            width: "100%",
          }}
        >


          {/* top */}
          <Box sx={{
            color: textColors.whiteVariant,
            display: "grid",
            gridTemplateColumns: {
              mobile: "1fr",
              laptop: "1fr 2fr 1fr"
            },
            gap: 8,
            justifyContent: {
              mobile: "center",
              tablet: "flex-start",
              laptop: "space-between"
            },
            alignItems: {
              mobile: "center",
              tablet: "flex-start"
            },
            textAlign: {
              mobile: "center",
              tablet: "start"
            },
            paddingBottom: "20px"
          }}>

            {/* logo */}
            <Box sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2,
              width : {
                tablet : "60%",
                laptop : "80%"
              }
            }}>
              <Box component={"span"}><Box component={"img"} sx={{
                width : {
                  tablet : "300px",
                  laptop : "auto"
                }
              }} src={whitesapce} /></Box>
              <Typography variant="body2">
                Whitespace was created Lorem ipsum dolor sit amet consectetur adipisicing elit. Est ad facere vitae! Lorem, ipsum dolor.
              </Typography>
            </Box>



            {/* links */}
            <Box sx={{
              display: "grid",
              gap: 10,
              gridTemplateColumns: {
                mobile: "1fr",
                laptop: "repeat(3, 1fr)"
              }
            }}>
              {
                navigables.map((navigable, index) =>
                  <Box key={index} sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 1
                  }}>
                    <Typography variant="body1">{navigable.index}</Typography>
                    {
                      navigable.links.map((link, index) =>
                        <Box key={index}>
                          <Typography variant="overline">{link.text}</Typography>
                        </Box>
                      )
                    }
                  </Box>
                )
              }
            </Box>



            {/* marketing */}
            <Box sx={{
              display: "flex",
              flexDirection: "column",
              gap: 3,
              width : {
                tablet : "40%",
                laptop : "100%"
              }
            }}>
              <Typography variant="h5">{marketing.title}</Typography>
              <Typography variant="overline">{marketing.subtitle}</Typography>
              <Button sx={{
                backgroundColor: buttonColors.normal,
                ...buttonStyles,
                color: textColors.whiteVariant,
                py: 2,
                px: {
                  mobile: 2,
                  laptop: 4,
                },
                '&:hover': buttonEffectOnHover,
                alignSelf: {
                  mobile: "center",
                  tablet: "flex-start"
                }
              }}>{marketing.actionLabel}
                <ArrowForward sx={{ color: textColors.whiteVariant }} /></Button>
            </Box>

          </Box>




          {/* bottom */}
          <Box sx={{
            display: "flex",
            width: "100%",
            flexDirection: {
              mobile: "column",
              laptop: "row"
            },
            justifyContent: {
              laptop: "space-between"
            },
            borderTop: {
              laptop: `1px solid ${textColors.greyVariant}`
            }
          }}>


            {/* links */}
            <Box sx={{
              display: "flex",
              flexDirection: {
                mobile: "column",
                tablet: "row"
              },
              width: {
                mobile: "100%",
                laptop: "70%",
                desktop: "60%"
              },
              justifyContent: {
                tablet: "space-between"
              },
              py: 3,
              borderBottom: {
                mobile: `1px solid ${textColors.greyVariant}`,
                laptop: `0px solid ${textColors.greyVariant}`
              },
              gap: {
                mobile: 4,
                tablet: 0
              }
            }}>
              {
                extras.map((extra) => {
                  const StartIcon = extra.startIcon
                  const EndIcon = extra.endIcon

                  return (
                    <Typography sx={{ color: textColors.whiteVariant, display: "flex", justifyContent: "center" }} variant="overline" key={extra.text}>
                      {StartIcon && <StartIcon />}
                      {extra.text}
                      {EndIcon && <EndIcon />}
                    </Typography>
                  )
                })
              }
            </Box>


            {/* icons */}
            <Box sx={{
              display: "flex",
              width: {
                mobile: "40%",
                tablet: "15%"
              },
              justifyContent: {
                mobile: "space-between"
              },
              py: 3,
              marginX: {
                mobile: "auto",
                tablet: "0px"
              }
            }}>
              <Box component={"span"}><Box component={"img"} src={facebook} /></Box>
              <Box component={"span"}><Box component={"img"} src={twitter} /></Box>
              <Box component={"span"}><Box component={"img"} src={linkedln} /></Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box >
  );
}
