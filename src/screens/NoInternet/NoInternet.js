import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import ScreenBackground from '../../components/ScreenBackground/ScreenBackground'
import { alignment } from '../../utilities/alignment'
import { scale } from '../../utilities/scaling'
import images from '../../utilities/images'

const NoInternet = () => {
  return (
    <ScreenBackground showOnlineSwitch={false}>
    {/* <View style={{
        flex:1,
        justifyContent: 'center',
        alignItems: 'center'
    }}> */}
      <Image
          source={images.NoInternetGreen}
          style={styles.image}
        //   height={150}
        //   width={250}
        />
    {/* </View> */}
    </ScreenBackground>
  )
}

export default NoInternet

const styles = StyleSheet.create({

    image: {
        alignSelf: 'center',
    height: scale(150),
    width: scale(250),
    ...alignment.MBlarge,
    ...alignment.MTmedium
    }
})