import {
  View,
  TextInput,
  TouchableOpacity,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  Dimensions
} from 'react-native'
import React, { useEffect, useState } from 'react'
import WalletScreenBg from '../../components/ScreenBackground/WalletScreenBg'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import Amount from '../../components/Amount/Amount'
import colors from '../../utilities/colors'
import styles from './style'
import Spinner from '../../components/Spinner/Spinner'
import { useWithdrawRequestApi } from './useWithdrawRequestApi'
import * as LocalAuthentication from 'expo-local-authentication';
import { MIN_WITHDRAW_AMOUNT, rupeeSymbol } from '../../utilities/constants'
import images from '../../utilities/images'

const { height } = Dimensions.get('window')

const Withdraw = () => {
  const {
    requestSent,
    dataProfile,
    error,
    loading,
    onSubmit,
    amount,
    setAmount,
    setError
  } = useWithdrawRequestApi()


  const [biometricType, setBiometricType] = useState(null);

  const checkBiometricSupport = async () => {
    const supported = await LocalAuthentication.hasHardwareAsync();
    if (supported) {
      const biometricType = await LocalAuthentication.supportedAuthenticationTypesAsync();
      setBiometricType(biometricType);
    }
  };

  const authenticate = async () => {
    return new Promise(async(resolve, reject) => { 
      
      const isAuthenticated = await LocalAuthentication.authenticateAsync();
      if (isAuthenticated.success) {
        resolve(true)
        console.log('Authentication successful!');
      } else {
        console.log('Authentication failed!');
        setError("Device should be protected with screen lock to request money")
        resolve(false)
      }
     })
  };

  const handleWithdraw = () => {
    if(amount < MIN_WITHDRAW_AMOUNT){
      setError(`Minimum withdraw amount is ${rupeeSymbol} ${MIN_WITHDRAW_AMOUNT}`)
      return
    }
    authenticate().then(res => {
      if(res){
        onSubmit()
        console.log('withdrawing money')
      }else{
        console.log('cancelled')

      }
    })
  }

  useEffect(() => {
    setError(null)
  },[amount])
  useEffect(() => {
    checkBiometricSupport()
  },[])

  return (
    <WalletScreenBg backBtn>
      {requestSent ? (
        <View style={styles.sentView}>
          <TextDefault bolder H2 center>
            Request Sent
          </TextDefault>
          <View style={styles.imageView}>
            <Image
              source={images.DoneIcon}
              height={30}
              width={30}
              style={styles.image}
            />
          </View>
          <TextDefault H4 center bold textColor={colors.fontSecondColor}>
            Your request for money withdrawl has been sent. Check your email for
            further details.
          </TextDefault>
        </View>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ height: height * 0.7 }}>
          <KeyboardAvoidingView behavior="position" style={{ flex: 1 }}>
            <Amount
              text="Available Amount"
              center
              amount={dataProfile?.balance?.toFixed(2)}
            />
            <View style={styles.inputView}>
              <TextInput
                placeholder={`${rupeeSymbol}0.00`}
                value={amount}
                keyboardType='number-pad'
                onChangeText={text => setAmount(parseFloat(text))}
                style={[styles.textInput, error && styles.errorInput]}
              />
              <TextDefault
                style={styles.inputText}
                H4
                textColor={
                  error ? colors.textErrorColor : colors.fontSecondColor
                }>
                {error || 'Enter amount'}
              </TextDefault>
            </View>
            <View style={styles.btnView}>
              {loading ? (
                <Spinner size="small" />
              ) : (
                <TouchableOpacity
                  onPress={handleWithdraw}
                  style={styles.btn}
                  activeOpacity={0.7}>
                  <TextDefault textColor={colors.white} center H5 bolder>
                    Confirm Withdraw
                  </TextDefault>
                </TouchableOpacity>
              )}
            </View>
          </KeyboardAvoidingView>
        </ScrollView>
      )}
    </WalletScreenBg>
  )
}

export default Withdraw
