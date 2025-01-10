import GoogleMapReact from 'google-map-react';

const AnyReactComponent = (props:any) => <div>{props.text}</div>;

const FromToGMap = (props:any) => {
    const {height = '300px'} = props
    return(
        <>
        <div style={{ height: height, width: '100%' }}>
        {/* <iframe src="https://www.google.com/maps/embed?pb=!1m28!1m12!1m3!1d1684036.6749364058!2d43.23094770392819!3d34.474121456943294!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m13!3e0!4m5!1s0x40002c0536d143b1%3A0x16fc478b0991a069!2sHC48%2B4QG%2C%20Sulaymaniyah%2C%20Kurdistan%20Region%2C%20Iraq!3m2!1d35.5553125!2d45.4169531!4m5!1s0x15577f67a0a74193%3A0x578d37177bdf3d1e!2s888P%2BWJM%2C%20Baghdad%2C%20Baghdad%20Governorate%2C%20Iraq!3m2!1d33.3173375!2d44.336546899999995!5e0!3m2!1sen!2sin!4v1736505147205!5m2!1sen!2sin" width={"100%"} height={height} style={{border:0}} allowFullScreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe> */}
        <GoogleMapReact
          bootstrapURLKeys={{ key: "AIzaSyC7Xi_6Q4elrPZDWgutDC3BcbTaCyDF7N0" }}
          defaultCenter={props.center}
          defaultZoom={props.zoom}
        >
          <AnyReactComponent
            lat={59.955413}
            lng={30.337844}
            text={'Kreyser Avrora'}
          />
        </GoogleMapReact>
      </div>
        </>
    )
}

export default FromToGMap;
// AIzaSyDeYRdimZ9K2UL2yoYKAooKu9YL3VBWWKQ