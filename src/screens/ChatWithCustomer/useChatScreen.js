import React, { useState, useEffect, useLayoutEffect, useContext } from 'react'
import { Ionicons, FontAwesome5 } from '@expo/vector-icons'
import { callNumber } from '../../utilities/callNumber'
import colors from '../../utilities/colors'
import { ActivityIndicator, Alert, View } from 'react-native'
import { chat } from '../../apollo/queries'
import { sendChatMessage } from '../../apollo/mutations'
import { subscriptionNewMessage } from '../../apollo/subscriptions'
import { gql, useMutation, useQuery } from '@apollo/client'
import UserContext, { useUserContext } from '../../context/user'
import { fakeChat } from '../../utilities/fakeData'
import { getChatUrl, getOrderChatList, getOrderNumber, toast } from '../../utilities/commonUtilities'
import { ORDER_CHAT, ORDER_CHAT_URL } from '../../utilities/constants'
import useApiClient from '../../utilities/ApiConstants'
import { AuthContext } from '../../context/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { useOrder } from '../../components/Order/useOrder'
import { Button, Icon } from 'react-native-elements'
import { scale } from '../../utilities/scaling'

export const useChatScreen = ({ navigation, route }) => {
  const { dataProfile } = useContext(UserContext)
  const {chatMessages, setChatMessages} = useOrder()
  const {userData} = useContext(AuthContext)
  const {assignedOrders} = useUserContext()
  const [messages, setMessages] = useState([])
  const [inputMessage, setInputMessage] = useState(null)
  const [image, setImage] = useState([])
  const [phone] = useState(route.params?.phoneNumber)
  let { orderNumber } = route.params
  // const { id: orderId } = route.params
  const [orderChats, setOrderChats] = useState({})
  const [chatLoading, setChatLoading] = useState(false)
  const { orderClient, ApiClient } = useApiClient()
  const [orderId, setOrderId] = useState(route.params?.id)
  if(!orderNumber){
    orderNumber = getOrderNumber( orderId, getOrderChatList(assignedOrders, userData?.chats))
  }
  // const { subscribeToMore: subscribeToMessages, data } = useQuery(
  //   gql`
  //     ${chat}
  //   `,
  //   {
  //     variables: { order: orderId },
  //     fetchPolicy: 'network-only',
  //     onError
  //   }
  // )
  // const [send] = useMutation(
  //   gql`
  //     ${sendChatMessage}
  //   `,
  //   { onCompleted, onError }
  // )

    const send = async(payload) => {
      let serverResponse = await ApiClient.post('/orders/orderChat', payload)
        if(!serverResponse.status === 200){
            toast("Failed to send Message",'error')
            // setLoadingChat(false)
            return false
        }

        let messageCount = serverResponse?.data?.messageCount
        payload.chatData['messageCount'] = messageCount ?? 0
      orderClient.post(ORDER_CHAT_URL, payload)
      .then(res => {
        // console.log('success')
      })
      .catch(err => {
        console.log(err)
        // console.log('fail')
      })
    }

  const [chatData, setChatData] = useState([])
  // useEffect(() => {
  //   if (chatData) {
  //     setMessages(
  //       chatData?.chat?.map(message => ({
  //         _id: message.id,
  //         text: message.message,
  //         createdAt: message.createdAt,
  //         user: {
  //           _id: message.user.id,
  //           name: message.user.name
  //         }
  //       }))
  //     )
  //   }
  // }, [chatData])

  function onCompleted({ sendChatMessage: messageResult }) {
    if (!messageResult?.success) {
      Alert.alert('Error', messageResult.message)
    }
  }
  function onError(error) {
    Alert.alert('Error', error.message)
  }
  // useEffect(() => {
  //   const unsubscribe = subscribeToMessages({
  //     document: gql`
  //       ${subscriptionNewMessage}
  //     `,
  //     variables: { order: orderId },
  //     updateQuery: (prev, { subscriptionData }) => {
  //       if (!subscriptionData.data) return prev
  //       return {
  //         chat: [...prev.chat, subscriptionData.data.subscriptionNewMessage]
  //       }
  //     }
  //   })
  //   return unsubscribe
  // })

  useEffect(() => {
    if(messages?.length !== chatMessages?.[orderId]?.length){
      setMessages(chatMessages?.[orderId])

    }

  },[chatMessages])

  useLayoutEffect(() => {
    navigation.setOptions({
      headerStyle: {
        backgroundColor: colors.white
      },
      headerTitleStyle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: colors.primary
      },
      headerLeft: () => (
        <Ionicons
          name="chevron-back"
          size={26}
          color={colors.white}
          style={{
            marginLeft: 10,
            backgroundColor: colors.black,
            borderRadius: 5,
            overflow: 'hidden'
          }}
          onPress={() => navigation.goBack()}
        />
      ),
      headerRight: () => (
        <View >
          <Button
            onPress={() => getChats({ orderId, api: true })}
            titleStyle={{ color: colors.white }}
            title={chatLoading ? <ActivityIndicator color={colors.black} /> : ""}
            icon={<Icon name="refresh" type="font-awesome" color={colors.black} size={chatLoading ? 0 : 20} />}
            buttonStyle={{
              backgroundColor: colors.primary,
              borderRadius: scale(10),
              marginRight: scale(20),

            }}
          />
        </View>
      ),
      headerTitle: orderNumber,
      title: `order-#${orderNumber}`
    })
  }, [navigation])

  const checkStoredChat = (orderId, api) => {
    
    return new Promise(async(resolve, reject) => { 
      if(api){return resolve(false)}
      let storedText = await AsyncStorage.getItem(ORDER_CHAT)
      storedText = storedText?.length ? JSON.parse(storedText) : null
        AsyncStorage.getItem(`chat-${orderId}`)
        .then(res => {
            if(res?.length){
              let resData = JSON.parse(res)
              if(!resData?.length){resolve(false)}
              if(storedText?.id === orderId){
                resData = [storedText?.chatData,...resData]
              }
                resolve(resData.reverse())
            }else{
                resolve(false)
            }
        })
     })
}

const saveChat = (orderId, chat) => {
  return new Promise((resolve, reject) => { 
    if(!chat?.length){return}
    AsyncStorage.setItem(`chat-${orderId}`, JSON.stringify(chat))
      .then(res => {
          if(res?.length){
              resolve(true)
          }else{
              resolve(false)
          }
      }).catch(err => console.log('save error',err))
   })
}

  const onSend = ({orderId, message = null}) => {
    try {
    let riderId = userData?._id
    let riderName = userData?.name
    if (!inputMessage?.length && !message) {return}
    let messageObject = message === null ? {
      _id: Math.random().toString(36).substring(7),
           text: inputMessage,
           createdAt: new Date().valueOf(),
           user: {
             _id: riderId,
             name: riderName,
             type: "rider"
           }
     } : message
     let tempMessages = messages?.length ? [...messages] : []
       setMessages([ messageObject, ...tempMessages])
       let tempChatMessages = chatMessages ?? {}
       tempChatMessages[orderId] = [ messageObject, ...tempMessages]
       setChatMessages(tempChatMessages)
     send({
       id: orderId,
       chatData: messageObject,
       type: 'updateMessage'
       
     })
     saveChat(orderId,[ messageObject, ...tempMessages])
     setInputMessage(null)
     setImage([])
  } catch (error) {
    console.log(error)
  }
  }



const checkLocalImage = (orderId, imageId) => {
  return new Promise((resolve, reject) => { 
    AsyncStorage.getItem(`image-${orderId}-${imageId}`)
    .then(res => {
        if(res?.length){
          resolve(res)
        }else{
          resolve(false)
        }
    })
   })
}


const getChatImage = ({orderId, imageId}) => {
  return new Promise((resolve, reject) => {
    checkLocalImage(orderId, imageId).then(res => {
      if(res?.length){
        resolve(res)
      }else{
        ApiClient.get(`/orders/getChatImage/${imageId}`)
        .then(res => {
          AsyncStorage.setItem(`image-${orderId}-${imageId}`, res?.data?.image)
          resolve(res?.data)
        }).catch(err => {
          console.log(err)
          resolve(false)
        })
      }
    })
  })
}

  const getChats =  ({ orderId, api = false }) => {
    setChatLoading(true)
    setOrderId(orderId)
    // console.log('getchats')
    return new Promise((resolve, reject) => {
      checkStoredChat(orderId, api).then(res => {
        if (res?.length) {
          try {
            
            setOrderChats({ ...orderChats, [orderId]: res })
            setChatMessages({  ...chatMessages, [orderId]: res })
          } catch (error) {
            console.log(error)
          }
          setChatLoading(false)
          resolve(true)
        } else {
          // console.log('api call')
          ApiClient.get(getChatUrl(orderId))
            .then(res => {
              setOrderChats({ ...orderChats, [orderId]: res?.data?.data?.info?.chat })
              setChatMessages({ ...chatMessages, [orderId]: res?.data?.data?.info?.chat })
              saveChat(orderId,res?.data?.data?.info?.chat)
              setChatLoading(false)
              resolve(true)
            }).catch(err => {
              setChatLoading(false)
              console.log(err)
              resolve(false)
            })
        }
      })
    })
  }

  return {
    messages,
    onSend,
    image,
    setImage,
    inputMessage,
    setInputMessage,
    profile: dataProfile,
    getChats,
    setMessages,
    orderChats,
    setOrderChats,
    saveChat,
    getChatImage
  }
}
