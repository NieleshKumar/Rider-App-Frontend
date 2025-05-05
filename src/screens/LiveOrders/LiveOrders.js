import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LiveOrderDirections from '../../components/Order/LiveOrderDirections'
import OrderOtp from './OrderOtp'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import { scale } from '../../utilities/scaling'

const LiveOrders = () => {
  return (
    <View style={{
      height: 100,
      flex: 1
    }}>
      <View style={{
        position: 'absolute',
        top: scale(5),
        left: 0,
        zIndex: 100
      }}>

      <BackButton icon='leftArrow'/>
      </View>
     <LiveOrderDirections />
    </View>
  )
}

export default LiveOrders

const styles = StyleSheet.create({})