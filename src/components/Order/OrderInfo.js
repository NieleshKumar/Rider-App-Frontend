import React, { useContext, useEffect, useState } from 'react'
import { View, ActivityIndicator, ImageBackground, TouchableOpacity } from 'react-native'
import { ScrollView } from 'react-native-gesture-handler'
import styles, { colors } from './styles'
import { Image, Button, Icon } from 'react-native-elements'
import moment from 'moment'
import CountDown from 'react-native-countdown-component'
import { scale } from '../../utilities/scaling'
import TextDefault from '../Text/TextDefault/TextDefault'
import OrderInfoDetails from './OrderInfoDetails'
import BackButton from '../BackButton/BackButton'
import { rupeeSymbol } from '../../utilities/constants'
import { alignment } from '../../utilities/alignment'
import { useOrder } from './useOrder'
import Spinner from '../Spinner/Spinner'
import UserContext, { useUserContext } from '../../context/user'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { convertToRiderData } from '../../utilities/orderConverter'
import { toast } from '../../utilities/commonUtilities'
import { orderConstants } from '../../utilities/fakeData'
import { AuthContext } from '../../context/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import images from '../../utilities/images'

export default function OrderInfo({ navigation, route }) {


  let { activeBar = 0, orderData:propData = null, preparationTime = 0, createdAt = null} = route.params
  const {
    assignedOrders, availableOrders,
    online,
    mutateAssignOrder,
    loadingAssignOrder,
    setDataAssigned,
    setAvailableOrders,
    dataAssigned
  } = useUserContext()
  const {userData, setUserData} = useContext(AuthContext)
  const {acceptOrder, rejectOrder, acceptMultiOrder, rejectMultiOrder, noResponseOrder} = useOrderApi()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // console.log({availableOrders})
  },[availableOrders])
  const orderIndex = route?.params?.orderIndex

  const _id =  route?.params?._id

  let orderData = route?.params?.orderType === 'assigned' ? assignedOrders.find(o => o._id === _id)?.orderData : availableOrders?.[orderIndex]?.orderData
    // console.log({availableOrders})
  // console.log({orderIndex})
  // const orderData = route?.params?.orderType === 'assigned' ? availableOrders[orderIndex]?.orderData : availableOrders[orderIndex]?.orderData
  // const {
  //   // navigation,
  //   time,
  //   mutateAssignOrder,
  //   loadingAssignOrder
  // } = useOrder(orderData)

  const orderDate = orderData?.orderDate
  const isAcceptButtonVisible = false

  const orderInvalid = orderData?.isCancelled || orderData?.isRefunded || orderData?.isRejected

  // current
  const timeNow = new Date()

  const earnings = (orderData?.billBreakDown?.additionalRiderShare ?? 0) + (orderData?.billBreakDown?.riderShare ?? 0)
  const distance = (orderData?.distance ?? 0) + (orderData?.restaurantId?.distance ?? 0)



  // preparation time based on selection
  const prep = new Date()
  const diffTime = prep - timeNow
  const totalPrep = 0

  // checking whether to give 2 min time or accept time
  const decision = 0
  // const decision = !isAcceptButtonVisible
  //   ? acceptTime
  //   : remainingTime > 0
  //     ? remainingTime
  //     : 0

  // image path
  const order = orderData 
  const orderId = `${order?.orderId}`
  const imagePath = images.RestIcon

  // useEffect(() => {

  //   let order = availableOrders?.find(o => o?._id === _id)
  //   if(!order){
  //     order = assignedOrders?.find(o => o?._id === _id)
  //   }
  //   setOrderData(order?.orderData)

  // },[availableOrders, assignedOrders])

  const handleAssignMe = () => {
    setLoading(true)
   
        acceptOrder(orderData).then(res => {
            if (res) {
                let tempAssigned = {...dataAssigned}
                let tempOrderData = {
                  ...orderData,
                  orderStatus: orderConstants.ASSIGNED,
                  isRiderAssigned: true
                }
                
                const riderOrderData = convertToRiderData([tempOrderData])
                tempAssigned.riderOrders = [...tempAssigned.riderOrders, ...riderOrderData]
                tempAssigned.orderRoute = orderData?.orderRoute
                let tempUser = {...userData}
                let tempChats = userData?.chats ?? []
                let newChat = {_id: orderData?._id, orderId: orderData?.orderId, time: orderData?.orderId}
                tempUser = {...userData, chats: [newChat,...tempChats]}
                setUserData(tempUser)
                AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
                setDataAssigned(tempAssigned)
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

  return (
    <View style={{ flex: 1, marginBottom: scale(-100) }}>
      <BackButton navigation={navigation} />
     
      <View  style={styles.image}>
       
        
        <View style={{...styles.lowerContainer, flex: 0.95}}>
          <View style={styles.barContainer}>
            <View style={{...styles.roundedBar,justifyContent: 'center'}}>
              <View style={styles.iconContainer}>
                <Image
                  source={imagePath}
                  PlaceholderContent={<ActivityIndicator />}
                  style={{ width: 25, height: 25 }}
                />
              </View>
              <View style={styles.textContainer}>
                <TextDefault bolder H4>
                  {activeBar === 2 ? 'Prepared' : 'Preparing'}
                </TextDefault>
                <TextDefault>
                  {activeBar === 2 ? 'Delivered' : 'Accepted'}
                </TextDefault>
              </View>
            </View>
          </View>
          <ScrollView style={{...styles.scrollView}}>
            <View style={{ alignItems: 'center', marginTop: 20 }}>
              <View style={{...styles.borderContainer, flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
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
                <View style={[{ paddingHorizontal: '10%', ...alignment.MBsmall}, styles.cardContainer]}> 

              <View style={[{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: scale(20)}]}>
                <TextDefault
                  style={styles.rowItem1}
                  bolder
                  H4
                  textColor={colors.black}>
                  Order status:
                </TextDefault>
                <TextDefault style={styles.rowItem2} bolder H3>
                {orderData?.isDelivered ? "Delivered" :
                                    orderData?.isPickedUp ? "Picked Up" :
                                        orderData?.isPrepared ? "Prepared" :
                                            orderData?.isRefunded ? "Refunded" :
                                                orderData?.isRejected ? "Rejected" :
                                                    orderData?.isCancelled ? "Cancelled" :
                                                        orderData?.isPending ? "Pending" : "Preparing"
                                }
                </TextDefault>
              </View>
              <View style={[{flexDirection: 'row', justifyContent: 'space-between', marginBottom: scale(20)}]}>
                <TextDefault
                  style={styles.rowItem1}
                  bolder
                  H3
                  textColor={colors.black}>
                  Distance:
                </TextDefault>
                <TextDefault style={styles.rowItem2} bolder H3>
                  {Number((distance ?? 0) / 1000).toFixed(2)} KM
                </TextDefault>
              </View>
              <View style={styles.row}>
                <TextDefault
                  style={styles.rowItem1}
                  bolder
                  H3
                  textColor={colors.black}>
                  Earnings:
                </TextDefault>
                <TextDefault style={styles.rowItem2} bolder H3>
                  {rupeeSymbol} {Number(earnings).toFixed(2)}
                </TextDefault>
              </View>
                </View>
                {
                  !orderData?.isRiderAssigned ? 
                  <>
                  
                  <Button
                  disabled={!online || userData?.hasBlocker}
                  
                  title={loading ? (
                    <Spinner size="small" color="transparent" />
                  ) : (
                    'Assign Me'
                  )}
                  icon={<Icon name='bike' type='material-community' style={{marginLeft: scale(20)}} color={'white'} />}
                  iconRight
                  // icon={'message'}
                 
                  buttonStyle={{
                    backgroundColor: colors.black,
                    borderColor: colors.darkgreen,
                    borderRadius: 10,
                    padding: 18,
                  }}
                  titleStyle={{ color: colors.white, fontWeight: '500' }}
                  containerStyle={{
                    width: '48%',
                    marginVertical: 10,
                     justifyContent: 'space-between',
                  }}
                  onPress={handleAssignMe}
                />
                    {
                      !online || userData?.hasBlocker ?
                        <TextDefault H4 textColor={'red'} style={{ marginBottom: scale(20) }}>
                          {userData?.hasBlocker ? "You have a blocker!!" : "You are offline!!"}
                        </TextDefault>
                        : null
                    }
                  </>
                : 
                <Button
                title="Chat"
                icon={<Icon name='message' style={{marginLeft: scale(20)}} color={'white'} />}
                iconRight
                // icon={'message'}
               
                buttonStyle={{
                  backgroundColor: colors.green,
                  borderColor: colors.darkgreen,
                  borderRadius: 10,
                  padding: 18,
                }}
                titleStyle={{ color: 'black', fontWeight: '500' }}
                containerStyle={{
                  width: '48%',
                  marginVertical: 10,
                   justifyContent: 'space-between',
                }}
                onPress={() => {
                  navigation.navigate('ChatWithCustomer',{id: order?._id, orderNumber: order?.orderId})
                }}
              />
                }
                
                
              <OrderInfoDetails orderData={orderData} />
            </View>
             </ScrollView>
        </View>
      </View>
      
    </View>
  )
}
