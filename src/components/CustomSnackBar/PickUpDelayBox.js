import { ActivityIndicator, Modal, StyleSheet, Text, TextInput, View } from 'react-native'
import React, { useContext, useState } from 'react'
import { Button, Dialog, PricingCard } from 'react-native-elements'
import colors from '../../utilities/colors'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { useOrder } from '../Order/useOrder'
import { FlashMessage } from '../FlashMessage/FlashMessage'
import { useNavigation } from '@react-navigation/native'
import { toast } from '../../utilities/commonUtilities'
import { AuthContext } from '../../context/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { alignment } from '../../utilities/alignment'

const PickUpDelayBox = () => {
  const navigation = useNavigation()

  const {
    cancelRide,
    continueRide
  } = useOrderApi()
  const { userData, setUserData } = useContext(AuthContext)

  const {
    delayedOrder,
    setDelayedOrder,
    delayedLoading,
    setDelayedLoading
  } = useOrder()

  const [contactNumber, setContactNumber] = useState(null)
  const [showContactInput, setShowContactInput] = useState(false)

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


    const handleContinue = () => {
      continueRide(delayedOrder?.orderId).then(res => {
        if(res){
          toast("Updated successfully", "success")
          setDelayedOrder(null)
        }else{
          toast("Failed to update server", "error")
        }
      })
      
    }



  const handleCancelRide = () => {
    setShowContactInput(false)
    cancelRide({
      orderId: delayedOrder?._id,
      contactNumber
    }).then(async res => {
      if (res) {
        toast("Order cancelled", 'success')
        if(delayedOrder?.isPickedUp){
          let tempData = { ...userData, hasBlocker: true }
          setUserData({ ...tempData })
          await AsyncStorage.setItem('dataProfile', JSON.stringify(tempData))
        }
        setDelayedOrder(null)
        navigation.replace('Orders')
      } else {
        toast("Failed to update server", 'error')
        FlashMessage({ message: "Failed to update server" })
      }
    })
    navigation.navigate("LiveOrderReport")
  }


  const renderPhoneInput = () => {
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
        <View style={{  justifyContent: 'center' }}>
          <TextDefault H5 bolder style={{
            marginLeft: scale(40),
            marginTop: scale(10),
            marginBottom: scale(-15)
          }}>{"Contact Number:"}</TextDefault>
          <TextInput
            style={[styles.textInput, { backgroundColor: colors.white, borderColor: colors.themeBackground, marginBottom: scale(10) }]}
            placeholder="Phone number to contact"
            numberOfLines={1}
            textAlign='left'
            verticalAlign='top'
            textAlignVertical='top'
            keyboardType='phone-pad'
            value={contactNumber}
            onChangeText={text => setContactNumber(text)}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'space-evenly' }}>

          <Button title={'Go back'} 
            onPress={() => setShowContactInput(false)}
            buttonStyle={{
              borderRadius: scale(10),
              backgroundColor: colors.primary
            }}
            style={{
              borderRadius: scale(20)
            }} />
          <Button title={'Cancel ride'} 
            onPress={handleCancelRide}
            buttonStyle={{
              borderRadius: scale(10),
              backgroundColor: 'red'
            }}
            style={{
              borderRadius: scale(20)
            }} />
          </View>
        </View>

      </Dialog>
    )
  }

  return (
    <>{ delayedOrder ?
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
          {showContactInput ? renderPhoneInput() : null}
          {delayedLoading ? <ActivityIndicator size={scale(50)}  style={styles.loading} /> : null}
      <TextDefault H2 center bolder textColor={colors.textErrorColor}>
        Alert!!
      </TextDefault>
      <TextDefault H4 center bolder textColor={colors.fire}>
        You are behind the schedule.
      </TextDefault>
      <View style={{marginVertical: scale(15)}}>
      <TextDefault H5  bolder >
        Order Details:
      </TextDefault>
       <TableView left={"Order No."} right={delayedOrder?.orderId ?? "N/A"} />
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
      
      <View>
        <Button title={'I will continue'} 
        onPress={handleContinue}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: colors.spinnerColor,
            marginVertical: scale(5)
        }}
        style={{
            borderRadius: scale(20)
        }} />
        <Button title={'Cancel ride'} 
        onPress={() => setShowContactInput(true)}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: 'red'
        }}
        style={{
            borderRadius: scale(20)
        }} />
      </View>
      </Dialog>
    </View> : null }</>
  )
}

export default PickUpDelayBox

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
      },
      textInput: {
        width: '80%',
        alignSelf: 'center',
        padding: 15,
        backgroundColor: colors.white,
        borderColor: colors.themeBackground,
        borderWidth: 1,
        borderRadius: 10,
        shadowColor: colors.fontSecondColor,
        shadowOffset: {
          width: 0,
          height: 2
        },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 4,
        ...alignment.MTlarge
      },
})