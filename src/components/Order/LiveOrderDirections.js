import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import LiveOrderMapView from './LiveOrderMapView'
import LiveOrderInfo from './LiveOrderInfo'
import LiveOrderInfoNew from './LiveOrderInfoNew'

const LiveOrderDirections = () => {
  return (
    <View style={{flex: 1, backgroundColor: 'white'}}>
      {/* <LiveOrderMapView /> */}
      <LiveOrderInfoNew />
    </View>
  )
}

export default LiveOrderDirections

const styles = StyleSheet.create({})