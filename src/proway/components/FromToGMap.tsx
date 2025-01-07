import GoogleMapReact from 'google-map-react';

const AnyReactComponent = (props:any) => <div>{props.text}</div>;

const FromToGMap = (props:any) => {
    const {height = '300px'} = props
    return(
        <>
        <div style={{ height: height, width: '100%' }}>
        <GoogleMapReact
          bootstrapURLKeys={{ key: "AlzaSyAOAIykPHt6Nwrz3eoAsJuZRaXzp4D7y8x" }}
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