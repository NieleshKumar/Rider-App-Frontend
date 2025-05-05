import React, { useContext, useEffect, useState } from 'react'
import { View, StatusBar, Image } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './style'
import LabeledSwitch from '../LabeledSwitch/LabeledSwitch'
import { scale } from '../../utilities/scaling'
import UserContext, { useUserContext } from '../../context/user'
import { AuthContext } from '../../context/auth'
import TextDefault from '../Text/TextDefault/TextDefault'
import { toast } from '../../utilities/commonUtilities'

const ScreenBackground = ({ children, showOnlineSwitch = true }) => {
  // const [online , setOnline] = useState(false)
  const { online , setOnline, lastRide, setLastRide, updateLastRide, updateAvailability, ongoingOrders} = useUserContext()
  const { token , userData, setUserData, logout} = useContext(AuthContext)

  const changeAvailability = (value) => {
    if(ongoingOrders?.length){
      toast("Live order in progress")
      return
    }
    updateAvailability(value)
  }

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <StatusBar
        backgroundColor={styles.bgColor.backgroundColor}
        barStyle="dark-content"
      />
      <View style={styles.container}>
        <View style={{
          alignSelf: 'flex-end',
          justifyContent: 'flex-end',
          paddingLeft: scale(20),
          marginBottom: scale(20)
        }}>
        {/* {showOnlineSwitch && ['AVAILABLE', 'OFFLINE']?.includes(userData?.status)  ? <LabeledSwitch
          onText='Online'
          offText='Offline'
          value={online}
          setValue={updateAvailability}
        /> : null}
        {showOnlineSwitch && !['AVAILABLE', 'OFFLINE']?.includes(userData?.status)  ? 
        <>
        <View style={{ alignItems: 'flex-end'}}>
        <LabeledSwitch
          onText='Last ride'
          offText='Available'
          value={lastRide}
          setValue={updateLastRide}
          /> 
        <TextDefault bold H5 style={{margin: scale(10)}}>Click to {lastRide ? "clear" : "set"} Last ride</TextDefault>
        </View>
          </>
        : null} */}
          <LabeledSwitch
            onText='Online'
            offText='Offline'
            value={online}
            setValue={changeAvailability}
          />
        </View>
        
        {children}
      </View>
    </SafeAreaView>
  )
}

export default ScreenBackground
