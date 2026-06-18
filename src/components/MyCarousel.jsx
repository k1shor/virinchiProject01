import "react-responsive-carousel/lib/styles/carousel.min.css"; // requires a loader
import { Carousel } from 'react-responsive-carousel';
import img1 from '../assets/mac.webp'

import React from 'react'

const MyCarousel = () => {
  return (
    <>
        <Carousel axis="vertical">
                <div>
                    <img src="./asus.webp" />
                    <p className="legend">Legend 1</p>
                </div>
                <div>
                    <img src="dell1.webp" />
                    <p className="legend">Legend 2</p>
                </div>
                <div>
                    <img src="mac.webp" />
                    <p className="legend">Legend 3</p>
                </div>
                <div>
                    <img src={img1} />
                    <p className="legend">Legend 3</p>
                </div>
            </Carousel>
    </>
  )
}

export default MyCarousel