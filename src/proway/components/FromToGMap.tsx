
import React from 'react'
import { 
  DirectionsRenderer, 
  GoogleMap, 
  InfoWindow, 
  Marker, 
  Polyline, 
  useJsApiLoader 
} from '@react-google-maps/api'
import { toAbsoluteUrl } from '@/utils';
const G_MAP_KEY = 'AIzaSyC7Xi_6Q4elrPZDWgutDC3BcbTaCyDF7N0'

// map center location type
export interface MapCenterLocationType {
  lat: number;
  lng: number;
}

// map list of location type by "MapLocationType[]"
export interface MapLocationType {
  id: number | string;
  lat: number;
  lng: number;
  name: string;
  label: string;
}

function FromToGMap(props: any) {
  const { mapId = 'google-map-script', height = "300px", width = "100%", mapCenter, locationList = [] } = props;

  const { isLoaded } = useJsApiLoader({
    id: mapId,
    googleMapsApiKey: G_MAP_KEY,
  })

  const containerStyle = {
    width: width,
    height: height,
    minWidth: "300px",
  }

  const [map, setMap] = React.useState(null)

  const onUnmount = React.useCallback(function callback(map: any) {
    setMap(null)
  }, [])

  const center:MapCenterLocationType = mapCenter ? mapCenter : {
    lat: 34.584579887040746, // Central location (Iraq)
    lng: 44.947266377998695,
  };

  // Central location (Iraq)
  const locations:MapLocationType[] = locationList?.length ? locationList :[
    {
      id: 1,
      lat: 35.566864,
      lng: 45.416107,
      name: 'HC48+4QG, Sulaymaniyah, Sulaymaniyah Governorate, Iraq',
      label: 'From',
    },
    {
      id: 2,
      lat: 33.312805,
      lng: 44.361488,
      name: '888P+WJM, Baghdad, Baghdad Governorate, Iraq',
      label: 'To',
    },
  ];

  const polylineOptions = {
    strokeColor: '#1B84FF', // Line color
    strokeOpacity: 0.8, // Line transparency
    strokeWeight: 4, // Line thickness
    clickable: true, // Enable clicking on the line
    draggable: false, // Line is not draggable
    editable: false, // Line is not editable
    geodesic: true, // Line curves with the earth's surface
  };

  return isLoaded ? (
    <GoogleMap
      mapContainerStyle={containerStyle}
      center={center}
      zoom={6}
      onUnmount={onUnmount}
    >
      {/* Child components, such as markers, info windows, etc. */}
      <>
        {/* Loop through the locations array and add a Marker for each location */}
        {locations.map((location: any) => (
          <Marker
            key={location.id} // Ensure each marker has a unique key
            position={{ lat: location.lat, lng: location.lng }}
            title={location.name} // Tooltip text when hovering over the marker
            label={{
              text: location.label, // Text to display
              color: '#fff', // Text color
              fontSize: '10px', // Font size
              fontWeight: 'normal', // Font weight
              className: 'custom-marker-label', // Optional CSS class for further styling
            }}
            icon={{
              url: toAbsoluteUrl("/media/app/geo-blue-dot.png"), // URL of the marker icon
              scaledSize: new google.maps.Size(25, 30), // Width and height of the icon
            }}
          />
        ))}
        {/* display line one location to another location */}
        <Polyline path={locations} options={polylineOptions} /> 
        {/* {directions && <DirectionsRenderer directions={directions} />} */}
      </>
    </GoogleMap>
  ) : (
    <></>
  )
}

export default React.memo(FromToGMap)

