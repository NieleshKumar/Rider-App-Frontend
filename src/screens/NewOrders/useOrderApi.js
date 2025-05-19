import { useContext, useState } from "react"
import useApiClient from "../../utilities/ApiConstants"
import { AuthContext } from "../../context/auth"
import { FlashMessage } from "../../components/FlashMessage/FlashMessage"
import { useNavigation } from "@react-navigation/native"
import * as Location from 'expo-location';
import {useOrder} from "../../components/Order/useOrder"
import messaging from '@react-native-firebase/messaging'
import { getGeoLocation, getLocation } from "../../utilities/utils"
import profileContext from "../../context/profile"
import { toast } from "../../utilities/commonUtilities"
import UserContext, { useUserContext } from "../../context/user"
import { convertToRiderData } from "../../utilities/orderConverter"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { NO_RESPONSE_FINE, rupeeSymbol } from "../../utilities/constants"

const useOrderApi = () => {

    const {ApiClient} = useApiClient()
    const { token , userData, setUserData, logout} = useContext(AuthContext)
    const { updatingOrderStatus, setUpdatingOrderStatus, delayedLoading,
      setDelayedLoading} = useOrder()
      const {ongoingOrders, setOngoingOrders} = useUserContext()
      const {
        assignedOrders, availableOrders, setDataAssigned,
        setErrorAssigned
      } = useContext(UserContext)
    const [loading, setLoading] = useState(false)
    const navigation = useNavigation()
    const { reportIssue, setReportIssue, setUserAlert } = useContext(profileContext)
   

    const continueRide = async (orderId) => {
      setDelayedLoading(true)
      return new Promise((resolve, reject) => {
        ApiClient.put('/orders/continueOrder', {
          riderId: userData?._id,
          orderId: orderId
        }).then(res =>{ 
          setDelayedLoading(false)
          resolve(true)
        }).catch(err => {
          setDelayedLoading(false)
          resolve(false)
        })
      })
    }
    const cancelRide = async ({
      orderId,
      contactNumber
    }) => {
      setDelayedLoading(true)
      const currentLocation = await getGeoLocation()
      return new Promise((resolve, reject) => {
        ApiClient.put('/orders/cancelRide', {
          riderId: userData?._id,
          orderId: orderId,
          currentLocation,
          contactNumber
        }).then(res =>{ 
          setDelayedLoading(false)
          resolve(true)
        }).catch(err => {
          setDelayedLoading(false)
          resolve(false)
        })
        })
    }
    const reportAndCancelRide = async () => {
      setDelayedLoading(true)
      return new Promise(async (resolve, reject) => {
        // const {riderId, orderId, order, orderStatus, multiOrder, packageStatus} = body
        const currentLocation = await getGeoLocation()
        ApiClient.post('/orders/reportAndCancelRide', {
          riderId: userData?._id,
          order: ongoingOrders,
          reportIssue,
          currentLocation,
          userInfo: userData,
          appType: 'rider',
          riderId: userData?._id,
          timeStamp: new Date().valueOf(),
          latitude: currentLocation?.[1],
          longitude: currentLocation?.[0],
          location: {
            latitude: currentLocation?.[1],
            longitude: currentLocation?.[0]
          },
          contactNumber: reportIssue?.contactNumber

        }).then(res =>{ 
          setDelayedLoading(false)
          resolve(true)
        }).catch(err => {
          setDelayedLoading(false)
          resolve(false)
        })
        })
    }

    const verifyOrderOtp = async (orderId, otp) => {
      setDelayedLoading(true)
      return new Promise((resolve, reject) => {
        ApiClient.post('/orders/verifyDeliveryOtp', {
          riderId: userData?._id,
          otp: otp,
          orderId: orderId
        }).then(res =>{ 
          setDelayedLoading(false)
          resolve(res.status === 200)
        }).catch(err => {
          setDelayedLoading(false)
          resolve(false)
        })
        })
    }

    const verifyTransferOtp = async (orderId, otp) => {
      setDelayedLoading(true)
      return new Promise((resolve, reject) => {
        ApiClient.put('/orders/verifyTransferOtp', {
          riderId: userData?._id,
          otp: otp,
          orderId: orderId
        }).then(res =>{ 
          setDelayedLoading(false)
          resolve(res)
        }).catch(err => {
          setDelayedLoading(false)
          resolve(false)
        })
        })
    }

  const acceptOrder = async (orderData) => {
    const payload = {
      riderId: userData?._id,
      orderId: orderData?._id,

      orderData,
      riderFcm: await messaging().getToken()
    }
    // setUpdatingOrderStatus(true)
    return new Promise((resolve, reject) => {

      ApiClient.put('/orders/riderAcceptOrder', payload)
        .then(res => {
          // console.log(res.data)
          resolve(true)
          // navigation.navigate('Home')
        })
        .catch(err => {
          console.log(err)
          resolve(true)
          toast('Failed to update availability', 'error')
        })
        .finally(() => setUpdatingOrderStatus(false))
    })
  }
  const acceptMultiOrder = async (orderData, orderId) => {
    // console.log(orderData)
    const payload = {
      riderId: userData?._id,
      orderId,

      orderData,
      riderFcm: await messaging().getToken()
    }
    // setUpdatingOrderStatus(true)
    return new Promise((resolve, reject) => {

      ApiClient.put('/orders/riderAcceptMultiOrder', payload)
        .then(res => {
          // console.log(res.data)
          resolve(true)
          // navigation.navigate('Home')
        })
        .catch(err => {
          console.log(err)
          resolve(true)
          FlashMessage({ message: 'Failed to update availability' })
        })
        .finally(() => setUpdatingOrderStatus(false))
    })
  }


  const rejectOrder = async ({orderData, type='reject'}) => {
    setUpdatingOrderStatus(true)
    ApiClient.put('/orders/riderRejectOrder', {
      _id: userData?._id,
      orderData,
      type,
      orderId: orderData?._id,
      riderId: userData?._id,
    })
      .then(res => {
        let tempUser = userData
        let rejections = tempUser?.rejections ?? []
        tempUser= {...tempUser, rejections:[...rejections, {orderId: orderData?._id, time: new Date().valueOf() }]}
        setUserData(tempUser)
        AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
        setUserAlert({message: `${rupeeSymbol} ${NO_RESPONSE_FINE} has been deducted from wallet \n Reason: No Response on order ${orderData?.orderId}`});
        navigation.navigate('Home')
      })
      .catch(err => {
        FlashMessage('Failed to update availability')
      })
      .finally(() => setUpdatingOrderStatus(false))
  }
  const rejectMultiOrder = async (orderData, orderId) => {
    setUpdatingOrderStatus(true)
    ApiClient.put('/orders/riderRejectMultiOrder', {
      riderId: userData?._id,
      orderData,
      orderId,
    })
      .then(res => {
        navigation.navigate('Home')
      })
      .catch(err => {
        FlashMessage('Failed to update availability')
      })
      .finally(() => setUpdatingOrderStatus(false))
  }
      
  const noResponseOrder = async ({orderData, orderType}) => {
    setUpdatingOrderStatus(true)
    ApiClient.put('/orders/riderNoResponseOrder', {
      _id: userData?._id,
      orderData,
      orderId: orderData?.id,
      orderType: orderType
    })
      .then(res => {
        navigation.navigate('Home')
      })
      .catch(err => {
        FlashMessage('Failed to update availability')
      })
      .finally(() => setUpdatingOrderStatus(false))
  }

  const getRiderOrders = async (orderId) => {
    setUpdatingOrderStatus(true)
    ApiClient.get(`orders/riderOrders/${userData?._id}`)
    .then(res => {
      const cData = convertToRiderData(res?.data?.riderOrders)
      setDataAssigned( {
        riderOrders: cData,
        orderRoute: res?.data?.orderRoute
        // riderOrders: []
       })
    })
    .catch((err) => {
      console.log(err)
      setErrorAssigned(err?.message)
    })
    .finally(() => setUpdatingOrderStatus(false))
  }

  const getOrderInfo = async (orderId) => {
    setUpdatingOrderStatus(true)
    ApiClient.get(`orders/orderInfo/${orderId}`)
    .then(res => {
      console.log(res.data?.order, 266)
      return res.data?.order
    })
    .catch((err) => {
      console.log(err)
      setErrorAssigned(err?.message)
    })
    .finally(() => setUpdatingOrderStatus(false))
  }
      
    const updateOrder = async(orderId, route) => {
      setUpdatingOrderStatus(true)
      return new Promise((resolve, reject) => { 
        ApiClient.put(`/orders${route}`, {
          riderId: userData?._id,
          orderId: orderId,
        }).then(res => {
          // console.log(res.data)
          setUpdatingOrderStatus(false)
          resolve(true)
        }).catch(err => {
          console.log({err})
          setUpdatingOrderStatus(false)
          resolve(false)
        })
       })
    }

    const saveReportedIssue = () => {
      setLoading(true)
      return new Promise((resolve, reject) => { 
        ApiClient.post('/general/reportIssue', {
          userInfo: userData,
          appType: 'rider',
          reportIssue,
          timeStamp: new Date().valueOf()
          
        }).then(res => {
          setLoading(false)
          resolve(res)
        }).catch(err => {
          setLoading(false)
          reject(false)
        })
       })
    }
   

    return {
        acceptOrder,
        rejectOrder,
        updateOrder,
        continueRide,
        cancelRide,
        verifyOrderOtp,
        reportAndCancelRide,
        // searchOrders,
        verifyTransferOtp,
        acceptMultiOrder,
        rejectMultiOrder,
        noResponseOrder,
        saveReportedIssue,
        getRiderOrders,
        getOrderInfo
    }
}

export default useOrderApi