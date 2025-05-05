import React, { useContext, useEffect, useRef, useState } from 'react'
import {
  requestForegroundPermissionsAsync,
  watchPositionAsync,
  LocationAccuracy
} from 'expo-location'
import { useQuery, gql } from '@apollo/client'
import { profile, riderOrders } from '../apollo/queries'

import { updateLocation } from '../apollo/mutations'
import {
  subscriptionZoneOrders,
  subscriptionAssignRider
} from '../apollo/subscriptions'
import { useLocationContext } from './location'
import axios from 'axios'
import { backendUrl } from '../utilities/constants'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { fakeData } from '../utilities/fakeData'
import { AuthContext } from './auth'
import useApiClient from '../utilities/ApiConstants'
import { FlashMessage } from '../components/FlashMessage/FlashMessage'
import { convertToRiderData } from '../utilities/orderConverter'
import * as Location from 'expo-location';
import { getGeoLocation, getLocation } from '../utilities/utils'
import messaging from '@react-native-firebase/messaging'
import { useprofileContext } from './profile'
import { toast } from '../utilities/commonUtilities'
import { getOnGoingOrders } from '../utilities/orderUtilities'


const UserContext = React.createContext({})

const getUserProfile = async() => {
  const data = await AsyncStorage.getItem('dataProfile')
  return data ? JSON.parse(data) : null
  
}

export const UserProvider = props => {
  const locationListener = useRef(null)
  const { token , userData, setUserData, logout} = useContext(AuthContext)
const { locationPermission } = useLocationContext()
  const [loadingProfile, setLoadingProfile] = useState(false)
  const [errorProfile, setErrorProfile] = useState(false)
  const [dataProfile, setDataProfile] = useState(userData)
  const [loadingAssignOrder, setLoadingAssignOrder] = useState(false)

  const { setUserAlert} = useprofileContext()
  const {ApiClient} = useApiClient()
  // const {
  //   // loading: loadingProfile,
  //   // error: errorProfile,
  //   // data: dataProfile
  // } = useQuery(PROFILE, {
  //   fetchPolicy: 'network-only',
  //   onCompleted,
  //   pollInterval: 10000,
  //   onError: error1
  // })

  const [loadingAssigned, setLoadingAssigned] = useState(false)
  const [errorAssigned, setErrorAssigned] = useState(false)
  const [networkStatusAssigned, setNetworkStatusAssigned] = useState(false)
  const [online, setOnline] = useState(userData?.available ? true : false)
  const [lastRide, setLastRide] = useState(userData?.lastRide)
  const [ongoingOrders, setOngoingOrders] = useState(getOnGoingOrders(dataAssigned))
  const [myOrdersLength, setMyOrderslength] = useState(
    dataAssigned?.riderOrders?.filter(
      o =>
        (o.orderStatus === 'ASSIGNED' || o.orderStatus === 'PICKED') &&
        !o.isPickedUp
    ).length
  )


  useEffect(() => {
    if(errorProfile){
      logout()
    }
  },[errorProfile])

  useEffect(() => {
    setDataProfile(userData)
    if(userData?.available !== online){
      setOnline(userData?.available)
    }
    
    if(userData?.lastRide !== lastRide){
      setLastRide(userData?.lastRide)
    }
  },[userData])


  // const {
  //   client,
  //   // loading: loadingAssigned,
  //   // error: errorAssigned,
  //   data: dataAssigned2,
  //   networkStatus: networkStatusAssigned,
  //   subscribeToMore,
  //   refetch: refetchAssigned
  // } = useQuery(RIDER_ORDERS, {
  //   onCompleted,
  //   onError: error2,
  //   fetchPolicy: 'network-only',
  //   notifyOnNetworkStatusChange: true
  //   // pollInterval: 15000
  // })

  const refetchAssigned = () => {

  }

  let unsubscribeZoneOrder = null
  let unsubscribeAssignOrder = null

  const [dataAssigned, setDataAssigned] = useState([]) 
  const [availableOrders, setAvailableOrders] = useState([])

  const searchOrders = async() => {
    
    setLoadingAssigned(true)
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setUserAlert({message: 'Permission to access location was denied!!'});
        return;
      }
  
      let location = await getGeoLocation(); 

      
      // setLocation(location);
      ApiClient.post('/orders/searchOrders',{
        _id: userData?._id,
        location: {
          latitude : location[1],
          longitude : location[0]
        }
      }).then(res => {
        
        const cData = convertToRiderData(res?.data?.results)
        if(!cData?.length){
          setUserAlert({message: "No Orders Available in your area!!", type: "warning", title: "Info",  show: true})
        }
        setAvailableOrders(cData)
         
      })
      .catch((err) => {setUserAlert({message: "An Error occured. please try again"})})
      .finally(() => setLoadingAssigned(false))
    } catch (error) {
      setUserAlert({message: JSON.stringify(error)});
    }
   
  }
  
  const mutateAssignOrder = async (orderId, orderIndex=0, order=null) => {
    if(!availableOrders?.length){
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
      let assignedOrders = dataAssigned?.riderOrders
      let tempData  = assignedOrders?.length ? [...assignedOrders] : []
      let tempAvailableOrders = availableOrders?.length ? [...availableOrders] : []
      // const orderIndex = tempAvailableOrders?.findIndex(td => td?._id === orderId)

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

  const updateAvailability = async(value) => {
    setLoadingAssigned(true)
    ApiClient.put('/rider/availability',{
      _id: userData?._id,
      available: value,

      location:  await getLocation(),
      fcmToken: await messaging().getToken()
    })
    .then(async res => {
      setOnline(value)
      let tempUser = {
        ...userData,
        available: value,
        status: value ? 'AVAILABLE' : 'OFFLINE'
      }
      setUserData(tempUser)
      await AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
    })
    .catch(err => {
      toast('Failed to update availability', 'error')
      // setOnline(!online)
    })
    .finally(() => setLoadingAssigned(false))
  }

  const updateLastRide = async(value) => {
    
    setLoadingAssigned(true)
    
    ApiClient.put('/rider/lastRide',{
      _id: userData?._id,
      lastRide: value
    })
    .then(res => {
      
      setLastRide(value)
      setUserData({
        ...userData,
        lastRide: value
      })
    })
    .catch(err => {
      FlashMessage('Failed to update availability')
      
    })
    .finally(() => {
      
      setLoadingAssigned(false)
    })
  }

  const setData = async () => {
    // let storedOrder = await AsyncStorage.getItem('ongoingOrder')
    // storedOrder = JSON.parse(storedOrder)
    // if(storedOrder?.length) {
    //   setLoadingAssigned(false)
    //   return
    // }
    setLoadingAssigned(true)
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
    .finally(() => setLoadingAssigned(false))
    // console.log('ggf',data?.length)
  }

  useEffect( () => {
    if(!userData?._id){
      return
    }
    setData()
    // setDataAssigned({riderOrders: data})
  },[])


  const saveDataAssigned = async() => {
    await AsyncStorage.setItem('dataAssigned', JSON.stringify(dataAssigned))
  }

  useEffect(() => {
    setMyOrderslength(
      dataAssigned?.riderOrders?.length
    )
    setOngoingOrders(getOnGoingOrders(dataAssigned))
    saveDataAssigned()
  },[dataAssigned])

  const removeCancelledOrder = async (orderId) => {
    let riderOrders = dataAssigned?.riderOrders?.filter(item => item?._id !== orderId)
    setDataAssigned({
      riderOrders
    })
    // setOngoingOrders(getOnGoingOrders(dataAssigned))
    setMyOrderslength(
      riderOrders?.length
    )
  }

  const getChats = () => {
    setLoadingProfile(true)
    let riderId = userData?._id
    return new Promise((resolve, reject) => {
      ApiClient.post(`riderInfo/getChats`, {riderId})
      .then(async res => {
        let chats = [...res?.data?.chats]
        let tempUser = {...userData}
        tempUser['chats'] = chats
        setUserData(tempUser)
        await AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
        resolve(res)
      }).catch(err => {
        reject(err)
      }).finally(() => {
        setLoadingProfile(false)
      })
    })
  
  }


  return (
    <UserContext.Provider
      value={{
        loadingProfile,
        errorProfile,
        dataProfile,
        loadingAssigned,
        errorAssigned,
        setErrorAssigned,
        dataAssigned,
        assignedOrders:
          loadingAssigned || errorAssigned ? [] : dataAssigned.riderOrders,
        refetchAssigned,
        setDataAssigned,
        networkStatusAssigned,
        requestForegroundPermissionsAsync,
        online,
        setOnline,
        searchOrders,
        setDataProfile,
        lastRide,
        setLastRide,
        updateLastRide,
        availableOrders,
        setAvailableOrders,
        loadingAssignOrder,
        mutateAssignOrder,
        updateAvailability,
        myOrdersLength,
        ongoingOrders,
        setOngoingOrders,
        removeCancelledOrder,
        getChats
      }}>
      {props.children}
    </UserContext.Provider>
  )
}
export const UserConsumer = UserContext.Consumer
export const useUserContext = () => useContext(UserContext)
export default UserContext
