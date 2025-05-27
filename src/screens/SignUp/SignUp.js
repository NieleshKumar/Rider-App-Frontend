import React, { useContext, useState } from 'react'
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
import Spinner from '../../components/Spinner/Spinner'
import useSignUpApi from './useSignUpApi'
import { scale } from '../../utilities/scaling'
import { useNavigation } from '@react-navigation/native'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import { AuthContext } from '../../context/auth'
import { toast } from '../../utilities/commonUtilities'
import { usernameRegex } from '../../utilities/constants'
import images from '../../utilities/images'
import { Icon } from 'react-native-elements'
import AccountOTP from '../Account/AccountOTP'

export default function SignUp() {
  const navigation = useNavigation()
  const {
    usernameError,
    passwordError,
    onSubmit,
    showPassword,
    setShowPassword,
    loading,
    height,
    registerUser,
    verifySignUpOTP
  } = useSignUpApi()

  const {signUpData, setSignUpData} = useContext(AuthContext)

  const [showOTP, setShowOTP] = useState(false)

  const {
    name,
    username,
    phoneNumber,
    password,
    confirmPassword,
  } = signUpData


  const handleChange = (key, value) => {
    setSignUpData({...signUpData, [key]: value})
  }

  const TextLabel = ({label}) => {
    return (  
      <TextDefault H5 bolder style={{
        marginLeft: scale(40),
        marginTop: scale(10),
        marginBottom: scale(-15)
      }}>{label}</TextDefault>
    )
  }

  const validateUsername = (input) => {
    
    if (usernameRegex.test(input)) {
        // setErrors({username:''}); // No error
    } else {
      // Set error message based on which rule fails
      if (!/^[a-zA-Z]/.test(input)) {
        toast('Username must start with a letter.', 'error');
      } else if (/[^a-zA-Z0-9_]/.test(input)) {
        toast('Username can only contain letters, numbers, and underscores.', 'error');
      }
    }
    handleChange('username',input)
  };


  const verifyOtp = (otp) => {
    verifySignUpOTP(otp, username).then(res => {
      if (res) {
        handleVerifySuccess()
      } else {
        toast("Failed to authenticate.",'error')
        // ToastAndroid.show("Failed to authenticate.", ToastAndroid.SHORT)
      }
    }).catch(err => {
      toast("OTP verification failed", 'error')
    })
  }

  const handleVerifySuccess = () => {
    toast("Account created successfully")
    navigation.navigate('Login')
  }


  const handleNext = () => {
    let vals = [name, username, phoneNumber, password, confirmPassword]

    if (!usernameRegex.test(username)) {
      validateUsername(username)
      return
    }

    if (vals.includes('') || vals.includes(null)) {
      toast('Please fill all the required fields', 'error')
      return
    }
    if (confirmPassword !== password) {
      toast('Passwords do not match', 'error')
      return
    }
    registerUser(signUpData).then((value) => {
      if (value) {
        toast("Please enter OTP sent to Mobile Number")
        setShowOTP(true)

      } else {
        toast("Failed !! Please try later")
      }
    }).catch((err) => {

      toast(err ?? "Something went wrong !!")
    })
  }

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <BackButton icon='leftArrow'/>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height * 1, paddingBottom: 50, backgroundColor: 'white' }}
        style={styles.container}>
          {
        showOTP ? <AccountOTP
          loading={loading}
          setVisible={setShowOTP}
          visible={showOTP}
          onVerify={verifyOtp}
        /> : null
      }
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainer}>
          <TextDefault bolder H2 center style={styles.signInText}>
            Sign Up to be a delivery partner
          </TextDefault>
          <TextLabel label={"Full Name"}/>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Full Name"
            value={name}
            onChangeText={text => handleChange('name',text)}
          />
          <TextLabel label={"username"}/>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="username"
            value={username}
            
            onChangeText={text => validateUsername(text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          <TextLabel label={"Phone Number"}/>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Phone Number."
            keyboardType='phone-pad'
            value={phoneNumber}
            onChangeText={text => handleChange('phoneNumber',text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          <TextLabel label={"password"}/>
          <View style={styles.passwordField}>

            <TextInput
              secureTextEntry={showPassword}
              placeholder="Password"
              style={[
                styles.textInput,
                styles.passwordInput,
                passwordError && styles.errorInput
              ]}
              value={password}
              onChangeText={text => handleChange("password",text)}
            />
            <Icon
              onPress={() => setShowPassword(!showPassword)}
              name={showPassword ? 'eye' : 'eye-slash'}
              type='font-awesome'
              size={24}
              style={styles.eyeBtn}
            />
          </View>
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
          <TextLabel label={"Confirm password"}/>
          <View style={styles.passwordField}>

            <TextInput
              secureTextEntry={showPassword}
              placeholder="Confirm Password"
              style={[
                styles.textInput,
                styles.passwordInput,
                passwordError && styles.errorInput
              ]}
              value={confirmPassword}
              onChangeText={text => handleChange("confirmPassword",text)}
            />
            <Icon
              onPress={() => setShowPassword(!showPassword)}
              name={showPassword ? 'eye' : 'eye-slash'}
              type='font-awesome'
              size={24}
              style={styles.eyeBtn}
            />
          </View>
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
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.btn, loading ? styles.pt5 : styles.pt15]}
            onPress={handleNext}>
            <TextDefault H4 bold textColor={colors.white}>
              {loading ? <Spinner size="small" /> : "Register"}
            </TextDefault>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}
