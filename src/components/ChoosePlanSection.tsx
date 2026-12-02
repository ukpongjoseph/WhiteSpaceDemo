import { Box, Typography } from "@mui/material"
import type { cardCommon, planType } from "../types"
import CarouselItem from "./CarouselItem";
import { cardColor } from "../theme/palette";

type ChoosePlanSectionProps = {
    titleData : cardCommon,
    plan : planType[],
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
}

export default function ChoosePlanSection({titleData, plan, style} : ChoosePlanSectionProps){
    return (
        <Box sx={{
            ...style,
            display : "flex",
            flexDirection : "column",
            py : {
                mobile : 10,
                laptop : 15
            },
            gap : 5
        }}>
            <Box sx={{
                textAlign : "center",
                display : "flex",
                flexDirection : "column",
                alignItems : "center",
                marginX : "auto",
                gap : 5
            }}>
                <Typography variant="h1">{titleData.title}</Typography>
                <Typography variant="body2" sx={{
                    width : {
                        largerDesktop : '85%',
                    }
                }}>{titleData.subtitle}</Typography>
            </Box>
            <Box sx={{
                display : "flex",
                gap : 3
            }}>
                {plan.map((p)=><CarouselItem data={p}/>)}
            </Box>
        </Box>
    )
}