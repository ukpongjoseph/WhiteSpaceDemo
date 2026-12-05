import { Box, Typography } from "@mui/material";
import Microsoft from '../assets/Microsoft.png'
import Slack from '../assets/Slack.png'
import Google from '../assets/Group 246.png'
import Apple from '../assets/Group.png'
import { commonStyleProperties } from '../styles'
import { useEffect, useState } from "react";

export default function Sponsor(){
    const imageWidth = {
        mobile : "60%",
        laptop : "100%"
    }
    const isLaptopAndHigher = (size:number) => {
        if(size>=1024){
            return true
        }else{
            return false
        }
    }
    const [isLaptopAndGreater, setIsLaptopAndGreater] = useState<boolean>(isLaptopAndHigher(window.innerWidth))
    useEffect(()=>{
        window.addEventListener("resize",()=>{
            setIsLaptopAndGreater(isLaptopAndHigher(window.innerWidth))
        })
        return ()=>{
            window.removeEventListener("resize",()=>{
                setIsLaptopAndGreater(isLaptopAndHigher(window.innerWidth))
            })
        }
    },[isLaptopAndGreater])
    return(
        <Box sx={{
            display : "flex",
            gap : 10,
            ...commonStyleProperties,
            alignItems : "center",
            justifyContent : "center",
            flexDirection : "column",
            py : {
                mobile : 10,
                laptop : 15
            }
        }}>
            <Typography variant="h1">Our Sponsors</Typography>
            <Box sx={{
                display : "flex",
                width : {
                    mobile : "70%",
                    laptop : "100%"
                },
                gap : {
                    mobile : 5
                },
                flexDirection : isLaptopAndGreater ? "row" : "column",
                justifyContent : isLaptopAndGreater ? "space-between":null,
                alignItems : "center",
            }}>
                <Box component={'span'}><Box component={"img"} src={Apple} sx={imageWidth}/></Box>
                <Box component={'span'}><Box component={"img"} src={Microsoft} sx={imageWidth}/></Box>
                <Box component={'span'}><Box component={"img"} src={Slack} sx={imageWidth}/></Box>
                <Box component={'span'}><Box component={"img"} src={Google} sx={imageWidth}/></Box>
            </Box>
        </Box>
    )
}