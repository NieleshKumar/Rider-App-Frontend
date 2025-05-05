import { ActivityIndicator, Dimensions, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import WalletScreenBg from '../../components/ScreenBackground/WalletScreenBg'
import styles from './style'
import Amount from '../../components/Amount/Amount'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { useNavigation } from '@react-navigation/native'
import UserContext from '../../context/user'
import Spinner from '../../components/Spinner/Spinner'
import { MIN_WITHDRAW_AMOUNT, rupeeSymbol } from '../../utilities/constants'
import ConfigurationContext from '../../context/configuration'
import { scale } from '../../utilities/scaling'
import { Icon } from 'react-native-elements'
import colors from '../../utilities/colors'
import { useAccountApi } from '../Account/useAccountApi'
import { AuthContext } from '../../context/auth'
import { toast } from '../../utilities/commonUtilities'
import profileContext from '../../context/profile'
import AsyncStorage from '@react-native-async-storage/async-storage'
const { width, height } = Dimensions.get('window')

const Wallet = () => {
  const navigation = useNavigation()
  const { loadingProfile, errorProfile, dataProfile } = useContext(UserContext)
  const {
    loading,
} = useContext(profileContext)
  const { userData, setUserData } = useContext(AuthContext)
  const {refreshWallet} = useAccountApi()

  const handleRefreshWallet = () => {
    refreshWallet()
    .then(async res => {
      // console.log(res)
      let newData = {
        ...userData,
        balance: res?.balance
        
      }
      setUserData(newData)
      await AsyncStorage.setItem('dataProfile', JSON.stringify(newData))
    }).catch(err => {
      // console.log(err)
      toast('Failed to refresh wallet', 'error')
    })
  }

  // eslint-disable-next-line no-undef
  if (loadingProfile) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Spinner />
      </View>
    )
  }

  if (errorProfile) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TextDefault bold H5>
          Error occured while fetching rider profile
        </TextDefault>
      </View>
    )
  }

  return (
    <WalletScreenBg>
      <View
        style={{
          flex: 1,
          justifyContent: 'space-between',
          paddingTop: 10
        }}>
        <Amount
          text="Wallet Cash"
          amount={dataProfile?.balance ? dataProfile?.balance?.toFixed(2): "N/A"}
          shadow
          icon
          disabled={false}
          bg
        />
        <TouchableOpacity
            onPress={handleRefreshWallet}
            activeOpacity={0.8}
            style={[styles.btn, styles.withdrawBtn, styles.refreshBtn]}>
             {loading ? <ActivityIndicator color={colors.white} /> :
             
             <Icon name="refresh" type="font-awesome" size={scale(20)} color={colors.white} />}
            <TextDefault bolder H5 center style={{marginLeft: scale(10)}}>
              Refresh
            </TextDefault>
          </TouchableOpacity>
          <View style={styles.textView}>
          <TextDefault bold H5>
           Money will be sent to bank account by{' '}
          </TextDefault>
          <TextDefault H4 bolder>
            12 AM
          </TextDefault>
        </View>
        {/* <View style={styles.textView}>
          <TextDefault bold H5>
            Min amount for withdrawl is{' '}
          </TextDefault>
          <TextDefault H4 bolder>
            {rupeeSymbol} {MIN_WITHDRAW_AMOUNT.toFixed(2)}
          </TextDefault>
        </View> */}
        {/* <View style={styles.btnView}>
          <TouchableOpacity
            onPress={() => navigation.navigate('Withdraw')}
            activeOpacity={0.8}
            style={[styles.btn, styles.withdrawBtn]}>
            <TextDefault bolder H5 center>
              Withdraw Money
            </TextDefault>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              navigation.navigate('WalletHistory', { prevBtn: 'walletHistory' })
            }
            activeOpacity={0.8}
            style={[styles.btn, styles.historyBtn]}>
            <TextDefault bolder H5 center>
              Wallet History
            </TextDefault>
          </TouchableOpacity>
        </View> */}
      </View>
    </WalletScreenBg>
  )
}

export default Wallet
