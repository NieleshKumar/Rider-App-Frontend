import React, { useLayoutEffect, useState, useContext, useEffect } from 'react'
import { useNavigation, useRoute } from '@react-navigation/native'
import UserContext from '../../context/user'
import getEnvVars from '../../../environment'
import { useLocationContext } from '../../context/location'
import { Icon } from 'react-native-elements'

const useOrderDetail = () => {
  const navigation = useNavigation()
  const route = useRoute()
  const [orderID] = useState(route.params?.itemId)
  const { assignedOrders, loadingAssigned, avaialableOrders } = useContext(UserContext)
  const [order, setOrder] = useState(route.params?.order)
  const { GOOGLE_MAPS_KEY } = getEnvVars()
  const { location } = useLocationContext()

  const [distance, setDistance] = useState(null)
  const [duration, setDuration] = useState(null)

  useLayoutEffect(() => {
    navigation.setOptions({
      headerRight: null,
      headerTitle: null,
      headerLeft: () => (
        <Icon
          onPress={() => navigation.navigate('Home')}
          name="chevron-back"
          type="ionicon"
          size={24}
          color="black"
        />
      )
    })
  }, [navigation])
  useEffect(() => {
    if (!loadingAssigned) {
      let thisOrder = assignedOrders.find(o => o._id === orderID)
      if(!thisOrder) {
        thisOrder = avaialableOrders?.find(o => o._id === orderID)
      }
      setOrder(thisOrder)
    }
  }, [loadingAssigned, assignedOrders, avaialableOrders])
  const deliveryAddressPin = {
    label: 'Delivery Address',
    location: {
      latitude: +order?.deliveryAddress?.location?.coordinates?.[1] || 0,
      longitude: +order?.deliveryAddress?.location?.coordinates?.[0] || 0
    }
  }
  const restaurantAddressPin = {
    label: 'Restaurant Address',
    location: {
      latitude: +order?.restaurant?.location?.coordinates?.[1] || 0,
      longitude: +order?.restaurant?.location?.coordinates?.[0] || 0
    }
  }
  const locationPin = {
    label: 'Current Location',
    location: {
      latitude: +location?.latitude || 0,
      longitude: +location?.longitude || 0
    }
  }
  return {
    locationPin,
    restaurantAddressPin,
    deliveryAddressPin,
    GOOGLE_MAPS_KEY,
    distance,
    setDistance,
    duration,
    setDuration,
    loadingAssigned,
    route,
    navigation,
    orderID,
    order
  }
}

export default useOrderDetail
