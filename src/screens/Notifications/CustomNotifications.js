import { Button, StyleSheet, Text, View } from 'react-native'
import React, { useEffect } from 'react'
import {PermissionsAndroid} from 'react-native';
import messaging from '@react-native-firebase/messaging'
import { onDisplayNotification } from '../../utilities/displayNotificationUtil';
  

const CustomNotifications = ({navigation}) => {
  PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS);

  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Button title="Display Notification" onPress={() => onDisplayNotification()} />
      <Button title="settings" onPress={() => navigation.navigate('Settings')} />
      <Button title="Orders" onPress={() => navigation.navigate('Orders')} />
    </View>
  )
}

export default CustomNotifications

const styles = StyleSheet.create({})