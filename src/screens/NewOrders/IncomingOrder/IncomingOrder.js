import { Dimensions, Pressable, StyleSheet, Text, View } from 'react-native'
import React, {useContext, useEffect, useState} from 'react'
import Countdown from './CountDown';
import SlideToConfirm from './SlideToConfirm';
import AsyncStorage from '@react-native-async-storage/async-storage';
import useOrderApi from '../useOrderApi'
import { fakeData, orderConstants } from '../../../utilities/fakeData';
import colors from '../../../utilities/colors';
import { useNavigation, useRoute } from '@react-navigation/native'
import { FlashMessage } from '../../../components/FlashMessage/FlashMessage';
import { useOrder } from '../../../components/Order/useOrder';
import generateNewLiveOrder from '../../../utilities/orderUtilities';
import { MULTI_ORDER, SINGLE_ORDER, rejectionInterval, rejectionLimit } from '../../../utilities/constants';
import { useUserContext } from '../../../context/user';
import { toast } from '../../../utilities/commonUtilities';
import { convertToRiderData } from '../../../utilities/orderConverter';
import { AuthContext } from '../../../context/auth';
import { scale } from '../../../utilities/scaling';
import { Button, Dialog, Icon } from 'react-native-elements';
import TextDefault from '../../../components/Text/TextDefault/TextDefault';
import useApiClient from '../../../utilities/ApiConstants';
// import SystemSetting from 'react-native-system-setting'
import { VolumeManager } from 'react-native-volume-manager';
import { Audio } from 'expo-av'
import sounds from '../../../utilities/sounds';

VolumeManager.showNativeVolumeUI({ enabled: true });

const fontColor = { color: 'white' }

const { width, height } = Dimensions.get('screen')

const IncomingOrder = () => {
    const navigation = useNavigation()
    const {ApiClient} = useApiClient()
    const route = useRoute()
    const {ongoingOrders, setOngoingOrders, setDataAssigned, dataAssigned, setAvailableOrders} = useUserContext()
    const { token , userData, setUserData, logout} = useContext(AuthContext)
    const {
        updatingOrderStatus,
        setUpdatingOrderStatus,
        currentRiderStatus,
        setCurrentRiderStatus,
        currentLiveOrderIndex, 
        setCurrentLiveOrderIndex
    } = useOrder()
    const [notificationData, setNotificationData] = useState(null)
    const [routeData, setRouteData] = useState(null)
    const [orderData, setOrderData] = useState(fakeData)
    const [loading, setLoading] = useState(false)
    const [showCancelDialog, setShowCancelDialog] = useState(false)
    const {acceptOrder, rejectOrder, acceptMultiOrder, rejectMultiOrder, noResponseOrder, getOrderInfo} = useOrderApi()
    const earnings =Number(
        (orderData?.billBreakDown?.riderShare ?? 0) +
        (orderData?.billBreakDown?.additionalRiderShare ?? 0))?.toFixed(2)
    const restaurantName = orderData?.restaurantId?.restaurantName
    const restaurantAddress = orderData?.restaurantId?.address
    const pickupDistance = orderData?.restaurantDistance ?? 0
    const deliveryDistance = orderData?.deliveryDistance ?? 0
    const distance = orderData?.billBreakDown?.distance ?? 0
    const [notifData, setNotifData] = useState(null)
    const [orderType, setOrderType] = useState(SINGLE_ORDER)
    const [sound, setSound] = useState(null)
    const [systemVolume, setSystemVolume] = useState(null)
    const removeNotification = async() => {
        let notification = await AsyncStorage.getItem('notification')
        notification = await AsyncStorage.getItem('orderNotification')
        let notifData = JSON.parse(notification)
        if(notifData){
            if(!notifData?.data){
                try {
                    
                    const resp = await ApiClient.get(`orders/orderInfo/${notifData?.id}`)
                    if(resp.status !==200){
                        toast('Something Went Wrong !!','error')
                        navigation.goBack()
                        return
                    }
                    notifData['data']=resp?.data?.order
                   
                    setNotificationData(notifData)
                    setOrderData(notifData?.data)
                    setRouteData(notifData?.data)
                    await AsyncStorage.removeItem('notification');
                    await AsyncStorage.removeItem('orderNotification');
                    playSound()
                } catch (error) {
                    console.log(error)
                }
            }else{
                setNotificationData(notifData)
                setOrderData(notifData?.data)
                setRouteData(notifData?.data)
                await AsyncStorage.removeItem('notification');
                await AsyncStorage.removeItem('orderNotification');
            }
        }
        
    }

    const rejectionsAvailable = () => {
        const rejections = userData?.rejections
        const now = Date.now();
        const twentyFourHoursAgo = now - (24 * 60 * 60 * 1000);
        
        return rejections?.filter(rejection => rejection?.time >= twentyFourHoursAgo)?.length;
    }
    

    const slideConfirmed = () => {
        stopSound()
        setLoading(true)
       
            acceptOrder(orderData).then(res => {
                if (res) {
                    let tempAssigned = {...dataAssigned}
                    const riderOrderData = convertToRiderData([orderData])
                    tempAssigned.riderOrders = [...tempAssigned.riderOrders, ...riderOrderData]
                    tempAssigned.orderRoute = orderData?.orderRoute
                    tempAssigned.isRiderAssigned = true,
                        tempAssigned.orderStatus = orderConstants.ASSIGNED,

                        setDataAssigned(tempAssigned)
                    let tempUser = { ...userData }
                    let tempChats = userData?.chats ?? []
                    let newChat = { _id: orderData?._id, orderId: orderData?.orderId, time: orderData?.orderId }
                    tempUser = { ...userData, chats: [newChat, ...tempChats] }
                    setUserData(tempUser)
                    AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
                    setAvailableOrders([])
                    toast("Order assigned successfully", 'success')
                    // setOngoingOrders(generateNewLiveOrder(ongoingOrders, routeData?.distances?.pattern ?? [], orderData))
                    navigation.goBack()
                    setLoading(false)
                } else {
                    // FlashMessage({ Message: "Failed to assign order" })
                    toast("Failed to assign order", 'error')
                    setLoading(false)
                    navigation.goBack()
                }
            })
    } 


  
    useEffect(() => {
        const notifData = route.params?.data
        // const notifData = {}
        const incomingOrderType = notifData?.type
        if(incomingOrderType === MULTI_ORDER){
            setOrderType(MULTI_ORDER)
            setNotifData(notifData)
        }
        removeNotification()
    }, [])

    const handleRejectOrder = () => {
        stopSound()
        setShowCancelDialog(false)
        orderType === MULTI_ORDER ?
        rejectMultiOrder(notifData?.orderData, notifData?.id) :
        rejectOrder({orderData})
    }

    const noResponse = () => {
        // noResponseOrder({orderData, orderType})
        stopSound()
        rejectOrder({orderData, type:'noResponse'} )
    }

    const canReject = rejectionLimit - (rejectionsAvailable() ?? 0)

    const CancelConfirmation = () => {
        return (
          <Dialog
            overlayStyle={{
              borderRadius: scale(20)
            }}
            style={{
              // width: '60%',
              // height: '50%',
              borderRadius: scale(10)
    
            }}>
                <View style={{
                        backgroundColor: colors.primary,
                        width: scale(220),
                        height: scale(100),
                        marginTop: (-60),
                        borderRadius: scale(30),
                        justifyContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        flexDirection: 'row'
                    }}>
                        <TextDefault H1 bolder style={{alignItems: 'center'}}>
                            { "Alert"} 
                        </TextDefault>
                        <Icon type='ionicon' name={'alert-circle'} size={scale(40)}/>

                    </View>
            <View style={{  justifyContent: 'center', alignItems: 'center' }}>
              <TextDefault H2 bolder style={{
                // marginLeft: scale(40),
                // marginTop: scale(10),
                marginBottom: scale(15)
              }}>{"Are you sure?"}</TextDefault>
              <TextDefault H4 bolder style={{
                // marginLeft: scale(40),
                // marginTop: scale(10),
                marginBottom: scale(15)
              }}>{"Do you want to cancel?"}</TextDefault>
             
              <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>
    
              <Button title={'No'} 
                onPress={() => setShowCancelDialog(false)}
                buttonStyle={{
                  borderRadius: scale(10),
                  backgroundColor: colors.primary,
                  height: scale(50),
                  width: scale(70),
                  marginRight: scale(15)
                }}
                style={{
                  borderRadius: scale(20)
                }} />
              <Button title={'Yes'} 
                onPress={handleRejectOrder}
                buttonStyle={{
                  borderRadius: scale(10),
                  backgroundColor: 'red',
                  height: scale(50),
                  width: scale(70),
                  marginLeft: scale(15)
                }}
                style={{
                  borderRadius: scale(20)
                }} />
              </View>
            </View>
    
          </Dialog>
        )
      }

      const playSound = async () => {
        await stopSound()
        const { sound } = await Audio.Sound.createAsync(
          sounds.incoming_order
        )
        const sysVolume = (await VolumeManager.getVolume()).volume
        setSystemVolume(sysVolume)
        await VolumeManager.setVolume(1.0);

        await sound.setIsLoopingAsync(true)
        await Audio.setAudioModeAsync({
          allowsRecordingIOS: false,
          staysActiveInBackground: true,
          interruptionModeIOS: (Audio.INTERRUPTION_MODE_IOS_DUCK_OTHERS = 2),
          playsInSilentModeIOS: true,
          shouldDuckAndroid: true,
          interruptionModeAndroid: (Audio.INTERRUPTION_MODE_ANDROID_DUCK_OTHERS = 2),
          playThroughEarpieceAndroid: false
        })
        await sound.playAsync()
        setSound(sound)
      }
      const stopSound = async () => {
        if(systemVolume !== null){
            await VolumeManager.setVolume(systemVolume);

        }
        await sound?.unloadAsync()
        return
      }


      useEffect(() => {
        if (systemVolume === null) {
            VolumeManager.getVolume().then(res => {
                setSystemVolume(res.volume)
            }
            )
        }
    }, [])

    
    return (
        <View style={styles.container}>
            {showCancelDialog ? <CancelConfirmation /> : null}
            {canReject  > 0 ? <Pressable
            onPress={() => setShowCancelDialog(true)}
            style={styles.rejectBtn}>
                <Text style={styles.normal}>X Reject</Text>
                <Text style={styles.normal2}>{`(${canReject} left)`}</Text>
            </Pressable> : null}
            <Text
                style={styles.bold1}>
                New Order!
            </Text>
                <Countdown distance={Number(distance)?.toFixed(2)} price={earnings} noResponse={noResponse}/>
            {/* <View style={styles.table}>
            <Text style={styles.normal}>Expected earning : Rs.{earnings}</Text>
            <View style={styles.tableBottom}>
            <Text
                style={{...styles.normal, flex:0.5, alignSelf: 'center', textAlign: 'center'}}>
                pick up: {pickupDistance}km
            </Text>
            <View style={{...styles.separator}} />
            <Text
                style={{...styles.normal, flex: 0.5, textAlign: 'center'}}>
                Drop: {deliveryDistance}km
            </Text>
            </View>
            </View> */}
            <View style={styles.addressTable}>
            <Text
                style={styles.normal}>
                Pick up from:
            </Text>
            <View style={{marginVertical: scale(10)}}/>
            <Text
                style={styles.bold2}
            >{restaurantName}</Text>
            <View style={{marginVertical: scale(10)}}/>
            <Text
                style={styles.normal}
                numberOfLines={3}
                ellipsizeMode='tail'
                >
                {restaurantAddress}
            </Text>
            <View style={{marginVertical: scale(10)}}/>
                </View>
                {/* <SwipeButton onToggle={() => {}} /> */}
                {/* <SlideToConfirm ></SlideToConfirm> */}
                <View style={{
                    marginVertical: 20
                }}>
                <SlideToConfirm 
                    sliderStyle={{
                        width: Dimensions.get('screen').width * 0.95,
                        borderRadius: 50,
                        paddingHorizontal: 20
                        
                    
                    }}
                    loading={loading}
                    onSlideConfirmed={slideConfirmed}
                    confirmedTipText={'Accepted'}
                    unconfimredTipText={'Slide to accept'}
                    unconfirmedTipTextStyle={{
                        color: 'white',
                        fontSize: 25
                    }}
                    confirmedTipTextStyle={{
                        color: 'white',
                        fontSize: 25
                    }}
                />
                </View>
                {/* <SlideUtil2 /> */}
        </View>
    )
}

export default IncomingOrder

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'black',
        flex: 1,
        // height: 500,
        justifyContent: 'center',
        alignItems: 'center'
    },
    bold1: {
        ...fontColor,
        fontSize: 30,
        marginVertical: '5%'

    },
    bold2: {
        ...fontColor,
        fontSize: 20,
        fontWeight: '600'
    },
    normal: {
        ...fontColor,
        fontSize: 20
    },
    normal2: {
        ...fontColor,
        fontSize: 15
    },
    tableBottom: {
        flexDirection: 'row',
        borderTopColor: 'white',
        borderWidth: 2,
        width: '105%',
        marginTop: '5%'
        
    },
    separator: {
        width: 1,
        height: '150%',
        backgroundColor: 'white', // Set the color of the separator line
      },
      table: {
        borderWidth: 2,
        borderColor: 'white',
        width: '90%',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2%'
      },
      addressTable: {
        borderWidth: 2,
        borderColor: 'white',
        width: '90%',
        marginTop: '10%',
        borderRadius: 5,
        padding: 10
      },
      rejectBtn: {
        position: 'absolute',
        top: '10%',
        right: '2%',
        // height: '5%',
        backgroundColor: 'red',
        padding: '2%',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
        zIndex: 100
      }
})