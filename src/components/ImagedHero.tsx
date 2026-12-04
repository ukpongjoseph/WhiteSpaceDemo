import { Box, Button, Typography } from "@mui/material";
import type { cardCommon } from "../types";
import { buttonColors, cardColor, textColors } from "../theme/palette";
import { buttonEffectOnHover, buttonStyles } from "../styles";
import { ArrowForward } from "@mui/icons-material";
type ImagedHeroProps = {
    reverse?: boolean,
    image: string,
    data: cardCommon,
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
    hasBackground?: boolean,
    imageBigger? : boolean
}
export default function ImagedHero({ reverse = false, image, data, style, hasBackground = false, imageBigger = false }: ImagedHeroProps) {
    return (
        <Box sx={{
            backgroundColor: hasBackground ? cardColor.background : textColors.whiteVariant,
            py: {
                mobile: 10,
                laptop: 15
            },
        }}>
            <Box sx={{
                display: "flex",
                flexDirection: {
                    mobile: reverse ? "column-reverse" : "column",
                    laptop: reverse ? "row-reverse" : "row",
                },
                gap: {
                    mobile: 9,
                    laptop: 4
                },
                ...style,
            }}>
                <Box sx={{
                    display : "flex",
                    alignItems : {
                        mobile : "center",
                        laptop : "start"
                    },
                    justifyContent : {
                        mobile : "center",
                        laptop : "start"
                    },
                    flexShrink: 0,
                    flex : 1
                }} component={"span"}>
                    <Box sx={{
                        width : {
                            mobile : imageBigger ? "100%" : "80%",
                            tablet : "65%",
                            laptop : imageBigger ? "100%" : "80%",
                        },
                    }} component={"img"} src={image} />
                </Box>
                <Box sx={{
                    color: hasBackground ? textColors.whiteVariant : textColors.blackVariant,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    flex: 1,
                    gap: 5,
                    alignItems: {
                        mobile: "center",
                        laptop: "start"
                    },
                    textAlign: {
                        mobile: "center",
                        laptop: "start"
                    },
                    width : {
                        mobile : "100%",
                        laptop : "60%"
                    }
                }}>
                    <Typography variant="h2">{data.title}</Typography>
                    <Typography sx={{
                        width : {
                            laptop : "95%"
                        },
                    }} variant="body2">{data.subtitle}</Typography>
                    <Button
                        sx={{
                            "&:hover": buttonEffectOnHover,
                            backgroundColor: buttonColors.normal,
                            color: textColors.whiteVariant,
                            p: 3,
                            ...buttonStyles
                        }}
                    >
                        {data.actionLabel}
                        <ArrowForward sx={{ color: textColors.whiteVariant }} />
                    </Button>
                </Box>
            </Box>
        </Box>
    )
}