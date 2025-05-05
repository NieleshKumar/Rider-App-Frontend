import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import {
    requestForegroundPermissionsAsync,
    watchPositionAsync,
    LocationAccuracy,
    requestBackgroundPermissionsAsync,
    getCurrentPositionAsync
  } from 'expo-location'

  import Geolocation from 'react-native-geolocation-service';

const TestingLocation = () => {

  let getLocation = async () => {

    return new Promise((resolve, reject) => { 
      
      Geolocation.getCurrentPosition(
        (position) => {
         resolve(position)
        },
        (error) => {
          // See error code charts below.
          reject(error)
          console.log(error.code, error.message);
        },
        { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
    );
     })
    }


    const checkLocation = async () => {
        const hasLocationPermission = await requestForegroundPermissionsAsync()
        console.log({hasLocationPermission})
      let ppp = await getLocation()
      console.log({jjj: ppp})
        
      }
    

    useEffect(() => {
        // checkLocation()
    },[])

  return (
    <View>
      <Text>TestingLocation</Text>
    </View>
  )
}

export default TestingLocation

const styles = StyleSheet.create({})