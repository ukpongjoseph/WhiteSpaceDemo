import { keyframes } from "@emotion/react"
import type React from "react"

export const buttonEffectOnHover: React.CSSProperties = {
    'transform': `scale(1.05)`,
    backgroundColor: 'lightblue',
    'transition': `background-color 0.2s ease, transform 0.2s ease`
}

export const cardPlanEffectOnHover = {
    'transform': `scaleY(1.1)`,
    'transition': `transform 0.25s ease-out`
}


export const animationKeyframe = keyframes`
    from {opacity : 0; transform : translateY(12px);}
    to {opacity : 1; transform : translateY(0);}
`

export const commonStyleProperties = {
    width: {
        mobile:  "95%",
        tablet : "95%",
        laptop : "95%",
        desktop : "95%",
        largerDesktop: "80%"
    },
    marginX: "auto",
}

export const buttonStyles:React.CSSProperties = {
    textTransform : "none",
    borderRadius : "10px",
    display : "flex",
    alignItems : "center",
    gap : "0.5rem",
    justifyContent : "center",
}