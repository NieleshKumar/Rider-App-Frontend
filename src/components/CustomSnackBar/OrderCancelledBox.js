import { ActivityIndicator, Modal, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { Button, Dialog, PricingCard } from 'react-native-elements'
import colors from '../../utilities/colors'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { useOrder } from '../Order/useOrder'
import { FlashMessage } from '../FlashMessage/FlashMessage'
import { useNavigation } from '@react-navigation/native'
import { toast } from '../../utilities/commonUtilities'
import { useUserContext } from '../../context/user'

const OrderCancelledBox = () => {
  const navigation = useNavigation()

  const {
    cancelRide,
    continueRide
  } = useOrderApi()

  const {
    delayedLoading,
    setDelayedLoading,
    cancelledOrder,
    setCancelledOrder
  } = useOrder()
  const {removeCancelledOrder } = useUserContext()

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
      removeCancelledOrder(cancelledOrder?._id)
      setCancelledOrder(null)
    }
    const handleCancelRide = () => {
      // cancelRide(cancelledOrder?.orderId).then(res => {
      //   if(res){
      //     FlashMessage({message: "Updated successfully"})
      //   }else{
      //     FlashMessage({message: "Failed to update server"})
      //   }
      //   setcancelledOrder(null)
      // })
      navigation.navigate("LiveOrderReport")
    }

  return (
    <>{ cancelledOrder ?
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
      <TextDefault H2 center bolder textColor={colors.textErrorColor}>
        Alert!!
      </TextDefault>
      <TextDefault H4 center bolder textColor={colors.fire}>
        This order has been cancelled
      </TextDefault>
      <View style={{marginVertical: scale(15)}}>
      <TextDefault H5  bolder >
        Order Details:
      </TextDefault>
       <TableView left={"Order No."} right={cancelledOrder?.orderId ?? "N/A"} />
       <TableView left={"location"} right={'rest1'} />
       <TableView left={"Amount received"} right={cancelledOrder?.estimatedTime ?? "N/A"} />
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
        <Button title={'OK'} 
        onPress={handleContinue}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: colors.spinnerColor,
            marginVertical: scale(5)
        }}
        style={{
            borderRadius: scale(20)
        }} />
        {/* <Button title={'Cancel ride'} 
        onPress={handleCancelRide}
        buttonStyle={{
            borderRadius: scale(10),
            backgroundColor: 'red'
        }}
        style={{
            borderRadius: scale(20)
        }} /> */}
      </View>
      </Dialog>
    </View> : null }</>
  )
}

export default OrderCancelledBox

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