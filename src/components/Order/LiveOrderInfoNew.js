import { ActivityIndicator, Dimensions, Image, ImageBackground, Platform, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import Styles from './style'
import colors from '../../utilities/colors'
import SlideToConfirm from '../../screens/NewOrders/IncomingOrder/SlideToConfirm'
import { useNavigation } from '@react-navigation/native'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import {useOrder} from './useOrder'
import { fakeLiveOrder, orderConstants } from '../../utilities/fakeData'
import {Linking} from 'react-native'
import { orderSequence, orderStatusSequence, rupeeSymbol } from '../../utilities/constants'
import AsyncStorage from '@react-native-async-storage/async-storage'
import OrderOtp from '../../screens/LiveOrders/OrderOtp'
import styles from './styles'
import { Icon } from 'react-native-elements'
import { useprofileContext } from '../../context/profile'

import UserContext, { useUserContext } from '../../context/user'


const LiveOrderInfoNew = () => {
    const navigation = useNavigation()
    const {height} = Dimensions.get('screen')
    const { acceptOrder, rejectOrder, updateOrder, getRiderOrders} = useOrderApi()
    const {ongoingOrders, setOngoingOrders} = useUserContext()
    const {
        updatingOrderStatus,
        setUpdatingOrderStatus,
        currentRiderStatus,
        setCurrentRiderStatus,
        currentLiveOrderIndex, 
        setCurrentLiveOrderIndex,
        setDisplayVerifyOtp,
    } = useOrder()
    const {
        assignedOrders, availableOrders, setDataAssigned
      } = useContext(UserContext)
    const {
        userAlert,
        setUserAlert
    } = useprofileContext()
    const [sliderState, setSliderState] = useState(false)
    
    
    const currentLiveTaskData = ongoingOrders?.[currentLiveOrderIndex] ?? {}
    const currentCode = currentLiveTaskData?.details?.code
    const currentOrderId = currentLiveTaskData?.details?.orderId
    
    const orderId = `${currentOrderId}`
    const currentStatus = currentLiveTaskData?.type
    const latitude = currentLiveTaskData?.details?.location?.[1];
    const longitude = currentLiveTaskData?.details?.location?.[0];
    const label = currentLiveTaskData?.details?.name;
    let orderData = currentLiveTaskData?.details?.orderData
    let _id = orderData?.order?._id

    const deliveryRiderShare = 
    (orderData?.billBreakDown?.riderShare ?? 0) +
    (orderData?.billBreakDown?.additionalRiderShare ?? 0) 
    useEffect(() => {
        
        if(currentLiveOrderIndex === ongoingOrders?.length - 1 && ongoingOrders?.[ongoingOrders?.length - 1]?.details?.completed ){
            setCurrentLiveOrderIndex(-1)
            setDataAssigned({riderOrders: assignedOrders?.filter(order => order?._id !== orderData?._id)})
            navigation.goBack()
            
        }else{

            let tempCurrentLiveOrderIndex = currentLiveOrderIndex
    
    
            for (let index = 0; index < ongoingOrders?.length ?? 0; index++) {
                if(!ongoingOrders[index]?.details?.completed){
                    tempCurrentLiveOrderIndex = index
                    setCurrentLiveOrderIndex(tempCurrentLiveOrderIndex)
                    break
                }
                
            }
        }
       
    },[ongoingOrders])

   

    const openMapApp = () => {
        // Replace latitude and longitude with your destination coordinates
        const url = Platform.select({
            ios: `http://maps.apple.com/?daddr=${latitude},${longitude}`,
            android: `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`
        })

        // Construct the URL with the destination coordinates
        // const url = `http://maps.apple.com/?daddr=${latitude},${longitude}`;

        // Open the map application with the destination point
        Linking.openURL(url);
    };

    const openChat = () => {
        navigation.navigate('ChatWithCustomer',{id: orderData?._id, orderNumber: orderData?.orderId})
    }
    
    const sliderText = 
    currentStatus === "ARRIVE" ? `Arrived at ${currentCode}`:
    currentStatus === "PICKUP" ? `Picked up ${currentCode}` :
        `Delivered ${currentCode}`

    const confirmedTipText =
        currentStatus === "ARRIVE" ? `Arrived` :
            currentStatus === "PICKUP" ? `Picked` :
                `Delivered`

    const otpVerified = () => {
        const updateRoute = orderSequence[2].route
        updateOrder(orderData?._id, updateRoute).then(res => {
            setSliderState(false)
            // setUpdatingOrderStatus(false)
            let tempCurrentOrder = [...ongoingOrders]
            tempCurrentOrder[currentLiveOrderIndex].details.completed = true
            tempCurrentOrder[currentLiveOrderIndex].details['orderData']['isOrderDelivered'] = true
            setOngoingOrders([...tempCurrentOrder])
            setCurrentRiderStatus(orderStatusSequence[(orderStatusSequence?.indexOf(currentRiderStatus) + 1)%3])
            setUserAlert({message: `Order Delivered Successfully\n ${rupeeSymbol}${deliveryRiderShare} \n added to your wallet`, type: "success", title: "Success", icon: 'checkmark-circle', show: true})
            // setCurrentLiveOrderIndex(currentLiveOrderIndex === ongoingOrders?.length - 1 ? -1 : currentLiveOrderIndex + 1)
        })
    }

    const handleSlideConfirm = async () => {
        setSliderState(true)
        // setUpdatingOrderStatus(true)
        const updateRoute =
            currentStatus === "ARRIVE" ? orderSequence[0].route :
                currentStatus === "PICKUP" ? orderSequence[1].route:
                    orderSequence[2].route
        if(updateRoute === orderSequence[2].route){
            setDisplayVerifyOtp(true) 
            return
        }
        updateOrder(orderData?._id, updateRoute).then(res => {
            setSliderState(false)
            // setUpdatingOrderStatus(false)
            let tempCurrentOrder = [...ongoingOrders]
            tempCurrentOrder[currentLiveOrderIndex].details.completed = true
            tempCurrentOrder[currentLiveOrderIndex].details['orderData'][
                currentStatus === "ARRIVE" ? 'isRiderArrived':
                currentStatus === "PICKUP" ? 'isOrderPicked':
                    'isOrderDelivered'
            ] = true

            setOngoingOrders([...tempCurrentOrder])
            setCurrentRiderStatus(orderStatusSequence[(orderStatusSequence?.indexOf(currentRiderStatus) + 1)%3])
            // setCurrentLiveOrderIndex(currentLiveOrderIndex === ongoingOrders?.length - 1 ? -1 : currentLiveOrderIndex + 1)
        })
        
    }

    const closeOngoingOrder = async () => {
        // setDataAssigned({riderOrders: assignedOrders?.filter(order => order?._id === orderData?._id)})
        await AsyncStorage.removeItem('ongoingOrder')
        setOngoingOrders([])
        navigation.goBack()
    }

    const saveOngoingOrder = async() => {
        await AsyncStorage.setItem('ongoingOrder', JSON.stringify(ongoingOrders))
    }

    const getOrderupdate = async() => {
        
       getRiderOrders(orderData?._id)
       
      }

    // useEffect(() => {
    //     // if()
    //     let completed = true
    //     ongoingOrders.forEach(item => {
    //         completed = item?.details?.completed
    //     })
    //     if(completed){
    //         closeOngoingOrder()
    //     }else{
    //         saveOngoingOrder()
    //     }
    // },[ongoingOrders])

    return (
        <View style={{
            height: height,
            // marginTop: '5%',
            borderTopRightRadius: scale(25),
            borderTopLeftRadius: scale(25),
        }}>
            <OrderOtp onVerify={otpVerified} 
            orderId={orderData?._id}
            onClose={() => {
                setDisplayVerifyOtp(false)
                setSliderState(false)}}/>
            <ScrollView style={{ flex: 1,  marginBottom: scale(120) }}>
            <View style={{
                width: '100%',
                justifyContent: 'center',
                padding: scale(10),
                // backgroundColor: colors.fontMainColor,
                borderTopRightRadius: scale(25),
                borderTopLeftRadius: scale(25),
                // marginHorizontal: '2.5%'
            }}>
                
                <View style={{...styles.borderContainer, ...styles.cardContainer,marginBottom: scale(10), flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                  <TextDefault bolder H3 >
                    Order : 
                  </TextDefault>
                  <TextDefault H3 >
                  {' '}{orderId?.slice(0,orderId?.length - 4)}{' '}
                  </TextDefault>
                  <TextDefault bolder H1  style={{backgroundColor: colors.darkgreen, padding: scale(5), borderRadius: scale(10)}}>
                   {orderId?.slice(orderId?.length - 4)}
                  </TextDefault>
                </View>
                <View style={{...styles.borderContainer, ...styles.cardContainer,marginBottom: scale(10), marginTop: scale(-5), flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                <View
                    style={{
                        // flexDirection: 'row',
                        // backgroundColor: 'red',
                        //    flex: 1,
                        justifyContent: 'space-evenly',
                    }}
                >
                    <View style={{flexDirection: 'row'}}>
                    <TextDefault bolder H3 >
                    Status : 
                  </TextDefault>
                  <TextDefault H3 >
                  {orderData?.isDelivered ? "Delivered" :
                                    orderData?.isPickedUp ? "Picked Up" :
                                        orderData?.isPrepared ? "Prepared" :
                                            orderData?.isRefunded ? "Refunded" :
                                                orderData?.isRejected ? "Rejected" :
                                                    orderData?.isCancelled ? "Cancelled" :
                                                        orderData?.isPending ? "Pending" : "Preparing"
                                }
                  </TextDefault>
                  {updatingOrderStatus ? 
                    <ActivityIndicator color={colors.primary} style={{marginLeft: scale(10)}}/> :
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={getOrderupdate}
                        >
                  <Icon type="ionicon" key={'refresh'} size={25} name="refresh" style={{marginLeft: scale(10)}} color={colors.primary}/>
                    </TouchableOpacity>
                  }

                    </View>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => {
                            
                            navigation.navigate('OrderInfo', {
                                _id: orderData?._id,
                                order: orderData,
                                orderIndex:0,
                                orderType: 'assigned'
                              })
                         }}
                        style={[Styles.row, Styles.btn, { paddingHorizontal: 10, backgroundColor: colors.spinnerColor }]}>
                        <TextDefault
                            bolder
                            H5
                            style={{marginRight: scale(10)}}
                            textColor={colors.white}>
                            View Order

                        </TextDefault>
                        <Icon type='font-awesome-5' key={'file-invoice'} size={25} name="file-invoice" color={colors.white}/>
                    </TouchableOpacity>
                    
                    
                </View>
                </View>
                <View style={{
                    // flex:1,
                    flexDirection: 'row',
                    ...styles.cardContainer,
                    marginBottom: scale(10)
                }}>
                    <View style={{
                        // flex: 0.7,
                        justifyContent: 'center'
                    }}>
                        <TextDefault H3 bold numberOfLines={2}  style={{marginBottom: scale(10)}}>{currentLiveTaskData?.details?.name}</TextDefault>
                        <TextDefault H4 numberOfLines={4} style={{marginBottom: scale(10)}}>{currentLiveTaskData?.details?.address}</TextDefault>

                        <TextDefault H4 bold style={{
                            width: '100%',
                            color: 'white',
                            backgroundColor: 'blue',
                            textAlign: 'center',
                            paddingVertical: scale(8),
                            alignSelf: 'flex-end',
                            borderBottomLeftRadius: scale(10),
                            borderBottomRightRadius: scale(10),
                            borderRadius: scale(10),
                            marginTop: scale(10),
                        }}>View Images</TextDefault>
                    </View>
                    
                </View>
                
                <View
                    style={{
                        flexDirection: 'row',
                        // backgroundColor: 'red',
                        //    flex: 1,
                        justifyContent: 'space-evenly',
                    }}
                >
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={() => {Linking.openURL(`tel:${currentLiveTaskData?.details?.phoneNumber}`) }}
                        style={[Styles.row, Styles.btn, { paddingHorizontal: 10, flex: 0.3, backgroundColor: colors.spinnerColor }]}>
                        <TextDefault
                            bolder
                            H5
                            textColor={colors.white}>
                            Call

                        </TextDefault>
                        <Icon name={'phone'} type={'feather'} color={colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={openMapApp}
                        style={[Styles.row, Styles.btn, { paddingHorizontal: 10, flex: 0.3, backgroundColor: 'blue' }]}>
                        <TextDefault
                            bolder
                            H5
                            textColor={colors.white}>
                            Go to Map

                        </TextDefault>
                        <Icon name={'map-pin'} type={'feather'} color={colors.white} />
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.8}
                        onPress={openChat}
                        style={[Styles.row, Styles.btn, { paddingHorizontal: 10, flex: 0.3, backgroundColor: 'blue' }]}>
                        <TextDefault
                            bolder
                            H5
                            textColor={colors.white}>
                            Chat

                        </TextDefault>
                        <Icon name={'message-square'} type={'feather'} color={colors.white} />
                    </TouchableOpacity>
                </View>
            </View>
            <View style={{  ...styles.cardContainer }}>
            <TextDefault H4 bold center>Orders Timeline</TextDefault>
            <View style={{
                borderColor: colors.white,
                borderWidth: scale(2),
                borderLeftWidth: 0,
                borderRightWidth: 0,
                padding: scale(10),
                flexDirection: 'row',
                justifyContent: 'space-evenly',
            }}>
                
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('LiveOrderTimeline')}
                    style={[{
                        backgroundColor: colors.buttonBackground,
                        padding: scale(10),
                        borderRadius: scale(10)

                    }]}>
                    <TextDefault
                        bolder
                        H4
                        textColor={colors.white}>
                        View Details

                    </TextDefault>
                </TouchableOpacity>
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('LiveOrderReport', {ongoingOrders})}
                    style={[{
                        backgroundColor: colors.textErrorColor,
                        padding: scale(10),
                        borderRadius: scale(10)

                    }]}>
                    <TextDefault
                        bolder
                        H4
                        textColor={colors.white}>
                        Report Issue

                    </TextDefault>
                </TouchableOpacity>
            </View>
            </View>
            
            </ScrollView>
            <View style={{
                
                alignItems: 'center',
                justifyContent: 'center',
                // marginTop: scale(15),
                position: 'absolute',
                bottom: scale(50),
                alignSelf: 'center',
                shadowColor: 'gray',
                shadowOffset: {
                  width: 0,
                  height: 7
                },
                shadowOpacity: 0.43,
                shadowRadius: 9.51,
                elevation: 15,
            }}>
                <SlideToConfirm
                state={sliderState}
                    sliderStyle={{
                        width: Dimensions.get('screen').width * 0.95,
                        borderRadius: scale(50),
                        paddingHorizontal: scale(20),
                        position: 'absolute',
                        bottom: scale(20),
                        alignSelf: 'center',
                        shadowColor: 'gray',
                        shadowOffset: {
                          width: 0,
                          height: 7
                        },
                        shadowOpacity: 0.43,
                        shadowRadius: 9.51,
                        elevation: 15,
                        // backgroundColor: colors.buttonBackground
                    }}
                    loading={updatingOrderStatus}
                    onSlideConfirmed={handleSlideConfirm}
                    confirmedTipText={confirmedTipText}
                    unconfimredTipText={sliderText}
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
        </View>
    )
}

export default LiveOrderInfoNew

