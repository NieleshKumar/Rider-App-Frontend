import React from 'react'
import { View, StatusBar, Image, Dimensions } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import styles from './style'
import colors from '../../utilities/colors'
import { useNavigation } from '@react-navigation/native'
import images from '../../utilities/images'
import { Icon } from 'react-native-elements'
const { height } = Dimensions.get('window')
const WalletScreenBg = ({ children, backBtn = false }) => {
  const navigation = useNavigation()
  const insets = useSafeAreaInsets()
  return (
    <View style={[styles.flex, styles.bgColor, { paddingTop: insets.top }]}>
      <StatusBar
        backgroundColor={styles.bgColor.backgroundColor}
        barStyle="dark-content"
      />
      <View style={styles.container}>
        {backBtn && (
          <View style={styles.icon}>
            <Icon
              onPress={() => navigation.goBack()}
              name="chevron-back"
              type='ionicon'
              size={24}
              color={colors.white}
            />
          </View>
        )}
        <Image
          source={images.WalletBg}
          style={styles.walletImage}
          height={height / 3}
          width={250}
        />
        <View style={styles.innerContainer}>{children}</View>
      </View>
    </View>
  )
}

export default WalletScreenBg
