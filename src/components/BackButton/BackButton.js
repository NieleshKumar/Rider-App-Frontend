import React from 'react'
import { Pressable } from 'react-native'
// import { Icon } from 'react-native-elements'
import { useNavigation } from '@react-navigation/native'
import { StyleSheet, Platform, NativeModules } from 'react-native'
import { scale } from '../../utilities/scaling'
import { Icon } from 'react-native-elements'

export default function BackButton() {
  const navigation = useNavigation()
  return (
    <Pressable
      style={styles.container}
      onPress={() => {
        // try {
          if(navigation.canGoBack()){

            navigation.goBack()
          }else{

            navigation.replace('Home',{
              screen: 'Orders'
            })
          }
        // } catch (error) {
        // }
      }}>
      <Icon name="chevron-left" type="font-awesome" color="white" size={20} />
    </Pressable>
  )
}



const STATUSBAR_HEIGHT = Platform.OS === 'ios' ? 20 : scale(20)
const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: STATUSBAR_HEIGHT + 20,
    left: 20,
    backgroundColor: 'black',
    width: 30,
    height: 30,
    zIndex: 9999,
    elevation: 9999,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

