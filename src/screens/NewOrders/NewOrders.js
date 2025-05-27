import { View, FlatList, Dimensions, Button, TouchableOpacity, ActivityIndicator, AppState, Image } from 'react-native'
import React, { useContext, useState, useEffect, useRef } from 'react'
import ScreenBackground from '../../components/ScreenBackground/ScreenBackground'
import styles from './style'
import Tabs from '../../components/Tabs/Tabs'
import Order from '../../components/Order/Order'
import { TabsContext } from '../../context/tabs'
import { useFocusEffect } from '@react-navigation/native'
import ConfigurationContext from '../../context/configuration'
import UserContext, { useUserContext } from '../../context/user'
import Spinner from '../../components/Spinner/Spinner'
import TextError from '../../components/Text/TextError/TextError'
import LottieView from 'lottie-react-native'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import colors from '../../utilities/colors'
import { NetworkStatus } from '@apollo/client'
import AsyncStorage from '@react-native-async-storage/async-storage'
import Styles from '../../components/Order/style'
import BlinkingText from '../../components/CustomSnackBar/BlinkingText'
import { fakeLiveOrder, orderConstants } from '../../utilities/fakeData'
import { useOrder } from '../../components/Order/useOrder'
import notifee from '@notifee/react-native';
import { ORDER_CANCELLED, ORDER_CHAT, ORDER_DELAY, ORDER_PREPARED, notificationRoutes, rupeeSymbol } from '../../utilities/constants'
import { scale } from '../../utilities/scaling'
import { useprofileContext } from '../../context/profile'
import { AuthContext } from '../../context/auth'
import { Icon } from 'react-native-elements'
import useLoginApi from '../Login/useLoginApi'
import messaging from '@react-native-firebase/messaging'
import images from '../../utilities/images'
// import useOrder from '../../components/Order/useOrder'
const { height, width } = Dimensions.get('window')
const NewOrders = ({ navigation }) => {
  const { setActive } = useContext(TabsContext)
  const configuration = useContext(ConfigurationContext)
  const {userData} = useContext(AuthContext)
  const {refreshRiderData} = useLoginApi()
  const {
    loadingAssigned,
    errorAssigned,
    assignedOrders,
    refetchAssigned,
    networkStatusAssigned,
    dataAssigned,
    searchOrders,
    availableOrders,
    myOrdersLength,
    ongoingOrders,
    setOngoingOrders,
    setDataAssigned
  } = useUserContext()
  const {
    setCurrentLiveOrderIndex,
    delayedOrder,
    setDelayedOrder,
    delayedLoading,
    setDelayedLoading,
    setCancelledOrder
} = useOrder()
  const [orders, setOrders] = useState([])
  const [refreshing, setRefreshing] = useState(false)
  const {
    userAlert,
    setUserAlert,
    setMoneyCredited,
    setShowBlockedInfo
} = useprofileContext()
  const [cancelledOrderId, setCancelledOrderId] = useState(null)

  if (userData?.newUser) {
    navigation.replace('SignUp2')
  }

  useFocusEffect(() => {
    setActive('NewOrders')
  })

  const getRiderData = async () => {
    setRefreshing(true)
    refreshRiderData().then(() => {
      setRefreshing(false)
    }
    ).catch(() => {
      setRefreshing(false)
    })
  }

  const handleIncomingNotificationCallback = async (incomingData) => {
    const res = await AsyncStorage.setItem("orderNotification", JSON.stringify(incomingData))
    navigation.navigate('IncomingOrder')
  }
  
  const handleIncomingMultiOrderNotificationCallback = async(incomingData) => {
    if(!incomingData){
      return
    }
    navigation.navigate('IncomingOrder',incomingData)
  }

  const handleCancelledNotification = async (incomingData) => {
    let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
    let dataAssigned = JSON.parse(storedDataAssigned)
    await AsyncStorage.removeItem('notification')
    if (!dataAssigned?.riderOrders?.length) {
      return
    }


    let order = dataAssigned?.riderOrders?.filter(item => item?._id === incomingData?.orderId)?.[0]
    setCancelledOrder(order)
  }

  const handleOrderPrepared = async (_id) => {
    await AsyncStorage.removeItem('notification')
    let storedDataAssigned = await AsyncStorage.getItem('dataAssigned')
    if(!storedDataAssigned?.length){return}
    storedDataAssigned = JSON.parse(storedDataAssigned)
    await AsyncStorage.removeItem('notification')
    let order = storedDataAssigned?.riderOrders?.findIndex(item => item?._id === _id)
    if(order< 0){return}
    storedDataAssigned['riderOrders'][order]['isPrepared'] = true
    setDataAssigned(storedDataAssigned)
  }


  const checkNotification = async () => {

    const storedNotification = await AsyncStorage.getItem('notification')
    let incomingData = {}
    if (!storedNotification) {
      const initialNotification = await notifee.getInitialNotification();
      if (initialNotification) {
        incomingData = initialNotification?.notification?.data
        if (incomingData?.type === orderConstants.INCOMINGORDER) {
          handleIncomingNotificationCallback(incomingData)
        } else if (incomingData?.data?.type === ORDER_DELAY) {
          setDelayedOrder(incomingData?.data)
        } else if (incomingData?.status === ORDER_CANCELLED) {
          handleCancelledNotification(incomingData)
        } else if (incomingData?.type === orderConstants.MONEYCREDITED) {
          setMoneyCredited(incomingData?.data?.moneyCredited)
        } else if (incomingData?.status === ORDER_PREPARED) {
          setUserAlert({
            message: `${incomingData?.orderNumber} Order Prepared`, type: "success", title: "Alert", show: true,
            onPress : () => {handleOrderPrepared(incomingData?._id)}
          })
          await AsyncStorage.removeItem('notification')
        } else if (Object.keys(notificationRoutes).includes(incomingData?.data?.type)) {
          // displayNotification(message)
        } else if(initialNotification?.type === ORDER_CHAT){
          await AsyncStorage.removeItem('notification')
          navigation.navigate('ChatWithCustomer',{id: initialNotification?.orderId})
        }else {
          // handleIncomingMultiOrderNotificationCallback(incomingData)
        }
      }

    }
    else if (storedNotification) {
      const message = JSON.parse(storedNotification)
      incomingData = JSON.parse(message?.data?.data ?? '{}')
      if (incomingData?.type === orderConstants.INCOMINGORDER) {
        handleIncomingNotificationCallback(incomingData)
      } else if (incomingData?.data?.type === ORDER_DELAY) {
        setDelayedOrder(incomingData?.data)
      } else if (incomingData?.status === ORDER_CANCELLED) {
        handleCancelledNotification(incomingData)
      } else if (incomingData?.type === orderConstants.MONEYCREDITED) {
        setMoneyCredited(incomingData?.data?.moneyCredited)
      } else if (incomingData?.status === ORDER_PREPARED) {
        setUserAlert({
          message: `${incomingData?.orderNumber} Order Prepared`, type: "success", title: "Alert", show: true,
          onPress : () => {handleOrderPrepared(incomingData?._id)}
        })
        await AsyncStorage.removeItem('notification')
      } else if (Object.keys(notificationRoutes).includes(incomingData?.data?.type)) {
        // displayNotification(message)
      } else if(incomingData?.type === ORDER_CHAT){
        await AsyncStorage.removeItem('notification')
        navigation.navigate('ChatWithCustomer',{id: incomingData?.orderId})
      }else {
        // handleIncomingMultiOrderNotificationCallback(incomingData)
      }
    }
  }

  useEffect(() => {
    checkNotification()
  },[])

  const appState = useRef(AppState.currentState);
  const [appStateVisible, setAppStateVisible] = useState(appState.current);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', nextAppState => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        checkNotification()
      }

      appState.current = nextAppState;
      setAppStateVisible(appState.current);
    });

    return () => {
      subscription.remove();
    };
  }, []);

  // const checkOngoingOrders = async () => {
  //   let storedOrder = await AsyncStorage.getItem('ongoingOrder')
  //   // await AsyncStorage.removeItem('ongoingOrder')
  //   if(!storedOrder?.length) {return}
  //   storedOrder = JSON.parse(storedOrder)
  //   setOngoingOrders(storedOrder)
  //   let index = -1
  //   for(let i=0 ; i < storedOrder?.length; i++){
  //     if(storedOrder[i]?.details?.completed === false){
  //       index = i
  //       break
  //     }
  //   }
  //   setCurrentLiveOrderIndex(index)
  // }
  // useEffect(() => {
  //   checkOngoingOrders()
  // },[])



  // useEffect(() => {
  //   const kk = async() => {
  //     await AsyncStorage.setItem('ongoingOrder', JSON.stringify(fakeLiveOrder))
  //   }
  //   kk()
  // },[])

  useEffect(() => {
    if (assignedOrders) {
      setOrders(
        assignedOrders
        .filter(
          o => o.orderStatus === 'ACCEPTED'  && !o.isPickedUp
        )
      )
    }
  }, [assignedOrders, dataAssigned])

  return (
    <ScreenBackground>
      <View style={styles.innerContainer}>
        <View>
         {!userData?.hasBlocker  ? <Tabs navigation={navigation} /> : null}
        </View>
        {/* <Button title='notif' onPress={() => displayNotification(fakeORderNotif)} /> */}
        
        {loadingAssigned && (
          <View style={styles.margin500}>
            <Spinner />
          </View>
        )}
       
        {ongoingOrders?.length ? <View style={{
          width: '80%',
          height: '10%'
        }}>
          <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => userData?.hasBlocker ? setShowBlockedInfo(true): navigation.navigate('LiveOrders')}
                  style={[Styles.row, Styles.btn, {paddingHorizontal: 10, backgroundColor: userData?.hasBlocker ? colors.textErrorColor : colors.fire}]}>
                  <TextDefault
                    bolder
                    H5
                    textColor={ colors.white }>
                    {!loadingAssigned ? <BlinkingText 
                    blink={!userData?.hasBlocker}
                      component={
                        
                        <TextDefault H3 bolder style={{color: 'white'}}>
                         {userData?.hasBlocker ? "Show block Info" :  "Live orders"}
                          </TextDefault>
                        
                      }
                    /> : null}
                    {loadingAssigned ? <ActivityIndicator color={'white'}/> : null}
                  </TextDefault>
                </TouchableOpacity>
                {userData?.hasBlocker ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => getRiderData()}
                  style={[Styles.row, Styles.btn, {paddingHorizontal: 10, backgroundColor: colors.primary, width: '70%', height: '70%', alignSelf: 'center'}]}>
                  <TextDefault
                    bolder
                    H5
                    textColor={ colors.white }>
                    {!loadingAssigned ?
                    <View style={{alignItems: 'center', flexDirection: 'row', display: 'flex'}}>

                       {refreshing ? <Spinner spinnerColor={colors.white}/> : <Icon name='refresh' type='material' color='white' size={30} />}
                    <TextDefault H3 bolder style={{color: 'white'}}>
                     Refresh
                      </TextDefault>
                    
                    </View>
                      
                     : null}
                    {loadingAssigned ? <ActivityIndicator color={'white'}/> : null}
                  </TextDefault>
                </TouchableOpacity> : null}
        </View> : 
       
        <FlatList
       
          ListEmptyComponent={() => {
            return (
              <View
                style={{
                  minHeight:
                    height > scale(670)
                      ? height - height * 0.5
                      : height - height * 0.6,
                  justifyContent: 'center',
                  alignItems: 'center',
                  marginTop: scale(-20),
                  // backgroundColor:'red'
                }}>
                <Image
                  style={{
                    width: scale(200),
                    height: scale(200),
                    marginTop: scale(-20),
                  }}
                  source={images.loader}
                // autoPlay
                // loop
                />
                {/* <Button title='Search orders' onPress={searchOrders}/> */}
               {!availableOrders?.length ? <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={searchOrders}
                  style={[Styles.row, Styles.btn, {paddingHorizontal: 10, backgroundColor: colors.fire} ]}>
                  <TextDefault
                    bolder
                    H5
                    textColor={ colors.white }>
                    {!loadingAssigned ? 'Search Orders Near me' : 'Searching'}
                    {loadingAssigned ? <ActivityIndicator color={'white'}/> : null}
                  </TextDefault>
                </TouchableOpacity> : null}
                <TextDefault bold center H3 textColor={colors.fontSecondColor} onPress={() => {}}>
                  No new orders yet!
                </TextDefault>
              </View>
            )
          }}
          style={[styles.ordersContainer]}
          keyExtractor={item => item._id}
          data={availableOrders}
          showsVerticalScrollIndicator={false}
          refreshing={networkStatusAssigned === NetworkStatus.loading}
          onRefresh={refetchAssigned}
          renderItem={({ item, index }) => (
            <Order
              order={item}
              key={item._id}
              orderIndex={index}
              id={item._id}
              orderAmount={`${rupeeSymbol}${item.orderAmount}`}
              lastItem={index === availableOrders?.length - 1}
              orderType='available'
            />
          )}
        />}
      </View>
    </ScreenBackground>
  )
}

export default NewOrders
