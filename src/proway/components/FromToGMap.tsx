
import React from 'react'
import { GoogleMap, useJsApiLoader } from '@react-google-maps/api'
const G_MAP_KEY = 'AIzaSyC7Xi_6Q4elrPZDWgutDC3BcbTaCyDF7N0'





function FromToGMap(props: any) {
  const {height = "300px", width = "100%", lat, lng} = props;

  const { isLoaded } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: G_MAP_KEY,
  })

  const containerStyle = {
    width: width,
    height: height,
  }

  const center = {
    lat: lat? lat : 24.788958,
    lng: lng ? lng : 121.026597,
  }

  const [map, setMap] = React.useState(null)

  const onLoad = React.useCallback(function callback(map:any) {
    // This is just an example of getting and using the map instance!!! don't just blindly copy!
    const bounds = new window.google.maps.LatLngBounds(center)
    map.fitBounds(bounds)
    setMap(map)
  }, [])

  const onUnmount = React.useCallback(function callback(map:any) {
    setMap(null)
  }, [])

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={10}
      onLoad={onLoad}
      onUnmount={onUnmount}
    >
      {/* Child components, such as markers, info windows, etc. */}
      <></>
    </GoogleMap>
  ) : (
    <></>
  )
}

export default React.memo(FromToGMap)