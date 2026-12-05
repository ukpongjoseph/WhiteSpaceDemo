import { Avatar, Box, Typography } from "@mui/material";
import type { testimonial } from "../types";
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { cardColor, textColors } from "../theme/palette";

type testimonialCardProps = {
    data: testimonial,
    index: number
}
export default function TestimonialCard({ data, index }: testimonialCardProps) {
    return (
        <Box sx={{
            p: {
                mobile: 2,
                laptop: 4
            },
            borderRadius: "10px",
            backgroundColor: index < 1 ? cardColor.plainCard : cardColor.clientCard,
            display: "flex",
            flexDirection: "column",
            gap: 5,
            boxShadow: index < 1 ? "0px 0px 10px 0px rgba(0,0,0,0.75)" : "none",
            minWidth: {
                laptop: "0%",
                tablet: "0%"
            },
            flex: {
                mobile: "0 0 100%",
                tablet: "0 0 60%",
                laptop: "0 0 30%",
            },
        }}>
            <Box sx={{ display: "flex", flexDirection: "column", justifyContent: "start", alignItems: "start", borderBottom: `0.2px solid ${index < 1 ? cardColor.background : textColors.whiteVariant}`, paddingBottom: 3, py: 3 }}>
                <FormatQuoteIcon sx={{ color: index < 1 ? cardColor.background : textColors.whiteVariant, fontSize: "150px", transform: "scale(-1)", marginX: -3.5 }} />
                <Typography variant="body2" sx={{ color: index < 1 ? cardColor.background : textColors.whiteVariant }}>{data.intro}</Typography>
            </Box>
            <Box sx={{
                width: "100%",
                display: "flex",
                gap: 3,
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                <Avatar sx={{
                    width: 100,
                    height: 100
                }} src={data.image} />
                <Box sx={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    alignItems: "flex-start"
                }}>
                    <Typography variant="subtitle1" sx={{ color: index < 1 ? textColors.blackVariant : cardColor.background }}>{data.name}</Typography>
                    <Typography variant="overline" sx={{ color: index < 1 ? textColors.blackVariant : textColors.whiteVariant }}>{data.title}</Typography>
                </Box>
            </Box>
        </Box>
    )
}