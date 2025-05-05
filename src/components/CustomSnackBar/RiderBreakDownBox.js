import { ActivityIndicator, Linking, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext, useState } from 'react'
import { Button, Dialog, Icon, PricingCard } from 'react-native-elements'
import colors from '../../utilities/colors'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { useOrder } from '../Order/useOrder'
import { FlashMessage } from '../FlashMessage/FlashMessage'
import { AuthContext } from '../../context/auth'
import { useNavigation } from '@react-navigation/native'
import RiderTransferOTP from '../../screens/LiveOrders/RiderTransferOTP'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useprofileContext } from '../../context/profile'

const RiderBreakDownBox = () => {

  const {
    cancelRide,
    continueRide,
    verifyTransferOtp
  } = useOrderApi()

  const navigation = useNavigation()

  const { userData, setUserData } = useContext(AuthContext)

  const {
    showBlockedInfo,
    setShowBlockedInfo
  } = useprofileContext()

  const {
    delayedOrder,
    setDelayedOrder,
    delayedLoading,
    setDelayedLoading,
    updatingOrderStatus,
    setUpdatingOrderStatus,
    ongoingOrders,
    setOngoingOrders,
    currentRiderStatus,
    setCurrentRiderStatus,
    currentLiveOrderIndex, 
    setCurrentLiveOrderIndex,
    setDisplayVerifyOtp,
  } = useOrder()

  const [showOTPDialog, setShowOTPDialog] = useState(false)

  const currentLiveTaskData = ongoingOrders?.[currentLiveOrderIndex] ?? {}

  const currentOrderId = currentLiveTaskData?.details?.orderId

    const TableView = ({left, right}) => {
        return <View style={{
            width: '100%',
            justifyContent: 'space-between',
            flexDirection: "row",
            marginVertical: scale(5)
        }}>

      <TextDefault H5 bold  >
        {left}:
      </TextDefault>
      
      <TextDefault H5   >
       {right}
      </TextDefault>
        </View>
    }


   const callCustomer = () => {
    Linking.openURL(`tel:${currentLiveTaskData?.details?.user?.contactNumber}`) 
   }
   const contactSupport = () => {
    Linking.openURL(`tel:${currentLiveTaskData?.details?.restaurantId?.phoneNumber}`) 
   }

   const callRider = () => {
    Linking.openURL(`tel:${delayedOrder?.details?.rider?.phoneNumber}`) 
   }

   const handleOtpSuccess = async(otp) => {
    // verifyTransferOtp(delayedOrder?.orderId, otp).then(async res => {

      let tempData = { ...userData, hasBlocker: false }
      setUserData({ ...tempData })
      await AsyncStorage.setItem('dataProfile', JSON.stringify(tempData))
      navigation.replace('Orders')
    // }).catch(err => {
    //   FlashMessage({message :'Something went wrong, please try again'})
    // })
   }

  const deliverToRider = async () => {
    setShowOTPDialog(true)


  }

  return (
    <>
      <RiderTransferOTP visible={showOTPDialog} onVerify={handleOtpSuccess} setVisible={setShowOTPDialog}/>
    { userData?.hasBlocker && showBlockedInfo && !showOTPDialog ?
    <View style={{
        position: 'absolute',
        // width: '100%',
        // height: '100%',
        // alignItems: 'center',
        justifyContent: 'center'
    }}>
        <Dialog 
        overlayStyle={{
          borderRadius: scale(20)
        }}
        style={{
          // width: '60%',
          // height: '50%',
          borderRadius: scale(10)
          
        }}>
          {delayedLoading ? <ActivityIndicator size={scale(50)}  style={styles.loading} /> : null}
          <TouchableOpacity onPress={() => setShowBlockedInfo(false)} style={{alignSelf: 'flex-end', marginTop: scale(-10)}}>
          <Icon type='ionicon' name='close' size={scale(40)} style={{alignSelf: 'flex-end', marginTop: scale(-10)}} color={colors.black} />
          </TouchableOpacity>
      <TextDefault H2 center bolder textColor={colors.textErrorColor}>
        Alert!!
      </TextDefault>
      <TextDefault H4 center bolder textColor={colors.fire}>
        Your ride has been cancelled!
      </TextDefault>
      <View style={{marginVertical: scale(15)}}>
      <TextDefault H5  bolder >
        Order Details:
      </TextDefault>
       <TableView left={"Order No."} right={currentOrderId ?? "N/A"} />
       <TableView left={"location"} right={'rest1'} />
       <TableView left={"Estimated Time"} right={delayedOrder?.estimatedTime ?? "N/A"} />
       <TableView left={"Delay"} right={delayedOrder?.delay ?? "N/A"} />
      {/* <TextDefault H5   >
        location : rest1
      </TextDefault>
      <TextDefault H5  >
        Estimated Time : 11:30PM
      </TextDefault>
      <TextDefault H5  >
        Delay : 3 min.
      </TextDefault> */}

      </View>
      <TextDefault H4 center bolder textColor={colors.textErrorColor}>
        { delayedOrder?.orderStatus === "ASSIGNED" ?
        "A new rider has been assigned" : "A new Rider will be assigned" 
    }
      </TextDefault>
      <View>
        <Button title={'Call customer'} 
        onPress={callCustomer}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: colors.spinnerColor,
            marginVertical: scale(5)
        }}
        style={{
            borderRadius: scale(20)
        }} />
        <Button title={'Call rider'} 
        onPress={callRider}
        buttonStyle={{
            borderRadius: scale(10),
            marginVertical: scale(5),
            backgroundColor: 'red'
          }}
          style={{
            borderRadius: scale(20)
          }} />
        <Button title={'Deliver to rider'} 
        onPress={deliverToRider}
        buttonStyle={{
          marginVertical: scale(5),
            borderRadius: scale(10),
            backgroundColor: colors.fire
        }}
        style={{
            borderRadius: scale(20)
        }} />
        <Button title={'Contact support'} 
        onPress={contactSupport}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: 'blue'
        }}
        style={{
            borderRadius: scale(20)
        }} />
      </View>
      </Dialog>
    </View> : null }</>
  )
}

export default RiderBreakDownBox

const styles = StyleSheet.create({
    tableContainer: {
        flex: 1,
        flexDirection: 'row',
      },
      leftColumn: {
        width: '70%',
        backgroundColor: '#f0f0f0', // Light gray background for reference
        padding: 10,
      },
      rightColumn: {
        width: '30%',
        backgroundColor: '#e0e0e0', // Light blue background for reference
        padding: 10,
      },
      loading: {
        position: 'absolute',
        left: scale(-20),
        right: scale(-20),
        top: scale(-20),
        bottom: scale(-30),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)'
      }
})