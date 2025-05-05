import React, { useContext } from 'react'
import { View, Platform, Switch, ImageBackground, Linking } from 'react-native'
import NavItem from './NavItem/NavItem'
import Profile from './Profile/Profile'
import i18n from '../../../i18n'
import styles from './styles'
import TextDefault from '../Text/TextDefault/TextDefault'
import colors from '../../utilities/colors'
import useSidebar from './useSidebar'
import { useNavigation } from '@react-navigation/native'
import { AuthContext } from '../../context/auth'
import { useUserContext } from '../../context/user'
import images from '../../utilities/images'

function SidebBar({navigation}) {
  const { logout, isEnabled, toggleSwitch, datas } = useSidebar()
  const { userData} = useContext(AuthContext)
  const { online } = useUserContext()
  // const  navigation = useNavigation()
  return (
    <ImageBackground
      source={images.rider}
      height={200}
      width={200}
      style={styles.image}>
      <View style={styles.flex}>
        <View style={[styles.topContainer, styles.opacity, { flex: 4 }]}>
          <Profile />
        </View>
        <View style={[styles.opacity, { flex: 4 }]}>
          <View style={styles.rowDisplay}>
            <TextDefault textColor={colors.white} H4 bolder>
              {i18n.t('status')}
            </TextDefault>
            <View style={styles.row}>
              <TextDefault
                H5
                bold
                textColor={colors.primary}
                style={styles.online}>
                {online ? 'ONLINE' : 'OFFLINE'}
              </TextDefault>
              {/* <Switch
                trackColor={{
                  false: colors.fontSecondColor,
                  true: colors.primary
                }}
                thumbColor={isEnabled ? colors.headerBackground : '#f4f3f4'}
                ios_backgroundColor="#3e3e3e"
                onValueChange={toggleSwitch}
                value={isEnabled}
                style={{ marginTop: Platform.OS === 'android' ? -12 : -5 }}
              /> */}
            </View>
          </View>
          {datas.map((data, ind) => (
            <View key={ind} style={styles.item}>
              <NavItem
                onPress={() =>{
                  navigation.navigate(data.navigateTo, {
                    id: `support-${userData?._id}`, orderNumber:"support"
                  })
                }
                  // Linking.canOpenURL(data.navigateTo).then(() => {
                  //   Linking.openURL(data.navigateTo)
                  // })
                }
                icon={data.icon}
                title={data.title}
                type={data?.type}
              />
            </View>
          ))}
        </View>
        <View style={[styles.opacity, { flex: 2 }]}>
          <NavItem onPress={() => logout()} icon="sign-out" title="Logout" />
        </View>
      </View>
    </ImageBackground>
  )
}
export default SidebBar
