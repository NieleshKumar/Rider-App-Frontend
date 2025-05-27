/* eslint-disable react/display-name */
import React, { useCallback, useContext, useEffect, useRef, useState } from 'react'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { NavigationContainer, useNavigation } from '@react-navigation/native'
import { createStackNavigator } from '@react-navigation/stack'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import * as Notifications from 'expo-notifications'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Login from '../screens/Login/Login'
import Sidebar from '../components/Sidebar/Sidebar'
import Orders from '../screens/Orders/Orders'
import NewOrders from '../screens/NewOrders/NewOrders'
import OrderDetail from '../screens/OrderDetail/OrderDetail'
import Language from '../screens/Language/Language'
import Help from '../screens/Help/Help'
import HelpBrowser from '../screens/HelpBrowser/HelpBrowser'
import { UserProvider, useUserContext } from '../context/user'
import { screenOptions, tabOptions, tabIcon } from './screenOptions'
import { LeftButton } from '../components/Header/HeaderIcons/HeaderIcons'
import navigationService from './navigationService'
import LocationPermissions from '../screens/LocationPermissions/LocationPermissions'
import { useLocationContext } from '../context/location'
import Wallet from '../screens/Wallet/Wallet'
import Withdraw from '../screens/Withdraw/Withdraw'
import WalletHistory from '../screens/WalletHistory/WalletHistory'
import AvailableCash from '../screens/AvailableCash/AvailableCash'
import ChatScreen from '../screens/ChatWithCustomer/ChatScreen'
import { AuthContext } from '../context/auth'
import { SoundContextProvider } from '../context/sound'
import { gql, useApolloClient } from '@apollo/client'
import { riderOrders } from '../apollo/queries'
import IncomingOrder from '../screens/NewOrders/IncomingOrder/IncomingOrder'
import CustomNotifications from '../screens/Notifications/CustomNotifications'
import SignUp from '../screens/SignUp/SignUp'
import SignUp2 from '../screens/SignUp/SignUp2'
import SignUp3 from '../screens/SignUp/SignUp3'
import OtpVerify from '../screens/SignUp/OtpVerify'
import Testing from '../screens/Testing/Testing'
import { AppState, View } from 'react-native'
import CustomSnackbar from '../components/CustomSnackBar/CustomSnackBar'
import TestingFadeScreen from '../screens/Testing/TestingFadeScreen'
import TestingTimeline from '../screens/Testing/TestingTimeline'
import Timeline2 from '../screens/NewOrders/Timeline2'
import LiveOrders from '../screens/LiveOrders/LiveOrders'
import LiveOrderTimeline from '../components/Order/LiveOrderTimeline'
import TestingAuthentication from '../screens/Testing/TestingAuthentication'
// import CustomTimeLine from '../screens/NewOrders/OrderTimeLine/CustomTimeline'
import messaging from '@react-native-firebase/messaging'
import { displayIncomingOrderNotification, displayNotification, intializeForeGroundNotification, onDisplayNotification } from '../utilities/displayNotificationUtil'
import { orderConstants } from '../utilities/fakeData'
import PickUpDelayBox from '../components/CustomSnackBar/PickUpDelayBox'
import Account from '../screens/Account/Account'
import Report from '../screens/Account/Report'
import { ORDER_CANCELLED, ORDER_CHAT, ORDER_DELAY, ORDER_PREPARED, ORDER_STATUS, RIDER_DELAY, notificationRoutes } from '../utilities/constants'
import notifee, { AndroidImportance, AndroidCategory, EventType } from '@notifee/react-native';
import { useOrder } from '../components/Order/useOrder'
import RiderBreakDownBox from '../components/CustomSnackBar/RiderBreakDownBox'
import LiveOrderReport from '../components/Order/LiveOrderReport'
import { requestLocationPermission, startLocationTracking, stopLocationTracking } from '../utilities/utils'
import ChangePassword from '../screens/Account/ChangePassword'
import ForgotPassword from '../screens/Login/ForgotPassword'
import AlertBox from '../components/CustomSnackBar/AlertBox'
import OrderInfo from '../components/Order/OrderInfo'
import { useprofileContext } from '../context/profile'
import Toast from 'react-native-toast-message'
import OrderCancelledBox from '../components/CustomSnackBar/OrderCancelledBox'
import MoneyCreditedBox from '../components/CustomSnackBar/MoneyCreditedBox'
import ChatList from '../screens/ChatWithCustomer/ChatList'
import TestingLocation from '../screens/Testing/TestingLocation'
import { useAccountApi } from '../screens/Account/useAccountApi'
import InfoWebView from '../components/CustomSnackBar/InfoWebView'
import { updateBundle } from '../utilities/commonUtilities'


const Stack = createStackNavigator()
const Drawer = createDrawerNavigator()
const Tab = createBottomTabNavigator()

function MyTabs() {
  const navigation = useNavigation()
  return (
    <View style={{flex: 1}}>
    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => tabIcon(route)}
      tabBarOptions={tabOptions}>
      {/* <Tab.Screen
        name="Testing"
        component={TestingAuthentication}
        options={{ title: 'Testing' }}
      /> */}
      <Tab.Screen
        name="Home"
        component={NewOrders}
        options={{ title: 'Home', headerShown: false }}
      />
      <Tab.Screen
        name="MyOrders"
        component={Orders}
        options={{ title: 'My Orders', headerShown: false }}
      />
      <Tab.Screen
        name="Wallet"
        component={Wallet}
        options={{ title: 'Wallet', headerShown: false }}
      />
      <Tab.Screen
        name="Chat"
        component={ChatList}
        options={{ title: 'Chat', headerShown: false }}
      />
      <Tab.Screen
        name="Profile"
        component={NoDrawer}
        options={{ title: 'Profile', headerShown: false }}
        listeners={({ }) => ({
          tabPress: e => {
            e.preventDefault()
            navigation.openDrawer()
          }
        })}
      />
    </Tab.Navigator>
    <PickUpDelayBox />
    <MoneyCreditedBox />
    <OrderCancelledBox />
    <AlertBox/>
    <InfoWebView/>
    <RiderBreakDownBox />
    <CustomSnackbar />
    </View>
  )
}

function Auth() {
  return (
    <Stack.Navigator screenOptions={{headerShown: false}} initialRouteName='Login'>
      <Stack.Screen name="Testing" component={Testing} />
      <Stack.Screen name="LiveOrders" component={LiveOrders} />
      <Stack.Screen name="LiveOrderTimeline" component={LiveOrderTimeline} />
      <Stack.Screen name="SignUp" component={SignUp} />
      <Stack.Screen name="Login" component={Login} />
      <Stack.Screen name="SignUp2" component={SignUp2} />
      <Stack.Screen name="SignUp3" component={SignUp3} />
      <Stack.Screen name="OtpVerify" component={OtpVerify} />
      <Stack.Screen name="Home" component={MyTabs} />
      <Stack.Screen name="ForgotPassword" component={ForgotPassword} />
    </Stack.Navigator>
  )
}

function LocationStack() {
  return (
    <Stack.Navigator
      initialRouteName="Location"
      screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Location" component={LocationPermissions} />
    </Stack.Navigator>
  )
}

function Main() {
  const { locationPermission } = useLocationContext()
  const client = useApolloClient()
  const lastNotificationResponse = Notifications.useLastNotificationResponse()
  return locationPermission ? (
    <UserProvider>
      <SoundContextProvider>
        <Drawer.Navigator
          drawerType="slide"
          drawerPosition="right"
          drawerContent={props => <Sidebar {...props} />}>
          <Drawer.Screen name="noDrawer" component={NoDrawer} options={{ headerShown: false, swipeEnabled:true, drawerPosition: 'right', drawerType: 'slide' }} />
        </Drawer.Navigator>
      </SoundContextProvider>
    </UserProvider>
  ) : (
    <LocationStack />
  )
}
function NoDrawer() {
  return (
    <Stack.Navigator initialRouteName="Orders" screenOptions={ screenOptions()}>
      <Stack.Screen
        name="Orders"
        component={MyTabs}
        options={{
          headerLeft: () => <LeftButton />
        }}
      />
      <Stack.Screen name="TestingLocation" component={TestingLocation} />
      <Stack.Screen name="OrderDetail" component={OrderDetail} />
      <Stack.Screen name="OrderInfo" component={OrderInfo} />
      <Stack.Screen name="LiveOrders" component={LiveOrders} />
      <Stack.Screen name="LiveOrderTimeline" component={LiveOrderTimeline} />
      <Stack.Screen name="Withdraw" component={Withdraw} />
      <Stack.Screen name="WalletHistory" component={WalletHistory} />
      <Stack.Screen name="AvailableCash" component={AvailableCash} />
      <Stack.Screen name="ChatWithCustomer" component={ChatScreen} />
      <Stack.Screen name="ChatList" component={ChatList} />
      <Stack.Screen name="Help" component={Help} />
      <Stack.Screen name="Language" component={Language} />
      <Stack.Screen name="HelpBrowser" component={HelpBrowser} />
      <Stack.Screen name="IncomingOrder" component={IncomingOrder} />
      <Stack.Screen name="Account" component={Account} />
      <Stack.Screen name="Report" component={Report} />
      <Stack.Screen name="LiveOrderReport" component={LiveOrderReport} />
      <Stack.Screen name="CustomNotifications" component={CustomNotifications} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="SignUp2" component={SignUp2} />
      <Stack.Screen name="SignUp3" component={SignUp3} />
      <Stack.Screen name="OtpVerify" component={OtpVerify} />
    </Stack.Navigator>
  )
}

function AppContainer() {
  const { token , userData, setUserData} = useContext(AuthContext)
  const {
    delayedOrder,
    setDelayedOrder,
    delayedLoading,
    setDelayedLoading,
    chatMessages,
    setChatMessages,
    setCancelledOrder
  } = useOrder()

  const {
    userAlert,
    setUserAlert,
    setMoneyCredited
} = useprofileContext()

  const {dataAssigned, setDataAssigned, moneyCredited, online} = useUserContext() 

  const {updateUserLocation} = useAccountApi()

  const handleIncomingNotificationCallback = async (incomingData) => {
    const res = await AsyncStorage.setItem("orderNotification", JSON.stringify(incomingData?.data))
    await AsyncStorage.removeItem("incomingOrder")
    navigationService.navigate('IncomingOrder')
  }
  
  const handleIncomingMultiOrderNotificationCallback = async(incomingData) => {
    navigationService.navigate('IncomingOrder',incomingData)
  }

  const updateChat = async(incomingData) => {
    const orderId = incomingData?.data?._id;
  if (!orderId) return;

  const message = incomingData?.data?.messageData?.chatData;
  if (!message) return;

  setChatMessages(prevMessages => ({
    ...prevMessages,
    [orderId]: [...(prevMessages[orderId] || []), message]
  }));
  }

  const handleOrderPrepared = async (incomingData) => {
    let _id = incomingData?._id
    let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
    if(!storedDataAssigned?.length){return}
    storedDataAssigned = JSON.parse(storedDataAssigned)

    let order = storedDataAssigned?.riderOrders?.findIndex(item => item?._id === _id)
    if(order< 0){return}
    storedDataAssigned['riderOrders'][order] = {
      ...storedDataAssigned['riderOrders'][order],
      isPrepared: true,
      ...incomingData?.data
    }
    setDataAssigned(storedDataAssigned)
  }

  const handleOrderStatus = async (incomingData) => {
    let _id = incomingData?.orderId
    let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
    if(!storedDataAssigned?.length){return}
    storedDataAssigned = JSON.parse(storedDataAssigned)
    let order = storedDataAssigned?.riderOrders?.findIndex(item => item?._id === _id)
    if(order< 0){return}
    storedDataAssigned['riderOrders'][order]['orderData'] = {
      ...storedDataAssigned['riderOrders'][order]['orderData'],
      ...incomingData?.data
    }
    setDataAssigned(storedDataAssigned)
    let storedUserData = await AsyncStorage.getItem('dataProfile')
    if(!storedUserData?.length) return
    let tempUser = JSON.stringify(storedUserData)
    tempUser['chats'] = tempUser?.chats?.map(order =>
      order?._id === incomingData?.orderId ? { ...order, status: incomingData?.status } : order
    );
    setUserData(tempUser)
    await AsyncStorage.setItemAsync('dataProfile', JSON.stringify(tempUser)) 

  }


  const handleDelayedOrder = async (incomingData) => {
    let _id = incomingData?._id
    let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
    if(!storedDataAssigned?.length){return}
    storedDataAssigned = JSON.parse(storedDataAssigned)
    let order = storedDataAssigned?.riderOrders?.findIndex(item => item?._id === _id)
    setDelayedOrder(storedDataAssigned?.riderOrders?.[order])
  }
  

  useEffect(() => {
    // messaging().getToken().then(res => console.log(res))
    const unSubscribe = messaging().onMessage(async message => {
      let incomingData = JSON.parse(message?.data?.data ?? '{}')
      if (incomingData?.data?.type === orderConstants.INCOMINGORDER) {
        handleIncomingNotificationCallback(incomingData)
        // displayIncomingOrderNotification(incomingData, () => handleIncomingNotificationCallback(incomingData))
      } else if (incomingData?.type === orderConstants.MONEYCREDITED) {
        setMoneyCredited(incomingData?.data?.moneyCredited)
      } else if (incomingData?.type === ORDER_CHAT) {
        let data = JSON.parse(message?.data?.data ?? "{}")
        let newMessage = data?.data?.messageData?.chatData
        let orderId = data?.data?._id
        let messageCount = newMessage?.messageCount

        let savedChat = await AsyncStorage.getItem(`chat-${orderId}`)
        let messages = savedChat?.length ? JSON.parse(savedChat) : []
        // Insert the newMessage in the correct position

        for (let i = 0; i < messages?.length; i++) {
          if (newMessage?.messageCount < messages?.[i]?.messageCount) {
            messages.splice(i, 0, newMessage);
            break;
          }
        }

        // If the newMessage has the highest messageCount, add it at the end
        if (!messages?.includes(newMessage)) {
          messages?.push(newMessage);
        }
        await AsyncStorage.setItem(`chat-${orderId}`, JSON.stringify(messages ?? []))
        updateChat(incomingData)
        displayNotification(message)
      } else if (incomingData?.type === RIDER_DELAY) {
        handleDelayedOrder(incomingData)
      } else if (incomingData?.status === ORDER_CANCELLED) {
        let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
        if (!storedDataAssigned?.length) { return }
        storedDataAssigned = JSON.parse(storedDataAssigned)

        let order = storedDataAssigned?.riderOrders?.filter(item => item?._id === incomingData?.orderId)?.[0]
        setCancelledOrder(order)
        
      } else if (incomingData?.type === ORDER_STATUS) {
        handleOrderStatus(incomingData)
        
        if (incomingData?.status === ORDER_PREPARED) {
          setUserAlert({
            message: `${incomingData?.orderNumber} Order Prepared`, type: "success", title: "Alert", show: true,
            onPress: () => { handleOrderPrepared(incomingData) }
          })
          await AsyncStorage.removeItem('alert')
        }
      } else if (incomingData?.status === ORDER_PREPARED) {
        setUserAlert({
          message: `${incomingData?.orderNumber} Order Prepared`, type: "success", title: "Alert", show: true,
          onPress: () => { handleOrderPrepared(incomingData) }
        })
        await AsyncStorage.removeItem('alert')
      } else if (Object.keys(notificationRoutes).includes(incomingData?.data?.type)) {
        displayNotification(message)
      } else if (incomingData?.type === 'bundleUpdate') {
        let data = incomingData
        let bundelUrl = data?.data?.bundleUrl
        let version = data?.data?.version
        if (bundelUrl && version) {
          updateBundle(bundelUrl, version)
        }
      }
      else {

        onDisplayNotification(message)
      }
    })

    return unSubscribe
  }, [])

  let checkOrders = async () => {
    let storedOrders = await AsyncStorage.getItem('orderData')
    if(storedOrders?.length){
      try {
        storedOrders = JSON.parse(storedOrders) ?? []
        setPendingOrders(storedOrders)
      } catch (error) {
        
      }
    }
  }

  async function checkIntialNotification(nextAppState = 'active') {

    if (nextAppState !== 'active') {return}
    const initialNotification = await notifee.getInitialNotification();
    if (initialNotification) {
        if(initialNotification.notification.data.type === orderConstants.INCOMINGORDER){
           const res = await AsyncStorage.setItem("orderNotification", JSON.stringify(initialNotification?.notification?.data))
           await AsyncStorage.removeItem("incomingOrder")
          navigationService.navigate('IncomingOrder')
        }
    }else{
      let storedOrder =await AsyncStorage.getItem("incomingOrder")
      if(!storedOrder?.length) return
      const res = await AsyncStorage.setItem("orderNotification", storedOrder)
      await AsyncStorage.removeItem("incomingOrder")
          navigationService.navigate('IncomingOrder')
    }
     
  }

  useEffect(() => {
    requestLocationPermission()
    checkIntialNotification()
  },[])

  const handleAppStateChange = async (nextAppState) => {
    checkIntialNotification(nextAppState)
    if (nextAppState === 'active') {
      // setIsForeground(true);
      let storedData = await AsyncStorage.getItem('alert')
      if(storedData?.length){
        let incomingData = JSON.parse(storedData)
        if (incomingData?.data?.type === orderConstants.INCOMINGORDER) {
          handleIncomingNotificationCallback(incomingData)
          // displayIncomingOrderNotification(incomingData, () => handleIncomingNotificationCallback(incomingData))
        }else if(incomingData?.type === RIDER_DELAY){
          handleDelayedOrder(incomingData)
        }else if(incomingData?.data?.type === ORDER_CANCELLED){
          
          setUserAlert({
            message: `${incomingData?.data?.orderId} Order Cancelled`, type: "success", title: "Alert", show: true,
            onPress: () => {setDataAssigned({
              riderOrders: dataAssigned?.riderOrders?.filter(item => item?._id !== incomingData?.data?.orderId)
            })}
          })
          await AsyncStorage.removeItem('alert')
        }else if (incomingData?.type === ORDER_STATUS || incomingData?.data?.type === ORDER_STATUS) {
          handleOrderStatus(incomingData)
          
          if (incomingData?.status === ORDER_PREPARED) {
            setUserAlert({
              message: `${incomingData?.orderNumber} Order Prepared`, type: "success", title: "Alert", show: true,
              onPress: () => { handleOrderPrepared(incomingData) }
            })
            await AsyncStorage.removeItem('alert')
          }
        }
      }
      // Perform actions when app comes to foreground
      // console.log('App is in the foreground!');
    } else {
      // setIsForeground(false);
    }
  };


  useEffect(() => {
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, []);


  useEffect(() => {
    const checkRushHour = async () => {
      let storedNotifs = null
      for (const key of Object.keys(notificationRoutes))
        Object.keys(notificationRoutes).forEach(async key => {
          let storedNotif = await AsyncStorage.getItem(key)

          if (storedNotif?.length && storedNotifs === null) {
            navigation.navigate(notificationRoutes[key])
          }
        })
      if (!storedNotifs) return


    }
    // checkRushHour()
  }, [])


  useEffect(() => {
    online ? startLocationTracking(updateUserLocation) : stopLocationTracking()
  },[online])



  return (
    <SafeAreaProvider>
      <NavigationContainer
        ref={ref => {
          navigationService.setGlobalRef(ref)
        }}>
        {token && userData ? <Main /> : <Auth />}
        <Toast/>
      </NavigationContainer>
    </SafeAreaProvider>
  )
}
export default AppContainer
