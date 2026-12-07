import { Box, Typography } from "@mui/material"
import type { cardCommon, planType } from "../types"
import CarouselItem from "./CarouselItem";
import { useState } from "react";

import type { EmblaOptionsType } from 'embla-carousel'

import useEmblaCarousel from 'embla-carousel-react'

type ChoosePlanSectionProps = {
    titleData: cardCommon,
    purchasePlans: planType[],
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

export type statePlanType = 'Free' | 'Personal' | 'Organization'

export default function ChoosePlanSection({ titleData, purchasePlans, style }: ChoosePlanSectionProps) {
    const [activePlan, setActivePlan] = useState<statePlanType>('Personal')
    const handleWindowSize: (windowSize: number) => boolean = (windowSize: number) => {
        if(windowSize < 1000){
            return true
        }else{
            return false
        }
    }
    const [isLowerThanLaptop] = useState<boolean>(handleWindowSize(window.innerWidth))
    const emblaCarouselOptions:EmblaOptionsType={
        active : isLowerThanLaptop,
        loop : !isLowerThanLaptop,
    }
    const [emblaRef] = useEmblaCarousel(emblaCarouselOptions)
    return (
        <Box sx={{
            ...style,
            display: "flex",
            flexDirection: "column",
            py: {
                mobile: 10,
                laptop: 15
            },
            gap: {
                mobile: 8,
                tablet: 12,
                laptop: 15
            },
            overflowY: "hidden",
        }}>
            <Box sx={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                marginX: "auto",
                gap: 5
            }}>
                <Typography variant="h1">{titleData.title}</Typography>
                <Typography variant="body2" sx={{
                    width: {
                        largerDesktop: '85%',
                    }
                }}>{titleData.subtitle}</Typography>
            </Box>
            <Box ref={emblaRef} sx={{
                width: "100%",
            }}>
                <Box sx={{
                    display: "flex",
                    gap: 3,
                    justifyContent : !isLowerThanLaptop ? "center" : null
                }}>
                    {
                        purchasePlans.map((plan) => (
                            <CarouselItem key={plan.plan} isActive={activePlan === plan.plan} data={plan} onClick={() => setActivePlan(plan.plan)} />
                        ))
                    }
                </Box>
            </Box>
        </Box>
    )
}