// import { useResponsive } from '@/hooks';
import { toAbsoluteUrl } from '@/utils';
import React from 'react';
import { Zoom } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'

const fadeImages = [
  {
    url: 'https://m.media-amazon.com/images/I/61OVom47r7L.jpg',
    caption: 'First Slide'
  },
  {
    url: 'https://www.pacfo.com/wp-content/uploads/2021/03/Amazon-Branded-Corrugated-Box-NC31-A-3.webp',
    caption: 'Second Slide'
  },
  {
    url: 'https://5.imimg.com/data5/SELLER/Default/2023/9/346210278/FY/FE/NY/182596027/61pcp-wqnul-ac-uf1000-1000-ql80.jpg',
    caption: 'Third Slide'
  },
  {
    url: toAbsoluteUrl('/media/app/product-img.png'),
    caption: 'Forth Slide'
  },
];

const ImageSlider = () => {
  // const desktopMode = useResponsive('up', 'sm');
  // const mobileMode = useResponsive('down', 'sm');

  const indicators = (index: any) => {
    return (<div className="indicator">
      <img style={{ height: '65px', width: '65px', objectFit: 'cover' }} src={fadeImages[index].url} />
    </div>)
  };

  const buttonStyle = {
    width: "30px",
    background: 'none',
    border: '0px'
  };

  const properties = {
    prevArrow: <button style={{ ...buttonStyle }}><img src={toAbsoluteUrl('/media/app/opration-icon/left-tab.svg')} /></button>,
    nextArrow: <button style={{ ...buttonStyle }}><img src={toAbsoluteUrl('/media/app/opration-icon/right-tab.svg')} /></button>
  }

  return (
    <div className="slide-container w-full px-1 m-auto">
      <Zoom indicators={indicators} scale={0.5} cssClass={`sliding-image`} prevArrow={properties.prevArrow} nextArrow={properties.nextArrow}>
        {fadeImages.map((fadeImage, index) => (
          <div key={index} className=''>
            <img style={{ width: '100%' }} src={fadeImage.url} />
            {/* <h2>{fadeImage.caption}</h2> */}
          </div>
        ))}
      </Zoom>
    </div>
  )
}

export default ImageSlider;