import React from 'react'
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
import useLogin from './useLogin'
import useLoginApi from './useLoginApi'
import { scale } from '../../utilities/scaling'
import { useNavigation } from '@react-navigation/native'
import { useLocationContext } from '../../context/location'
import LocationPermissions from '../LocationPermissions/LocationPermissions'
import images from '../../utilities/images'
import DeviceInfo from 'react-native-device-info'
import { CheckBox, Icon } from 'react-native-elements'


export default function Login() {
  const {
    username,
    setUsername,
    password,
    setPassword,
    usernameError,
    passwordError,
    onSubmit,
    showPassword,
    setShowPassword,
    loading,
    height
  } = useLoginApi()
  const { locationPermission } = useLocationContext()

  const navigation = useNavigation()
  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      {
        locationPermission ?
      <View
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ }}
        style={styles.container}>
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainer}>
          <TextDefault bolder H2 center style={styles.signInText}>
            Sign in with your account
          </TextDefault>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Username"
            value={username}
            onChangeText={e => setUsername(e)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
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
              onChangeText={e => setPassword(e)}
            />
          </View>
          <View 
            style={{
              alignItems: 'flex-end',
              width: '90%',
              flexDirection: 'row',
              justifyContent: 'flex-end'
            }}
          >
          <TouchableOpacity
            style={{flexDirection: 'row', alignItems: 'center', marginTop: scale(10), justifyContent: 'center'}}
            onPress={() => setShowPassword(!showPassword)}
          >
            <CheckBox 
              checked={!showPassword}
              onPress={() => setShowPassword(!showPassword)}
              size={scale(18)}
            />
            <TextDefault bolder H5 center style={{color: colors.buttonBackgroundPink, marginLeft: scale(-20)}}>
            {'  '}Show Password
          </TextDefault>
          </TouchableOpacity>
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
            style={{flexDirection: 'row', alignItems: 'center', marginTop: scale(20), justifyContent: 'center'}}
            onPress={() => navigation.navigate('ForgotPassword')}
          >
            <TextDefault bolder H5 center style={{color: colors.buttonBackgroundPink}}>
            {'  '}Forgot Password ?
          </TextDefault>
            
          </TouchableOpacity>
          <TouchableOpacity
            style={{flexDirection: 'row', alignItems: 'center', marginTop: scale(20), justifyContent: 'center'}}
            onPress={() => navigation.navigate('SignUp')}
          >
          <TextDefault bolder H5  >
            Don't have an account?. Please 
          </TextDefault>
          <TextDefault bolder H5 center style={{color: colors.buttonBackgroundPink}}>
            {'  '}Sign Up
          </TextDefault>
          </TouchableOpacity>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.btn, loading ? styles.pt5 : styles.pt15, {backgroundColor: colors.primary}]}
            onPress={() => onSubmit()}>
            <TextDefault H4 bold textColor={colors.white}>
              {loading ? <Spinner size="small" spinnerColor={colors.white} /> : i18n.t('signInBtn')}
            </TextDefault>
          </TouchableOpacity>
        </View>
      </View> : 
      <LocationPermissions />
      }
    </SafeAreaView>
  )
}
