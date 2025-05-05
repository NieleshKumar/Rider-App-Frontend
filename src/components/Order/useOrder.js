import { useContext, useState, useEffect, useRef, createContext } from 'react'
import { TabsContext } from '../../context/tabs'
import { useNavigation } from '@react-navigation/native'
import { gql, useMutation, useSubscription } from '@apollo/client'
import { assignOrder } from '../../apollo/mutations'
import { FlashMessage } from '../FlashMessage/FlashMessage'
import { subscriptionOrder } from '../../apollo/subscriptions'
import { getRemainingAcceptingTime } from '../../utilities/utils'
import UserContext, { useUserContext } from '../../context/user'
import useApiClient from '../../utilities/ApiConstants'
import { AuthContext } from '../../context/auth'
import { fakeLiveOrder } from '../../utilities/fakeData'
import { convertOrderToTimeline, getOnGoingOrders } from '../../utilities/orderUtilities'
import messaging from '@react-native-firebase/messaging'
import { toast } from '../../utilities/commonUtilities'


const orderContext = createContext({})


export const OrderProvider = ({children}) => {
  const { refetchAssigned, setDataAssigned, dataAssigned, assignedOrders, availableOrders, setAvailableOrders,
  ongoingOrders,
  setOngoingOrders
  
  } = useUserContext()
  
  const secondsRef = useRef(0)
  const minutesRef = useRef(2)
  const timerRef = useRef(null)
  const [time, setTime] = useState('00:00')
  const [loadingAssignOrder, setLoadingAssignOrder] = useState(false)
  const {ApiClient} = useApiClient()
  const { userData } = useContext(AuthContext)
  const [updatingOrderStatus, setUpdatingOrderStatus] = useState(false)
  
  const [currentRiderStatus, setCurrentRiderStatus] = useState(null)
  const [currentLiveOrderIndex, setCurrentLiveOrderIndex] = useState(0)
  const [delayedOrder, setDelayedOrder] = useState(null)
  const [cancelledOrder, setCancelledOrder] = useState(null)
  const [delayedLoading, setDelayedLoading] = useState(false)
  const [displayVerifyOtp, setDisplayVerifyOtp] = useState(false)
  const [deliveryOtp, setDeliveryOtp] = useState(null)
  const [otpVerified, setOtpVerified] = useState(false)
  const [chatMessages, setChatMessages] = useState({})

  const mutateAssignOrder = async (orderId, orderIndex=0, order=null) => {
    if(!availableOrders?.length){
      // console.log({availableOrders})
      toast('no orders', 'error')
      return
    }
    setLoadingAssignOrder(true)
    
    const assignedAt = new Date().toDateString()
    ApiClient.put('/orders/riderAcceptOrder',{
      riderId : userData?._id,
      orderId : orderId,
      assignedAt: new Date(),
      riderFcm: await messaging().getToken()
    }).then( res => {
      // this needs to be resolved
      let tempData  = assignedOrders?.length ? [...assignedOrders] : []
      let tempAvailableOrders = availableOrders?.length ? [...availableOrders] : []
      // const orderIndex = tempAvailableOrders?.findIndex(td => td?._id === orderId)

      // console.log({orderIndex})
      
        // console.log(availableOrders)
        tempData.push({
          ...tempAvailableOrders[orderIndex],
          orderStatus: 'ASSIGNED',
          isRiderAssigned: true,
          assignedAt: assignedAt,
          ordeData: {
            ...tempAvailableOrders[orderIndex]?.orderData,
            orderStatus: 'ASSIGNED',
          isRiderAssigned: true,
          assignedAt: assignedAt,
          }
        })
      

      tempAvailableOrders[orderIndex]['orderData']['isRiderAssigned'] = true
      setDataAssigned({riderOrders: tempData})
      setAvailableOrders(tempAvailableOrders)
      toast('Assigned scuccessfully', 'success')
      
    }).catch(err => {
      console.log(err)
      toast("Failed to assign", 'error')
      // FlashMessage({message: err?.response?.data?.error})
    })
    .finally(() => setLoadingAssignOrder(false))
  }

  async function onCompleted(result) {
    if (result.assignOrder) {
    }
  }

  function onError({ graphQLErrors, networkError }) {
    let message = 'Unknown error occured'
    if (networkError) message = 'Internal Server Error'
    if (graphQLErrors) message = graphQLErrors.map(o => o.message).join(', ')

    FlashMessage({ message: message })
  }

  // return {
  //   active,
  //   navigation,
  //   time,
  //   mutateAssignOrder,
  //   loadingAssignOrder,
  //   updatingOrderStatus,
  //   setUpdatingOrderStatus,
  //   ongoingOrders,
  //   setOngoingOrders,
  //   currentRiderStatus,
  //   setCurrentRiderStatus,
  //   currentLiveOrderIndex, 
  //   setCurrentLiveOrderIndex
  // }

  return (
    <orderContext.Provider
      value={{
        time,
        mutateAssignOrder,
        loadingAssignOrder,
        updatingOrderStatus,
        setUpdatingOrderStatus,
        ongoingOrders,
        setOngoingOrders,
        currentRiderStatus,
        setCurrentRiderStatus,
        currentLiveOrderIndex,
        setCurrentLiveOrderIndex,
        delayedOrder,
        setDelayedOrder,
        delayedLoading,
        setDelayedLoading,
        displayVerifyOtp,
        setDisplayVerifyOtp,
        deliveryOtp,
        setDeliveryOtp,
        otpVerified,
        setOtpVerified,
        chatMessages, 
        setChatMessages,
        cancelledOrder,
        setCancelledOrder
     }}>
      {children}
    </orderContext.Provider>
  )
}



export const orderConsumer = orderContext.Consumer
export const useOrder = () => useContext(orderContext)
export default orderContext
