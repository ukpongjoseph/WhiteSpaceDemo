import { Box, Button, Typography } from "@mui/material";
import type { cardCommon } from "../types";
import { buttonColors, cardColor, textColors } from '../theme/palette'
import { buttonEffectOnHover, buttonStyles } from "../styles";
import { ArrowForward } from "@mui/icons-material";
type YourWorkProps = {
    data: cardCommon,
    style?: {
        width: {
            mobile: string,
            tablet: string,
            laptop: string,
            desktop: string,
            largerDesktop: string
        },
        marginX: string
    }
}
export default function YourWork({ data, style }: YourWorkProps) {
    return (
        <Box sx={{
            backgroundColor: cardColor.background,
            color: textColors.whiteVariant
        }}>
            <Box sx={{
                ...style,
            }}>
                <Box sx={{
                    width: {
                        mobile: "90%",
                        tablet: "80%",
                        laptop: "60%",
                        desktop: "80%",
                    },
                    display: "flex",
                    flexDirection: "column",
                    alignItems: {
                        mobile: "start",
                        desktop: "center"
                    },
                    gap: {
                        mobile: 5,
                    },
                    marginX: {
                        desktop: "auto"
                    },
                    textAlign: {
                        desktop: "center"
                    },
                    py: {
                        mobile: 10,
                        desktop: 15
                    }
                }}>
                    <Typography variant="h2">{data.title}</Typography>
                    <Typography variant="body2">{data.subtitle}</Typography>
                    <Button sx={{ color: textColors.whiteVariant, ...buttonStyles, backgroundColor: buttonColors.normal, py: 2, px: 4, '&:hover' : buttonEffectOnHover  }}>{data.actionLabel} <ArrowForward sx={{ color: textColors.whiteVariant }} /></Button>
                </Box>
            </Box>
        </Box>
    )
}