"use client"
import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { useTheme } from '@/components/theme-provider';
import { clientSideFunction } from "@/utils/client-utils"
// import { serverSideFunction } from "@/utils/server-utils"

export default function ClientRoutePage() {
    // const result = serverSideFunction();
    const result = clientSideFunction();
    const theme = useTheme();
    const settings = {
        dots: true,
    };
    return (
        <>
        <h1 style={{color: theme.colors.primary}}>Client Route</h1>
        <p>{result}</p>
        <div className="image-slider-container">
            <Slider {...settings}>
                <div>
                    <img src="https://picsum.photos/g/400/200" alt="pic"/>
                </div>
                <div>
                    <img src="https://picsum.photos/g/400/200" alt="pic"/>
                </div>
                <div>
                    <img src="https://picsum.photos/g/400/200" alt="pic"/>
                </div>
                <div>
                    <img src="https://picsum.photos/g/400/200" alt="pic"/>
                </div>
            </Slider>
        </div>
        </>
    );
}
