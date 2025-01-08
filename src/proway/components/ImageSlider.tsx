// import { useResponsive } from '@/hooks';
import { toAbsoluteUrl } from '@/utils';
import React from 'react';
import { Zoom } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css'

const fadeImages = [
  {
    url: 'https://images.unsplash.com/photo-1509721434272-b79147e0e708?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1500&q=80',
    caption: 'First Slide'
  },
  {
    url: 'https://images.unsplash.com/photo-1506710507565-203b9f24669b?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1536&q=80',
    caption: 'Second Slide'
  },
  {
    url: 'https://images.unsplash.com/photo-1536987333706-fc9adfb10d91?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=crop&w=1500&q=80',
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