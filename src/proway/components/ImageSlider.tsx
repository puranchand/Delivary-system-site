import { useResponsive } from '@/hooks';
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
];



const ImageSlider = () => {
    const desktopMode = useResponsive('up', 'sm');
    const mobileMode = useResponsive('down', 'sm');

  const indicators = (index: any) => {
    return (<div className="indicator">
      <img style={{height: '65px', width: '65px'  }} src={fadeImages[index].url} />
    </div>)};

// const buttonStyle = {
//     width: "30px",
//     background: 'none',
//     border: '0px'
// };

// const properties = {
//     prevArrow: <button style={{ ...buttonStyle }}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#fff"><path d="M242 180.6v-138L0 256l242 213.4V331.2h270V180.6z"/></svg></button>,
//     nextArrow: <button style={{ ...buttonStyle }}><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="#fff"><path d="M512 256L270 42.6v138.2H0v150.6h270v138z"/></svg></button>
// }
// prevArrow
// nextArrow

  return (
    <div className="slide-container max-h-[580px] w-[82%] h-[72%] p-2 m-auto">
      <Zoom indicators={indicators} scale={0.5} cssClass={`${mobileMode ? 'max-w-[430px]' : 'max-w-[537px]'} max-h-[470px] w-[100%] h-[100%]`} >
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