import { useContext, useState } from 'react'
import { Dimensions } from 'react-native'
import { riderLogin } from '../../apollo/mutations'
import { AuthContext } from '../../context/auth'
import { FlashMessage } from '../../components/FlashMessage/FlashMessage'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { gql, useMutation } from '@apollo/client'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import useApiClient from '../../utilities/ApiConstants'
import { useNavigation } from '@react-navigation/native'
import messaging from '@react-native-firebase/messaging'
import { getGeoLocation, getLocation } from '../../utilities/utils'
import { toast } from '../../utilities/commonUtilities'


const useLoginApi = () => {
  const navigation = useNavigation()
  const [username, setUsername] = useState('rider1')
  const [password, setPassword] = useState('rider1')
  const [showPassword, setShowPassword] = useState(true)
  const [usernameError, setUsernameError] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const { height } = Dimensions.get('window')
  const [loading, setLoading] = useState(false)
  const {ApiClient} = useApiClient()

  const { setTokenAsync, userData, setUserData } = useContext(AuthContext)

  // const [mutate, { loading }] = useMutation(RIDER_LOGIN, {
  //   onCompleted,
  //   onError
  // })

  const ddd = {
    "username": "rider1",
    "password": "rider1",
    "riderInfo": {
        "notificationToken": "abc",
        "location": {
            "coordinates": [
                -73.856077,
                40.848447
            ],
            "type": "Point"
        },
        "name": "Morris Park Bake Shop"
    }
}

  const loginUser = (creds) => {
    console.log(52)
    ApiClient.post('rider/rider/login',creds)
    .then(res => {
      // console.log('data',res?.data)
      if(res?.status === 200 ){
        console.log(57)
        onCompleted(res?.data)
        
      }else{
        toast("Login Failed")
        setLoading(false)
      }
    })
    .catch(err => {
      // console.log('err')
      // onError(err)
      console.log('eerrro',err)

      toast(err?.response?.data?.message ?? "Login Failed")
      setLoading(false)
      
    }).finally(() => setLoading(false))
  }

  function validateForm() {
    let result = true
    setUsernameError('')
    setPasswordError('')

    if (!username) {
      setUsernameError('Username is required!')
      result = false
    }
    if (!password) {
      setPasswordError('Password is required!')
      result = false
    }
    return result
  }

  async function onCompleted(data) {
    FlashMessage({ message: 'Logged in' })
    console.log(94)
    await AsyncStorage.setItem('rider-id', data.riderLogin.userId)
    await AsyncStorage.setItem('dataProfile', JSON.stringify(data))
    await AsyncStorage.setItem('loginTime',JSON.stringify({loginTime: new Date().valueOf()}))
    await setTokenAsync(data.riderLogin.token)
    setUserData(data)
    navigation.navigate('Home')
  }
  function onError(error) {
    let message = 'Check internet connection'
    try {
      message = error.message
    } catch (error) {}
    FlashMessage({ message: message })
  }

  async function onSubmit() {
    if (validateForm()) {
      const settings = await Notifications.getPermissionsAsync()
      let notificationPermissions = { ...settings }

      if (
        settings?.status !== 'granted' ||
        settings.ios?.status !==
          Notifications.IosAuthorizationStatus.PROVISIONAL
      ) {
        notificationPermissions = await Notifications.requestPermissionsAsync({
          ios: {
            allowProvisional: true,
            allowAlert: true,
            allowBadge: true,
            allowSound: true,
            allowAnnouncements: true
          }
        })
      }
      console.log('here127')
      let notificationToken =  await messaging().getToken()
      console.log('here129')
      // if (
      //   (notificationPermissions?.status === 'granted' ||
      //     notificationPermissions.ios?.status ===
      //       Notifications.IosAuthorizationStatus.PROVISIONAL) &&
      //   Device.isDevice
      // ) {
      //   notificationToken = (await Notifications.getExpoPushTokenAsync()).data
      // }
      // mutate({
      //   variables: {
      //     username: username.toLowerCase(),
      //     password: password,
      //     notificationToken: notificationToken
      //   }
      // })
      setLoading(true)
      console.log(149)
      const coordinates = await getLocation()
      console.log(151)
      loginUser({
        username: username.toLowerCase(),
        password: password,
        fcmToken: notificationToken,
        location: {
          coordinates,
          type: "Point"
        },
      })
    }
  }

  const changePassword = async ({
    oldPassword = "",
    newPassword = ""
  }) => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
   
      ApiClient.post('/rider/changePassword', {
        id : userData?._id,
        oldPassword,
        newPassword
      }).then(res => {
        resolve(200)
      }).catch(err => {
        reject(err?.response?.data?.message)
        toast(err?.response?.data?.message)
      }).finally(() => {
        setLoading(false)
      })
     })
  }

  const forgotPasswordOtp = (phoneNumber) => {
    setLoading(true)
    return new Promise((resolve, reject) => {

        ApiClient.post('/rider/forgotPassword', { phoneNumber })
            .then(res => {
                resolve(true)
                toast("OTP sent successfully")
            }).catch(err => {
                toast(err?.response?.data?.message)
                resolve(false)
            }).finally(() => {
                setLoading(false)
            })
    })

}

const verifyForgotPassword = (phoneNumber,otp) => {
    setLoading(true)
    return new Promise((resolve, reject) => {

        ApiClient.post('/rider/verifyForgotPassword', { phoneNumber, otp })
            .then(res => {
                resolve(true)
                toast("OTP Verified successfully")
            }).catch(err => {
                toast(err?.response?.data?.message)
                resolve(false)
            }).finally(() => {
                setLoading(false)
            })
    })

}


const changeForgotPassword = (phoneNumber,otp, newPassword) => {
    setLoading(true)
    return new Promise((resolve, reject) => {

        try {
            
            ApiClient.post('/rider/changeForgotPassword', { phoneNumber, otp, newPassword })
                .then(res => {
                    resolve(true)
                    toast("Password changed successfully !!")
                }).catch(err => {
                    toast(err?.response?.data?.message)
                    resolve(false)
                }).finally(() => {
                    setLoading(false)
                })
            } catch (error) {
                    resolve(false)
                    console.log(error)
                    setLoading(false)
            }
            
        })

}


const refreshRiderData = () => {

  return new Promise((resolve, reject) => { 

    ApiClient.post('/rider/getRiderInfo', {
      riderId: userData?._id,
    }).then( res => {
      let tempUser = { ...userData }
      tempUser = { ...tempUser, ...res?.data, hasBlocker : res?.data?.hasBlocker }
      AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
      setUserData(tempUser)
      resolve(true)
    }).catch(err => {
      console.log(err)
      resolve(true)
    })
   })
}


  return {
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
    height,
    changePassword,
    forgotPasswordOtp,
    verifyForgotPassword,
    changeForgotPassword,
    refreshRiderData
  }
}

export default useLoginApi
