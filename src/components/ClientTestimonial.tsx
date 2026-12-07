import { Box, Typography } from '@mui/material'
import type { testimonial } from "../types"
import { commonStyleProperties } from '../styles'
import TestimonialCard from './TestimonialCard'
import type { EmblaOptionsType } from 'embla-carousel'
import useEmblaCarousel from 'embla-carousel-react'
import { useState } from 'react'

type clientTestimonialProps = {
    data: testimonial[]
}

export default function ClientTestimonial({ data }: clientTestimonialProps) {
    const handleWindowSize: (windowSize: number) => boolean = (windowSize: number) => {
        if (windowSize < 1000) {
            return true
        } else {
            return false
        }
    }
    const [isLowerThanLaptop] = useState<boolean>(handleWindowSize(window.innerWidth))
    const emblaCarouselOptions: EmblaOptionsType = {
        active: isLowerThanLaptop,
        loop: !isLowerThanLaptop,
    }
    const [emblaRef] = useEmblaCarousel(emblaCarouselOptions)
    return (
        <Box sx={{
            display: "flex",
            flexDirection: "column",
            gap: "5rem",
            ...commonStyleProperties,
            alignItems: "center",
            justifyContent: "center",
            py: {
                mobile: 10,
                laptop: 15
            },
            overflow : "hidden",
            marginX : "auto"
        }}>
            <Typography variant="h2">What Our Clients Say</Typography>
            <Box ref={emblaRef} sx={{
                width : "100%",
                paddingLeft : {
                    mobile : "3px",
                    tablet : "7px",
                    laptop : "0px"
                }
            }}>
                <Box sx={{
                    display: "flex",
                    gap: 4,
                    justifyContent : !isLowerThanLaptop ? "center" : null,
                }}>
                    {
                        data.map((testimonial, index) => <TestimonialCard key={index} data={testimonial} index={index} />)
                    }
                </Box>
            </Box>
        </Box>
    )
}