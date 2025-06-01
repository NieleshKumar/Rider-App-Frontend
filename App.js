import React, { useState, useEffect } from 'react'
import {
  ActivityIndicator,
  View,
  StatusBar,
  StyleSheet,
  LogBox,
  PermissionsAndroid
} from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as Font from 'expo-font'
import { ApolloProvider } from '@apollo/client'
import FlashMessage from 'react-native-flash-message'
import * as Location from 'expo-location'
// import * as SplashScreen from 'expo-splash-screen'
import AppContainer from './src/routes/index'
// import i18n from './i18n'
import colors from './src/utilities/colors'
import setupApolloClient from './src/apollo/index'
import { ConfigurationProvider } from './src/context/configuration'
import { AuthContext } from './src/context/auth'
import { TabsContext } from './src/context/tabs'
import TextDefault from './src/components/Text/TextDefault/TextDefault'
import { LocationProvider } from './src/context/location'
import getEnvVars from './environment'
import moment from 'moment-timezone'
import messaging from '@react-native-firebase/messaging'
import { onDisplayNotification } from './src/utilities/displayNotificationUtil'
import notifee, { AndroidImportance, AndroidCategory } from '@notifee/react-native';
import { DEFAULT_USER_SIGNUP, tokenValidityTime } from './src/utilities/constants'
import { getToken, toast } from './src/utilities/commonUtilities'
import { OrderProvider } from './src/components/Order/useOrder'
import { ProfileProvider } from './src/context/profile'
import NetInfo from '@react-native-community/netinfo';
import NoInternet from './src/screens/NoInternet/NoInternet'
import { UserProvider } from './src/context/user'
import fonts from './src/utilities/fonts'
import DeviceInfo from 'react-native-device-info'
import i18n from './i18n'

moment.tz.setDefault('Asia/Karachi')
LogBox.ignoreLogs([
  'Warning: ...',
  'Sentry Logger ',
  'Constants.deviceYearClass',
  'Animated.event now requires a second argument for options'
]) // Ignore log notification by message
LogBox.ignoreAllLogs() // Ignore all log notifications

const client = setupApolloClient()

export default function App() {
  const [appIsReady, setAppIsReady] = useState(false)
  const [token, setToken] = useState(null)
  const [isUpdating, setIsUpdating] = useState(false)
  const [active, setActive] = useState('Wallet')
  const [userData, setUserData] = useState(null)
  const [isConnected, setConnected] = useState(true);
  const [signUpData, setSignUpData] = useState(DEFAULT_USER_SIGNUP)
   

  const refreshCallBack = async (userStored) => {
    setUserData(userStored)
    if (userStored?.authToken) setToken(userStored?.authToken)
    setAppIsReady(true)
    // await SplashScreen.hideAsync()
  }
  const initialiseApp = async () => {
    // await SplashScreen.preventAutoHideAsync()
    await i18n.initAsync()
    await Font.loadAsync({
      MuseoSans300: fonts.MuseoSans300,
      MuseoSans500: fonts.MuseoSans500,
      MuseoSans700: fonts.MuseoSans700
    })
    let storedToken = await AsyncStorage.getItem('rider-token')
    let userStored = await AsyncStorage.getItem('dataProfile')
    let storedLoginTime = await AsyncStorage.getItem('loginTime')
    
    if (!userStored || !storedLoginTime) {  logout(); return }
    userStored = JSON.parse(userStored)
    storedLoginTime = JSON.parse(storedLoginTime)?.loginTime
      refreshCallBack(userStored)
    // }
  }


  // useEffect(() => {
  //   AsyncStorage.setItem('dataProfile', JSON.stringify(userData))
  // },[userData])

  useEffect(() => {
		const unsubscribe = NetInfo.addEventListener((state) => {
			setConnected(state.isConnected);
      if(state.isConnected){
        initialiseApp()
      }
			
		});

		return () => {
			unsubscribe();
		};
	}, []); 

  useEffect(() => {
    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);
    // curVersion is optional if you don't provide it will automatically take from the app using react-native-device-info
   
  }, [])

  // useEffect(() => {
  //   // eslint-disable-next-line no-undef
  //   if (__DEV__) return
  //   ;(async() => {
  //     const { isAvailable } = await Updates.checkForUpdateAsync()
  //     if (isAvailable) {
  //       try {
  //         setIsUpdating(true)
  //         const { isNew } = await Updates.fetchUpdateAsync()
  //         if (isNew) {
  //           await Updates.reloadAsync()
  //         }
  //       } catch (error) {
  //         console.log('error while updating app', JSON.stringify(error))
  //       } finally {
  //         setIsUpdating(false)
  //       }
  //     }
  //   })()
  // }, [])

  const setTokenAsync = async token => {
    if(token?.length){
      await AsyncStorage.setItem('rider-token', token)
      // client.clearStore()
      setToken(token)
    }
  }

 

  const logout = async() => {
    if(userData?.available){
      toast('Cannot logout when ONLINE', 'error')
      return
    }
    try {
      // console.log('logout')
      await AsyncStorage.removeItem('rider-token')
      await AsyncStorage.removeItem('dataProfile')
      await AsyncStorage.clear()
      setToken(null)
      if (await Location.hasStartedLocationUpdatesAsync('RIDER_LOCATION')) {
        await Location.stopLocationUpdatesAsync('RIDER_LOCATION')
      }
    } catch (e) {
      console.log('Logout Error: ', e)
    }
    setAppIsReady(true)
    // await SplashScreen.hideAsync()
  }

  if (isUpdating) {
    return (
      <View
        style={[
          styles.flex,
          styles.mainContainer,
          { backgroundColor: colors.startColor }
        ]}>
        <TextDefault textColor={colors.white} bold>
          Please wait while app is updating
        </TextDefault>
        <ActivityIndicator size="large" color={colors.white} />
      </View>
    )
  }



  const authParams = {
    userData,
    token, 
    setTokenAsync, 
    logout,
    setUserData,
    signUpData,
    setSignUpData
  }
  // return <NoInternet/>
  if (appIsReady && isConnected) {
    return (
      <>
      <ApolloProvider client={client}>
        <StatusBar
          backgroundColor={colors.headerBackground}
          barStyle="dark-content"
        />
        <ConfigurationProvider>
          <AuthContext.Provider value={{ ...authParams }}>
            <LocationProvider>
              <ProfileProvider>
                <UserProvider>
              <OrderProvider>
                <TabsContext.Provider value={{ active, setActive }}>
                  <AppContainer />
                </TabsContext.Provider>
              </OrderProvider>
              </UserProvider>
              </ProfileProvider>
            </LocationProvider>
          </AuthContext.Provider>
        </ConfigurationProvider>
        <FlashMessage />
      </ApolloProvider>
      </>
    )
  }else if(!isConnected){
    return(<NoInternet />)
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={colors.spinnerColor} />
    </View>
  )
}

const styles = StyleSheet.create({
  flex: {
    flex: 1
  },
  mainContainer: {
    justifyContent: 'center',
    alignItems: 'center'
  }
})
