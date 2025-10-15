import { serverSideFunction } from "@/utils/server-utils"
import React from 'react';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ImageSlider } from "@/components/ImageSlider";
// import { clientSideFunction } from "@/utils/client-utils"

export default function ServerRoutePage(){
    const result = serverSideFunction();
    const settings = {
        dots: true,
    };

    // const clientResult = clientSideFunction();
    
    return (
    <>
    <h1>Server Route {result} </h1>
    <ImageSlider />
    </>
    )
}