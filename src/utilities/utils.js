import moment from 'moment'
import { MAX_TIME } from './constants'
import * as Location from 'expo-location';
import { PermissionsAndroid } from 'react-native';
import Geolocation from 'react-native-geolocation-service';
import { toast } from './commonUtilities';
import * as TaskManager from "expo-task-manager";

const LOCATION_TASK_NAME = "background-location-task-new";
let locationCallback = null

export const getRemainingAcceptingTime = acceptedAt =>
  moment(acceptedAt).add(MAX_TIME, 'seconds').diff(new Date(), 'seconds')


export const getLocation = async() => {
  const { status } = await Location.getForegroundPermissionsAsync()
    if (status === 'granted') {
    // setLocationPermission(true)
    const location = await Location.getCurrentPositionAsync()
    return [location.coords.longitude, location.coords.latitude]
  }
  else{
    return [0,0]
  }
}


export const getGeoLocation = () => {
  return new Promise((resolve, reject) => { 
      
    Geolocation.getCurrentPosition(
      (position) => {
       
        let location = [
          position.coords.longitude,
          position.coords.latitude
        ]
        
       resolve(location)
      },
      (error) => {
        // See error code charts below.
        reject(error)
        toast(error.message,'error');
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 10000 }
  );
   })
}


export async function requestLocationPermission() 
{
  try {
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        'title': 'Fudeaze Rider',
        'message': ' App requres access to your location '
      }
    )
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
    //   console.log("You can use the location")
    //   alert("You can use the location");
    } else {
    //   console.log("location permission denied")
    //   alert("Location perm");
    }
  } catch (err) {
    console.warn(err)
  }
}


TaskManager.defineTask(LOCATION_TASK_NAME, async ({ data, error }) => {
  if (error) {
    console.error("Background task error:", error);
    return;
  }
  if (data) {
    const { locations } = data;

    if(locationCallback){

      await locationCallback(locations)
    }
   
  }
});

const requestPermissions = async () => {
  let { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== "granted") {
    toast("Permission denied", "You need to allow location access.", 'error');
    return false;
  }

  if (Platform.OS === "android") {
    let backgroundStatus = await Location.requestBackgroundPermissionsAsync();
    if (backgroundStatus.status !== "granted") {
      toast("Permission denied", "Background location permission is required.", 'error');
      return false;
    }
  }

  return true;
};


const checkIfLocationTracking = async () => {
  const isStarted = await Location.hasStartedLocationUpdatesAsync(LOCATION_TASK_NAME,{
      accuracy: Location.Accuracy.Highest,
      timeInterval: 1000,
      distanceInterval: 300,
  });
  return isStarted
};

export const startLocationTracking = async (callback) => {
  let isTracking = await checkIfLocationTracking()

  if(!isTracking && callback) {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;
    locationCallback = callback
    await Location.startLocationUpdatesAsync(LOCATION_TASK_NAME, {
      accuracy: Location.Accuracy.High,
      timeInterval: 5000, // Update every 5 seconds
      distanceInterval: 10, // Update every 10 meters
      pausesUpdatesAutomatically: false,
      foregroundService: {
        notificationTitle: "Location Tracking",
        notificationBody: "Your location is being tracked in the background to assign orders",
      },
    });
    // toast("Tracking Started", "Your location is being tracked.");
  }
  return true
}

export const stopLocationTracking = async() => {
  let isTracking = await checkIfLocationTracking()

  if(isTracking) {

    await Location.stopLocationUpdatesAsync(LOCATION_TASK_NAME);
      // toast("Tracking Stopped", "Your location tracking has been stopped.");
  }
    return true
}

export const base64Text = `data:image/*;base64,`
export const getbase64Image = (image) => `${base64Text}${image}`?.replace(/'/g, '')

export function formatTimestamp(timestamp) {
  const date = new Date(timestamp);
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  const formattedDate = date.toLocaleDateString('en-GB', options).replace(',', '');
  const formattedTime = date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });

  return `${formattedDate}, ${formattedTime}`;
}
