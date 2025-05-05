import axios from "axios"
import messaging from '@react-native-firebase/messaging'
import { BASE_URL } from "./ApiConstants"
import { GET_CHAT_URL } from "./constants"
import { ToastAndroid } from "react-native"
import Toast from 'react-native-toast-message'
import hotUpdate from 'react-native-ota-hot-update';
import ReactNativeBlobUtil from 'react-native-blob-util';
import RNFS from 'react-native-fs';

export const getToken = async (oldData,callback) => {
    const deviceId = await messaging().getToken()
    const ApiClient = axios.create({
      baseURL: BASE_URL,
      timeout: 15 * 1000,
      // headers: {
      //     // Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im93bmVyMiIsImlhdCI6MTY5MzI0MjM5MSwiZXhwIjoxNjkzMjQ3NzkxfQ.DqSkOIptfNLdnlavpTGFlHoL4FeH82OTszXeOQwDZLw"
      //     Authorization: userData?.restaurantLogin?.token
      // }
  })
      ApiClient.post('/rider/rider/token',{
        refreshToken : oldData?.refreshToken,
        deviceId
      }).then(
        res => {
          let authToken = res?.data?.authToken
          oldData['authToken'] = authToken
        //   console.log('authtoke',authToken)
          callback(oldData)
          // setUserData(res?.data)
          // console.log('res',res?.data)
          // onCompleted(res?.data)
        }
      ).catch(err => console.log(err))
      .finally(() => {
  
      }
      // setLoading(false)
      )
  }


  export const getBase64Image = (data) => {
    return `data:image/*;base64,${data}`
  }

  export const getChatUrl  = (orderId) => {
    return `${GET_CHAT_URL}${orderId}/chat.json`
  }

  export const toast = (text, type='info') => {
    // ToastAndroid.show(text, ToastAndroid.SHORT)
    Toast.show({
      type: type,
      text1: text,
     position: 'bottom',
     swipeable: true
    });
  }
  
  export const getOrderChatList = (liveOrders = [], chatOrders = []) => {
    let ordersChatList = []
    let addedOrders = []
    liveOrders?.forEach(order => {
      if(!addedOrders?.includes(order?._id)){
        ordersChatList.push({
          id: order?._id,
          name: `#${order?.orderId}`,
          lastMessage: order?.orderStatus,
          unread: true,
          orderNumber: order?.orderId
      })
        addedOrders.push(order?._id)
      }
    })
    chatOrders?.forEach(order => {
      if(!addedOrders?.includes(order?._id)){
        ordersChatList.push({
          id: order?._id,
          name: `#${order?.orderId}`,
          lastMessage: order?.orderStatus,
          unread: true,
          orderNumber: order?.orderId
      })
        addedOrders.push(order?.id)
      }
    })
    return ordersChatList
  }


  export const getOrderNumber = (id, chatList = []) => {
    let orderNumber = null
    chatList?.forEach(chat => {
      if(chat?.id == id){
        orderNumber = chat?.orderNumber
      }
    })
    return orderNumber
  }

  export const updateBundle = (url, version) => {
    hotUpdate.downloadBundleUri(ReactNativeBlobUtil, url, version, {
      updateSuccess: () => {
        // console.log('Update successful!');
      },
      updateFail: (message) => {
        // Alert.alert('Update failed!', message, [
        //   {
        //     text: 'Cancel',
        //     onPress: () => console.log('Cancel Pressed'),
        //     style: 'cancel',
        //   },
        // ]);
      },
      // restartAfterInstall: true,
    });
  }