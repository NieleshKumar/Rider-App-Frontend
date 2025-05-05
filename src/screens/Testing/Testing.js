import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import BackgroundService from 'react-native-background-actions';
import AsyncStorage from '@react-native-async-storage/async-storage';

const sleep = (time) => new Promise((resolve) => setTimeout(() => resolve(), time));


const LOCATION_TRACKING = 'location-tracking';

var l1;
var l2;

const haversineDistance = (coord1, coord2) => {
    const toRad = (angle) => (angle * Math.PI) / 180;

    const R = 6371e3; // Earth's radius in meters

    const lat1 = toRad(coord1.latitude);
    const lat2 = toRad(coord2.latitude);
    const deltaLat = toRad(coord2.latitude - coord1.latitude);
    const deltaLon = toRad(coord2.longitude - coord1.longitude);

    const a =
        Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
        Math.cos(lat1) * Math.cos(lat2) *
        Math.sin(deltaLon / 2) * Math.sin(deltaLon / 2);

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    const distance = R * c;

    return distance;
};

function UserLocation() {

    const [locationStarted, setLocationStarted] = React.useState(false);
    const [bgStarted, setBgStarted] = React.useState(false);

    const startLocationTracking = async () => {
        await Location.startLocationUpdatesAsync(LOCATION_TRACKING, {
            accuracy: Location.Accuracy.Highest,
            timeInterval: 1000,
            distanceInterval: 0,
        });
        const hasStarted = await Location.hasStartedLocationUpdatesAsync(
            LOCATION_TRACKING
        );
        setLocationStarted(hasStarted);
        console.log('tracking started?', hasStarted);
    };

    React.useEffect(() => {
        const config = async () => {
            let resf = await Location.requestForegroundPermissionsAsync();
            let resb = await Location.requestBackgroundPermissionsAsync();
            if (resf.status != 'granted' && resb.status !== 'granted') {
                console.log('Permission to access location was denied');
            } else {
                console.log('Permission to access location granted');
            }
        };

        config();
    }, []);

    const startLocation = () => {
      
        startLocationTracking();
    }

    const stopLocation = () => {
        setLocationStarted(false);
        TaskManager.isTaskRegisteredAsync(LOCATION_TRACKING)
            .then((tracking) => {
                if (tracking) {
                    Location.stopLocationUpdatesAsync(LOCATION_TRACKING);
                }
            })
    }

    const startBackground = async() => {
        const veryIntensiveTask = async (taskDataArguments) => {
            // Example of an infinite loop task
            const { delay } = taskDataArguments;
            await new Promise( async (resolve) => {
                for (let i = 0; BackgroundService.isRunning(); i++) {
                    // console.log(i);
                    await sleep(delay);
                }
            });
        };
        
        const options = {
            taskName: 'Example',
            taskTitle: 'Background Location tracking!!',
            taskDesc: 'You are Online and location is tracked',
            taskIcon: {
                name: 'ic_launcher',
                type: 'mipmap',
            },
            color: '#ff00ff',
            linkingURI: 'yourSchemeHere://chat/jane', // See Deep Linking for more info
            parameters: {
                delay: 10000,
            },
        };
        await BackgroundService.start(veryIntensiveTask, options);
        await BackgroundService.updateNotification({taskDesc: 'You are Online and location is tracked'}); // Only Android, iOS will ignore this call
        setBgStarted(true)

    }
    const stopBackground = async () => {
        await BackgroundService.stop();
        setBgStarted(false)
    }

    return (
        <View>
              
          {bgStarted ?
              <TouchableOpacity onPress={stopBackground}>
                  <Text style={styles.btnText}>Stop Bg</Text>
              </TouchableOpacity>
              :
              <TouchableOpacity onPress={startBackground}>
                  <Text style={styles.btnText}>Start Bg</Text>
              </TouchableOpacity>
          }
          {locationStarted ?
              <TouchableOpacity onPress={stopLocation}>
                  <Text style={styles.btnText}>Stop Tracking</Text>
              </TouchableOpacity>
              :
              <TouchableOpacity onPress={startLocation}>
                  <Text style={styles.btnText}>Start Tracking</Text>
              </TouchableOpacity>
          }
        </View>
    );
}

const styles = StyleSheet.create({
    btnText: {
        fontSize: 20,
        backgroundColor: 'green',
        color: 'white',
        paddingHorizontal: 30,
        paddingVertical: 10,
        borderRadius: 5,
        marginTop: 10,
    },
});

TaskManager.defineTask(LOCATION_TRACKING, async ({ data, error }) => {
    if (error) {
        console.log('LOCATION_TRACKING task ERROR:', error);
        return;
    }
    if (data) {
        const { locations } = data;
        let lat = locations[0].coords.latitude;
        let long = locations[0].coords.longitude;

        let storedLocation = await AsyncStorage.getItem('storedLocation')
        storedLocation = storedLocation?.length ?  JSON.parse(storedLocation) :  { latitude: 0, longitude: 0 }

        

        l1 = lat;
        l2 = long;

        let currentLocation = { latitude: lat, longitude: long }

        const distance = haversineDistance(storedLocation, currentLocation)

        if(distance > 10){
            console.log('location changed', currentLocation)
            await AsyncStorage.setItem('storedLocation',JSON.stringify(currentLocation))
        }else{
            // console.log('no change')
        }


        // await AsyncStorage.setItem('storedkk',JSON.stringify({a:1}))
        // console.log(
        //     `${new Date(Date.now()).toLocaleString()}: ${lat},${long}`
        // );
    }
});

export default UserLocation;