import { ActivityIndicator, Alert, Dimensions, ScrollView, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import { useAccountApi } from './useAccountApi'
import profileContext from '../../context/profile'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from '../SignUp/styles'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import { FAB, Icon, Image } from 'react-native-elements'
import Spinner from '../../components/Spinner/Spinner'
import colors from '../../utilities/colors'
import ImagePicker from 'react-native-image-crop-picker';
import * as LocalAuthentication from 'expo-local-authentication';
import OrderOtp from '../LiveOrders/OrderOtp'
import AccountOTP from './AccountOTP'
import { useNavigation } from '@react-navigation/native'
import images from '../../utilities/images'
import { getbase64Image } from '../../utilities/utils'
import { OTP_REQUIRED_FIELDS } from '../../utilities/constants'


const { height, width } = Dimensions.get('screen')

const Account = () => {
  const navigation = useNavigation()
  const {
    editedData,
    setEditedData,
    loading,
    setLoading,
    userEdited,
    bankInfoUpdated,
    setBankInfoUpdated,
    updateUserInfo
  } = useContext(profileContext)
  const { } = useAccountApi()
  const [showPassword, setShowPassword] = useState(false)
  const [biometricType, setBiometricType] = useState(null);
  const [biometricExists, setBiometricExists] = useState(null)

  const [showOTP, setShowOTP] = useState(false)

  const usernameError = null
  const passwordError = null

  const {
    name,
    phoneNumber,
    password,
    confirmPassword,
    aadharImage,
    aadharNo,
    licenseImage,
    licenseNo,
    addressLine1,
    addressLine2,
    city,
    state,
    bankAccountNo,
    ifscCode,
    passBookImage,
    bankingName=""
  } = editedData

  const handleChange = (key, value) => {
    setEditedData({ ...editedData, [key]: value })
    if(OTP_REQUIRED_FIELDS.includes(key)){
      setBankInfoUpdated(true)
  }
  }


  const checkBiometricSupport = async () => {
    const supported = await LocalAuthentication.hasHardwareAsync();
    if (supported) {
      const biometricType = await LocalAuthentication.supportedAuthenticationTypesAsync();
      const biometricAdded = await LocalAuthentication.getEnrolledLevelAsync()
      setBiometricType(biometricType);
      setBiometricExists(biometricAdded)
    } else {
      setBiometricExists(false)
    }
  };
  const authenticate = () => {
    return new Promise(async (resolve, reject) => {
      if (!biometricType) {
        resolve(false)
      }
      else {
        LocalAuthentication.authenticateAsync().then(isAuthenticated => {

          if (isAuthenticated.success) {
            resolve(true)
          } else {
            resolve(false)
          }
        })
      }
    })
  };

  const verifyOtp = (otp) => {
    verifyAccountOTP().then(res => {
      if (res) {
        handleVerifySuccess()
      } else {
        ToastAndroid.show("Failed to authenticate.", ToastAndroid.SHORT)
      }
    })
  }

  const handleVerifySuccess = () => {
    updateUserInfo().then(res => {
      ToastAndroid.show("User info updated", ToastAndroid.SHORT)
    }).catch(err => {
      console.log(err)
      ToastAndroid.show("Failed to update. Please try later", ToastAndroid.SHORT)
    })
  }

  const handleSave = () => {
    if(password !== confirmPassword){
      Alert.alert("Password and confirm Password do not match!!")
      return
    }
    if (!bankInfoUpdated && biometricExists) {
      authenticate().then(res => {
        if (res) {
          handleVerifySuccess()
        } else {
          ToastAndroid.show("Failed to authenticate.", ToastAndroid.SHORT)
        }
      })

    } else {
      setShowOTP(true)
    }
  }

  useEffect(() => {
    checkBiometricSupport()
  }, [])

  const TextLabel = ({ label }) => {
    return (
      <TextDefault H5 bolder style={{
        marginLeft: scale(40),
        marginTop: scale(10),
        marginBottom: scale(-15)
      }}>{label}</TextDefault>
    )
  }

  const pickImage = async (key) => {
    try {
      ImagePicker.openPicker({
        width: 300,
        height: 200,
        cropping: true,
        includeBase64: true
      }).then(async image => {
        if (!image.canceled) {
          //   handleChange('image')(result.assets[0].uri)
          handleChange(key,image?.data)
        } else {
          alert('You did not select any image.');
        }
      });

    } catch (error) {

    }

  };

  const onVerify = (verified) => {
    if (verified) {

    }
    setShowOTP(false)
  }

 

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
      <BackButton icon='leftArrow' />
      </TouchableOpacity>
      {
        showOTP ? <AccountOTP
          loading={loading}
          setVisible={setShowOTP}
          visible={showOTP}
          onVerify={onVerify}
        /> : null
      }
      {userEdited ? <FAB
        visible={userEdited}
        onPress={handleSave}
        placement="right"
        title={
          loading ?
            <ActivityIndicator size={30} color={'white'} /> :
            "Save"}
        style={{
          position: 'absolute',
          bottom: height * 0.03,
          zIndex: 100
        }}
        icon={{ name: loading ? '' : userEdited ? 'save' : 'add', color: 'white' }}
        color={'blue'}
      /> : null}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height * 2.5, alignItems: 'center', zIndex: 0 }}
        style={styles.container}>
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainer}>
          <TextDefault bolder H2 center style={styles.signInText}>
             Your Account Details
          </TextDefault>
          <TextLabel label={"Full Name"} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Full Name"
            value={name}
            onChangeText={text => handleChange('name', text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          </View>
          <TextLabel label={"Phone Number"} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Phone Number."
            keyboardType='phone-pad'
            value={phoneNumber}
            onChangeText={text => handleChange('phoneNumber', text)}
          />
          </View>
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          <TextLabel label={"password"} />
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
              onChangeText={text => handleChange("password", text)}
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
          <TextLabel label={"Confirm password"} />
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
              onChangeText={text => handleChange("confirmPassword", text)}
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



          <TextLabel label={"Driving License No."} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Driving License No."
            value={licenseNo}
            onChangeText={text => handleChange('licenseNo', text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          </View>
          <TextLabel label={"Aadhar No."} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Aadhar No."
            keyboardType='number-pad'
            value={aadharNo}
            onChangeText={text => handleChange('aadharNo', text)}
          />
          {usernameError ? (
            <TextDefault
              style={styles.error}
              bold
              textColor={colors.textErrorColor}>
              {usernameError}
            </TextDefault>
          ) : null}
          </View>
          <TextLabel label={"Upload Aadhar Image"} />

          <Image
            onPress={() => pickImage('aadharImage')}
            containerStyle={{
              // height: height * 0.2,
            }}
            source={aadharImage?.length ? { uri : getbase64Image(aadharImage) } : images.uploadImage}
            style={{
              // backgroundColor: 'red',
              height: scale(200),
              borderRadius: scale(20),
              margin: scale(25),
              width: scale(300),
              resizeMode: 'contain'
            }}
          // PlaceholderContent={<ActivityIndicator />}
          />
          <TextLabel label={"Upload License Image"} />
          <Image
            onPress={() => pickImage('licenseImage')}
            // source={
            //     data?.image?.length ? { uri : data?.image } : placeHolderImage
            // }
            source={licenseImage?.length ? { uri : getbase64Image(licenseImage) } : images.uploadImage}
            containerStyle={{
              // height: height * 0.2,
            }}
            style={{
              margin: scale(20),
              height: scale(200),
              borderRadius: 20,
              resizeMode: 'contain'
              // marginVertical: '5%',
            }}
          // PlaceholderContent={<ActivityIndicator />}
          />
        

          <TextLabel label={"Bank Account No."} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput]}
            placeholder={"Account holder name"}
            value={bankingName}
            onChangeText={text => handleChange('bankingName', text)}
          />
          </View>
          <TextLabel label={"Bank Account No."} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput]}
            placeholder={"Bank Account No."}
            value={bankAccountNo}
            onChangeText={text => handleChange('bankAccountNo', text)}
          />
          </View>
          <TextLabel label={"IFSC code"} />
          <View style={styles.passwordField}>
          <TextInput
            style={[styles.textInput]}
            placeholder={"IFSC code"}
            value={ifscCode}
            onChangeText={text => handleChange('ifscCode', text)}
          />
          </View>

          {/* <InputField
            key={'ifscCode'}
            label={"IFSC code"}
            value={ifscCode}
            handleChange={handleChange}
            keyboard='numeric'
          /> */}
          <TextLabel center label={"upload passbook first page"} />
          <TextLabel center label={"or "} />
          <TextLabel center label={"bank statement first page"} />
          <Image
            onPress={() => pickImage('passBookImage')}
            // source={
            //     data?.image?.length ? { uri : data?.image } : placeHolderImage
            // }
            source={passBookImage?.length ? { uri : getbase64Image(passBookImage) } : images.uploadImage}
            containerStyle={{
              // height: height * 0.2,
            }}
            style={{
              margin: scale(20),
              height: scale(200),
              borderRadius: 20,
              resizeMode: 'contain'
              // marginVertical: '5%',
            }}
          // PlaceholderContent={<ActivityIndicator />}
          />




          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.btn, loading ? styles.pt5 : styles.pt15, {width : scale(200)}]}
            onPress={handleSave}>
            <TextDefault H4 bold textColor={colors.white}>
              {loading ? <Spinner size="small" /> : "Save"}
            </TextDefault>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

export default Account

// const InputField = ({
//   label,
//   value,
//   key,
//   keyboard = 'default',
//   handleChange
// }) => {
//   return (
//     <>
//       <TextLabel label={label} />
//       <TextInput
//         style={[styles.textInput]}
//         placeholder={label}
//         keyboardType={keyboard}
//         value={value}
//         onChangeText={text => handleChange(key, text)}
//       />
//       {/* {usernameError ? (
//         <TextDefault
//           style={styles.error}
//           bold
//           textColor={colors.textErrorColor}>
//           {usernameError}
//         </TextDefault>
//       ) : null} */}
//     </>
//   )
// }

// const styles = StyleSheet.create({})