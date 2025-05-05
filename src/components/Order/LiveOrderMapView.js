import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import OrderInfo from './LiveOrderInfo'
import Styles from './style'
import MapView, { Marker, PROVIDER_GOOGLE } from 'react-native-maps'
import { Image } from 'react-native'
import MapViewDirections from 'react-native-maps-directions'
import { MapStyles } from '../../utilities/mapStyles'
import { linkToMapsApp } from '../../utilities/links'
import colors from '../../utilities/colors'
import images from '../../utilities/images'

const LiveOrderMapView = () => {

  const locationPin =  {
    "label": "Current Location",
    "location": {
        "latitude": 13.628755,
        "longitude": 79.4191783
    }
}

const deliveryAddressPin = {
  "label": "Delivery Address",
  "location": {
      "latitude": -72.0967,
      "longitude": -11.0831
  }
}
 const restaurantAddressPin = {
  "label": "Restaurant Address",
  "location": {
      "latitude": -21.7484,
      "longitude": 79.4447
  }
}

const GOOGLE_MAPS_KEY = "AIzaSyCzNP5qQql2a5y8lOoO-1yj1lj_tzjVImA"

const order = {orderStatus : 'ACCEPTED'}

  return (
    // // <View style={{flex: 1, height: 100}}>
    // //        <View style={{flex: 1, height: 100}}>
    //       {locationPin && (
            <MapView
              style={{...styles.map, height: '52%'}}
              showsUserLocation
              zoomEnabled={true}
              zoomControlEnabled={true}
              rotateEnabled={false}
              initialRegion={{
                latitude: locationPin.location.latitude,
                longitude: locationPin.location.longitude,
                latitudeDelta: 0.0922,
                longitudeDelta: 0.0421
              }}
              customMapStyle={MapStyles}
              provider={PROVIDER_GOOGLE}>
              {deliveryAddressPin && (
                <Marker
                  coordinate={deliveryAddressPin.location}
                  title="Delivery Address"
                  onPress={() => {
                    linkToMapsApp(
                      deliveryAddressPin.location,
                      deliveryAddressPin.label
                    )
                  }}>
                  <Image source={images.HomeIcon} style={{ height: 35, width: 32 }} />
                </Marker>
              )}
              {restaurantAddressPin && (
                <Marker
                  coordinate={restaurantAddressPin.location}
                  title="Restaurant"
                  onPress={() => {
                    linkToMapsApp(
                      restaurantAddressPin.location,
                      restaurantAddressPin.label
                    )
                  }}>
                  <Image source={images.RestIcon} style={{ height: 35, width: 32 }} />
                </Marker>
              )}
              {locationPin && (
                <Marker
                  coordinate={locationPin.location}
                  title="Rider"
                  onPress={() => {
                    linkToMapsApp(locationPin.location, locationPin.label)
                  }}>
                  <Image source={images.RiderIcon} style={{ height: 35, width: 32 }} />
                </Marker>
              )}
              {order?.orderStatus === 'ACCEPTED' ? (
                <MapViewDirections
                  origin={locationPin.location}
                  destination={restaurantAddressPin.location}
                  apikey={GOOGLE_MAPS_KEY}
                  strokeWidth={4}
                  strokeColor={colors.black}
                  onReady={result => {
                    setDistance(result.distance)
                    setDuration(result.duration)
                  }}
                />
              ) : order?.orderStatus === 'PICKED' ? (
                <MapViewDirections
                  origin={locationPin.location}
                  destination={deliveryAddressPin.location}
                  apikey={GOOGLE_MAPS_KEY}
                  strokeWidth={4}
                  strokeColor={colors.black}
                  onReady={result => {
                    setDistance(result.distance)
                    setDuration(result.duration)
                  }}
                />
              ) : (
                <MapViewDirections
                  origin={restaurantAddressPin.location}
                  destination={deliveryAddressPin.location}
                  apikey={GOOGLE_MAPS_KEY}
                  strokeWidth={4}
                  strokeColor={colors.black}
                  onReady={result => {
                    setDistance(result.distance)
                    setDuration(result.duration)
                  }}
                />
              )}
            </MapView>
          // )}
    //     </View>
    //   <OrderInfo />
    // </View>
  )
}

export default LiveOrderMapView

const styles = StyleSheet.create({})