import React, { useEffect, useRef, useState } from 'react'
import {
  View,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from '../SignUp/styles'
import colors from '../../utilities/colors'
import i18n from '../../../i18n'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import Spinner from '../../components/Spinner/Spinner'
import useLogin from './useLogin'
import useLoginApi from './useLoginApi'
import { scale } from '../../utilities/scaling'
import OTPTextInput from 'react-native-otp-textinput'
import { useNavigation } from '@react-navigation/native'
import { toast } from '../../utilities/commonUtilities'
import images from '../../utilities/images'
import { Icon } from 'react-native-elements'

export default function ForgotPassword() {
  const {
    password,
    setPassword,
    passwordError,
    onSubmit,
    showPassword,
    setShowPassword,
    loading,
    height,
    forgotPasswordOtp,
    verifyForgotPassword,
    changeForgotPassword
  } = useLoginApi()

  const navigation = useNavigation()
  const otpRef = useRef()
  const [phoneNumber, setPhoneNumber] = useState("")
  const [phoneNumberError, setPhoneNumberError] = useState("")
  const [otpVerified, setOtpVerified] = useState(false)
  const [otpText, setOtpText] = useState("")
  const [otp, setOtp] = useState('')
  const [otpSent, setOtpSent] = useState(false)
  const [otpError, setOtpError] = useState(false)
  const [newPassword, setNewPassword] = useState("")
  const [showNewPass, setShowNewPass] = useState(false)
  const [retypeNewPassword, setRetypeNewPassword] = useState("")
  const [showRetypeNewPass, setShowRetypeNewPass] = useState(false)
  const [newPasswordError, setNewPasswordError] = useState("")
  const [passwordChanged, setPasswordChanged] = useState(false)



  function isEnableSendPhoneNumber() {
    return phoneNumber != "" && phoneNumberError == ""
}

const handeButtonClick = () => {

  if(passwordChanged){
    navigation.goBack()
    return
  }

    if (!otpSent){
        forgotPasswordOtp(phoneNumber).then(res => {
            if(res){
                setOtpSent(true)
                setPhoneNumberError("")
                setOtpText(res?.phoneNumber)
            }else{
                setPhoneNumberError("Failed to send otp")
            }
        })
    }

    if(otpSent && !otpVerified) {
        verifyForgotPassword(phoneNumber,otp).then(res => {
            if(res){
                setOtpVerified(true)
                setOtpError(false)
            }else{
                setOtpError("Failed to verify OTP")
            }
        })
    }

    if(otpVerified){
        changeForgotPassword(phoneNumber,otp, newPassword).then(res => {
            if(res){
                toast("Please login to Continue")
                setPasswordChanged(true)
                setOtpText(null)
                navigation.navigate("Login")
            }else{
                setNewPasswordError("Failed to change password. please try later!!")
            }
        })
    }
}

useEffect(() => {
  if(phoneNumberError?.length || otpError?.length || newPasswordError?.length){
    setPhoneNumberError("")
    setOtpError("")
    setNewPasswordError("")
    setOtpText("")
    
  }
},[phoneNumber, otp, newPassword, retypeNewPassword])

const btnDisabled = loading ||
(!otpSent && !isEnableSendPhoneNumber())  ||
(otpSent && otp?.length < 4) ||
(otpVerified && !newPassword?.length) ||
(otpVerified && !retypeNewPassword?.length) ||
(otpVerified && newPassword !== retypeNewPassword)

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ height: height * 1 }}
        style={styles.container}>
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainer}>
          <TextDefault bolder H4 center style={styles.signInText}>
            Please Enter your {otpSent ? "OTP": "username"}
          </TextDefault>
         {!otpSent ?  <TextInput
            style={[styles.textInput, phoneNumberError && styles.errorInput]}
            placeholder="username"
            value={phoneNumber}
            // keyboardType='number-pad'
            onChangeText={e => setPhoneNumber(e)}
          /> : null}
          
          {phoneNumberError && !otpSent ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {phoneNumberError}
            </TextDefault>
          ) : null}

          {otpSent && !otpVerified ? 
          <OTPTextInput ref={otpRef}
            inputCount={4}
            defaultValue={otp}
            handleTextChange={(text) => setOtp(text)}
            onTextChange={(text, i) => {}}
            containerStyle={{
              backgroundColor: colors.white,
              padding: scale(10),
              borderRadius: scale(20),
              marginBottom: scale(20)
            }}
          /> : null}
          {otpSent ? <TextDefault H4 bold center>OTP sent to {otpText?.length ? otpText : "registered Mobile"} </TextDefault> : null}
          {otpVerified ? <> 
          <View style={styles.passwordField}>
            <TextInput
              secureTextEntry={showPassword}
              placeholder="New password"
              style={[
                styles.textInput,
                styles.passwordInput,
                newPasswordError && styles.errorInput
              ]}
              value={newPassword}
              onChangeText={e => setNewPassword(e)}
            />
            <Icon
              onPress={() => setShowPassword(!showPassword)}
              name={showPassword ? 'eye' : 'eye-slash'}
              type='font-awesome'
              size={24}
              style={styles.eyeBtn}
            />
          </View>
          <View style={styles.passwordField}>
            <TextInput
              secureTextEntry={showPassword}
              placeholder="Re-Type password"
              style={[
                styles.textInput,
                styles.passwordInput,
                passwordError && styles.errorInput
              ]}
              value={retypeNewPassword}
              onChangeText={e => setRetypeNewPassword(e)}
            />
            <Icon
              onPress={() => setShowPassword(!showPassword)}
              name={showPassword ? 'eye' : 'eye-slash'}
              type='font-awesome'
              size={24}
              style={styles.eyeBtn}
            /> 
            
          </View>
            </> : null}
          {passwordError ? (
            <View>
              <TextDefault
                style={styles.error}
                bold
                textColor={colors.textErrorColor}>
                {passwordError}
              </TextDefault>
            </View>
          ) : null}

          {passwordChanged ? (
            <View style={{marginTop: scale(20)}}>
              <TextDefault
                style={styles.error}
                bold
                center
                textColor={'green'}>
                {"Password changed successfully." + '\n' +" Please go to Login!!"}
              </TextDefault>
            </View>
          ) : null}

          

         
          <TouchableOpacity
            activeOpacity={0.7}
            disabled={btnDisabled}
            style={[styles.btn, styles.pt15, { opacity: btnDisabled ? 0.5 : 1 }]}
            onPress={handeButtonClick}>
            
              <TextDefault H4 bold textColor={colors.white}>
                {!otpSent ?
                "Send OTP" :
                !otpVerified ?
                "Verify OTP" :
                !passwordChanged ?
                "Change password" : 
                  "Go to Login"
                }
              </TextDefault>
            
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
