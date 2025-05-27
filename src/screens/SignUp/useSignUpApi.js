import { useContext, useEffect, useState } from 'react'
import { Dimensions } from 'react-native'
import { riderLogin } from '../../apollo/mutations'
import { AuthContext } from '../../context/auth'
import { FlashMessage } from '../../components/FlashMessage/FlashMessage'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { gql, useMutation } from '@apollo/client'
import * as Notifications from 'expo-notifications'
import * as Device from 'expo-device'
import useApiClient from '../../utilities/ApiConstants'
import { DEFAULT_USER_SIGNUP } from '../../utilities/constants'
import { toast } from '../../utilities/commonUtilities'

const RIDER_LOGIN = gql`
  ${riderLogin}
`

const useSignUpApi = () => {
  const [username, setUsername] = useState('rider2')
  const [password, setPassword] = useState('12345')
  const [showPassword, setShowPassword] = useState(true)
  const [usernameError, setUsernameError] = useState(false)
  const [passwordError, setPasswordError] = useState(false)
  const { height } = Dimensions.get('window')
  const [loading, setLoading] = useState(false)
  const {ApiClient} = useApiClient()
  

  const { setTokenAsync, signUpData, setSignUpData } = useContext(AuthContext)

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
    ApiClient.post('rider/rider/login',ddd)
    .then(res => {
      // console.log('data',res?.data)
      onCompleted(res?.data)
    })
    .catch(err => {
      onError(err)
      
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
    await AsyncStorage.setItem('rider-id', data.riderLogin.userId)
    await AsyncStorage.setItem('dataProfile', JSON.stringify(data))
    await setTokenAsync(data.riderLogin.token)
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
      let notificationToken = null
      if (
        (notificationPermissions?.status === 'granted' ||
          notificationPermissions.ios?.status ===
            Notifications.IosAuthorizationStatus.PROVISIONAL) &&
        Device.isDevice
      ) {
        notificationToken = (await Notifications.getExpoPushTokenAsync()).data
      }
      // mutate({
      //   variables: {
      //     username: username.toLowerCase(),
      //     password: password,
      //     notificationToken: notificationToken
      //   }
      // })
      setLoading(true)
      loginUser({
        username: username.toLowerCase(),
          password: password,
          notificationToken: notificationToken
      })
    }
  }


  const registerUser = () => {
    setLoading(true)
    return new Promise((resolve, reject) => {
      ApiClient.post('/rider/rider/signup', signUpData)
        .then(res => {
          resolve(true)
          toast(res?.data?.message, 'success')
          setLoading(false)
        }).catch(err => {
          toast(err?.data?.message, 'error')
          reject(err?.response?.data?.message)
          setLoading(false)
        })
    })
  }

  const completeSignUp = (userData) => {
    setLoading(true)
    return new Promise((resolve, reject) => {
      ApiClient.post('/rider/completeSignUp', userData)
        .then(res => {
          resolve(true)
          toast(res?.data?.message, 'success')
          setLoading(false)
        }).catch(err => {
          toast(err?.data?.message, 'error')
          reject(err?.response?.data?.message)
          setLoading(false)
        })
    })
  }

  const verifySignUpOTP = (otp, username) => {
    setLoading(true)
    return new Promise((resolve, reject) => { 
      ApiClient.post('/rider/verifySignUpOTP',{username, otp})
      .then(res => {
        console.log(res)
        setLoading(false)
        resolve(true)
      }).catch(err => {
        console.log(err)
        setLoading(false)
        reject(false)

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
    signUpData,
    setSignUpData,
    registerUser,
    verifySignUpOTP,
    completeSignUp
  }
}

export default useSignUpApi
