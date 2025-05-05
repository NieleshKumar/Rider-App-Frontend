

import React, { useRef } from 'react'
import {
  View,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import colors from '../../utilities/colors'
import i18n from '../../../i18n'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { FontAwesome } from '@expo/vector-icons'
import Spinner from '../../components/Spinner/Spinner'
import useSignUpApi from './useSignUpApi'
import { scale } from '../../utilities/scaling'
import { useNavigation } from '@react-navigation/native'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import OTPTextInput from 'react-native-otp-textinput'
import images from '../../utilities/images'

export default function OtpVerify() {
  const navigation = useNavigation()
  const {
    username,
    setUsername,
    // password,
    setPassword,
    usernameError,
    passwordError,
    onSubmit,
    showPassword,
    setShowPassword,
    loading,
    height,

    signUpData,
    setSignUpData
  } = useSignUpApi()
  const  otpInput = useRef(null)

  const {
    name,
    phoneNumber,
    password,
    confirmPAssword,

    bankAccountNo,
    ifscCode
  } = signUpData


  const handleChange = (key, value) => {
    setSignUpData({...signUpData, [key]: value})
  }

  const TextLabel = ({label, center=false}) => {
    return (  
      <TextDefault H5 bolder center={center} style={{
        marginLeft: center ?  0: scale(40),
        marginTop: scale(10),
        marginBottom: scale(-15),
        
      }}>{label}</TextDefault>
    )
  }

  const InputField = ({
    label,
    value,
    key,
    keyboard = 'default'
  }) => {
    return (
        <>
        <TextLabel label={label}/>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder={label}
            keyboardType={keyboard}
            value={value}
            onChangeText={text => handleChange(key,text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
        </>
    )
  }

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <BackButton icon='leftArrow'/>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height * 1 }}
        style={styles.container}>
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainerScroll}>
          <TextDefault bolder H4 center style={styles.signInText}>
            Enter OTP sent to your Mobile No.
          </TextDefault>
          
          
          <OTPTextInput ref={otpInput} 
                            inputCount={4}
                            
                            containerStyle={{
                                backgroundColor: colors.white,
                                padding: scale(10),
                                borderRadius: scale(20)
                            }}
                        />
          
          <TextLabel center label={"Resend OTP"} />
          
        
          
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.btn, loading ? styles.pt5 : styles.pt15]}
            onPress={() => navigation.navigate('Login')}>
            <TextDefault H4 bold textColor={colors.white}>
              {loading ? <Spinner size="small" /> : "Verify"}
            </TextDefault>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
