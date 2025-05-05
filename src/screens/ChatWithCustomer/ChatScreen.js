import React, { useContext, useEffect, useState } from 'react'
import { AppState, Image, Modal, Platform, Text, TouchableOpacity, View } from 'react-native'
import { GiftedChat, Bubble, Send, Composer } from 'react-native-gifted-chat'
import { useChatScreen } from './useChatScreen'
import FontAwesome from 'react-native-vector-icons/FontAwesome'
import { Ionicons, Entypo } from '@expo/vector-icons'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import styles from './styles'
import colors from '../../utilities/colors'
import ImagePicker from 'react-native-image-crop-picker';
import UserContext from '../../context/user'
import { AuthContext } from '../../context/auth'
import { useprofileContext } from '../../context/profile'
import { scale } from '../../utilities/scaling'
import { base64Text, getbase64Image } from '../../utilities/utils'
import { Dialog } from 'react-native-elements'
import ImageView from "react-native-image-viewing";
import { toast } from '../../utilities/commonUtilities'
import AsyncStorage from '@react-native-async-storage/async-storage'
import images from '../../utilities/images'
const placeHolderImage = images.uploadImage


const ChatScreen = ({ navigation, route }) => {
  const [appState, setAppState] = useState(AppState.currentState);
  const {
    messages = [],
    setMessages = () => {},
    onSend = () => {},
    image = null,
    setImage = () => {},
    inputMessage = null,
    setInputMessage = () => {},
    profile = null,
    getChats,
    orderChats,
    saveChat,
    getChatImage
  } = useChatScreen({ navigation, route })
  const {
    userAlert,
    setUserAlert
} = useprofileContext()
  const { dataProfile } = useContext(UserContext)
  const {userData} =  useContext(AuthContext)
  const { id: orderId } = route.params
  const orderNumber = route.params?.orderNumber
  const [showImagePreview, setShowImagePreview] = useState(false)
  const [selectedImage, setSelectedImage] = useState(null)
  
  // const orderId = '65e46486870eb461e752f9f0'

  const filterImages = src => {
    setImage(image.filter(item => item !== src))
  }

  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (appState.match(/inactive|background/) && nextAppState === 'active') {
        getChats({orderId})
      }
      setAppState(nextAppState);
    };

    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription.remove();
    };
  }, [appState]);

  useEffect(() => {
    if(!Object.keys(orderChats)?.includes(orderId)){
      getChats({orderId})
    }
  },[])

  const updateMessages = async () => {
    if(Object.keys(orderChats)?.includes(orderId)){
      let tempChatMessages = []
      for(let i = 0; i < orderChats?.[orderId]?.length; i++){
        let message = orderChats?.[orderId]?.[i]
        if(message?.imageId?.length && !message?.image?.length){
          let image = await getChatImage({imageId: message?.imageId})
          message.image = image
          tempChatMessages.push(message)
        }else{
          tempChatMessages.push(message)
        }
      }
      setMessages(tempChatMessages)
    }
  }

  useEffect(() => {
      updateMessages()
  },[orderChats])

  // useEffect(() => {
  //   saveChat(orderId,messages)
  // },[messages])

  const renderAccessory = props => {
    return (
      <View style={styles.rowDisplay}>
        {image.map(item => (
          <View key={`${Math.random()}`} style={styles.accessoryContainer}>
            <Image source={{ uri: item }} style={styles.accessoryImg} />
            <Entypo
              onPress={() => filterImages(item)}
              name="circle-with-cross"
              size={18}
              style={styles.accessoryIcon}
              color="black"
            />
          </View>
        ))}
      </View>
    )
  }

  const renderSend = props => {
    return (
      <Send {...props} sendButtonProps={{ ...props, onPress: onSend }}>
        <View>
          <Ionicons
            name="send"
            size={30}
            color={colors.black}
            style={styles.sendIcon}
          />
        </View>
      </Send>
    )
  }

  const renderChatEmpty = props => {
    return (
      <View>
        <TextDefault
          style={styles.emptyChat}
          textColor={colors.fontSecondColor}
          H3>
         No messages yet
        </TextDefault>
      </View>
    )
  }

  const renderBubble = props => {
    return (
      <Bubble
        {...props}
        textStyle={{
          right: {
            color: colors.white
          },
          left: {
            color: colors.black
          }
        }}
        wrapperStyle={{
          right: styles.bubbleRight,
          left: styles.bubbleLeft
        }}
        usernameStyle={{ color: colors.fontSecondColor }}
      />
    )
  }

  const scrollToBottomComponent = () => {
    return (
      <FontAwesome name="angle-double-down" size={22} color={colors.primary} />
    )
  }

  const pickImage = async () => {
    try {
        ImagePicker.openPicker({
            width: 300,
            height: 200,
            cropping: true,
            includeBase64: true
          }).then(async image => {
            if (!image.canceled) {
              let riderId = userData?._id 
              let riderName = userData?.name
              const message = {
                _id: Math.random().toString(36).substring(7),
                image: `${base64Text}${image.data}`?.replace(/'/g, ''),
                text: '',
                createdAt: new Date().valueOf(),
                user: {
                  _id: riderId,
                  name : riderName,
                  type: "rider"
                },
              };
               onSend({message, orderId})
            } else {
                alert('You did not select any image.');
            }
          });

    } catch (error) {

    }

};


  const renderComposer = props => (
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Composer {...props} />
      <Ionicons
            name="attach"
            size={30}
            onPress={pickImage}
            color={colors.darkgreen}
            style={styles.sendIcon}
          />
          <Ionicons
            onPress={() => onSend({orderId})}
            name="send"
            size={30}
            color={colors.darkgreen}
            style={styles.sendIcon}
          />
    </View>
  );

  const filteredMessages = messages?.filter(message => message)?.map(message => {

    let newMsg = message
    newMsg['_id'] = Math.random().toString(36).substring(7)
    return newMsg
  })?.sort((a,b) => b?.createdAt - a?.createdAt)


  const showSupportMessage = async() => {
    let messageShown = await AsyncStorage.getItem(`supportMessage-${orderId}`)
    if(!messageShown){
      setUserAlert({
        title: 'info',
        message: 'You can chat with customer and Restaurant in this chat',
        component : <View style={{ alignItems: 'center', justifyContent: 'center'}}>
          <TextDefault H3 center style={{ marginTop: scale(20) }}>
            You can chat with <TextDefault H3 bolder>Restaurant and Customer{'\n'} </TextDefault> in this chat
          </TextDefault>
          <TextDefault H3 center style={{ marginTop: scale(20) }}>
            use <TextDefault H3 bolder>@support{'\n'} </TextDefault>
            in case of any issues
          </TextDefault>
        </View>
      })
      await AsyncStorage.setItem(`supportMessage-${orderId}`, 'true')
    }
  }

  useEffect(() => {
    showSupportMessage()
  },[])


const renderCustomMessage = (props) => {
  const { currentMessage } = props;

  const message = currentMessage;

  let isCustomer = message?.user?.type === 'customer' || message?.user?.type === 'user'
  let isRider = message?.user?.type === 'rider'
  let isRestaurant = message?.user?.type === 'restaurant'
  let isSupport = message?.user?.type === 'support'

  let userName = `${message?.user?.type?.[0]?.toUpperCase()}${message?.user?.type?.slice(1)}`
  if(isRider){
    userName = 'You'
  }

  return (
    <View style={{
      backgroundColor: isCustomer ? colors.customerColor : isRider ? colors.riderColor : isRestaurant ? colors.restaurantColor : colors.supportColor,
      borderRadius: scale(15),
      borderBottomRightRadius: isRider ? 0 : scale(15),
      borderBottomLeftRadius: !isRider ? 0 : scale(15),
      minWidth: scale(100),
      maxWidth: scale(200),
      padding: scale(10),
      marginVertical: scale(5),
      alignSelf: isRider ? 'flex-end' : 'flex-start',
      marginRight: isRider ? scale(10) : 0,
      marginLeft: !isRider ? scale(10) : 0
    }}>
      <TextDefault style={[{ fontWeight: 'bold', fontSize: scale(15), color: isSupport || isCustomer ? colors.white : colors.black, marginBottom: scale(5)}]}>{userName}</TextDefault>
      <TextDefault style={[{ fontSize: scale(15), color: isSupport || isCustomer ? colors.white : colors.black}]}>{message?.text}</TextDefault>
      {message?.image?.length || message?.imageId?.length ? 
        <TouchableOpacity onPress={() => {
          if(message?.image?.length){
          setSelectedImage(message?.image)
          setShowImagePreview(true)
          }else{
            toast('Image not found','info')
          }
        }}>
          { message?.image?.length ? <Image source={{ uri: message?.image }} style={{ width: scale(150), height: scale(150), borderRadius: scale(10),}} />: 
          <Image source={placeHolderImage} style={{ width: scale(150), height: scale(150), borderRadius: scale(10),}} />}
        </TouchableOpacity>
      
      : null}
    </View>
  )
};

  return (

    <>
      {showImagePreview ? <ImageView
        images={[{ uri: selectedImage }]}
        imageIndex={0}
        visible={showImagePreview}
        onRequestClose={() => setShowImagePreview(false)}
      /> : null}
    <GiftedChat
    messages={filteredMessages}
    user={{
      _id: userData?._id
    }}
    // renderBubble={renderBubble}
    // renderSend={renderSend}
    scrollToBottom
    scrollToBottomComponent={scrollToBottomComponent}
    renderAvatar={null}
    renderUsernameOnMessage
    renderChatEmpty={renderChatEmpty}
    inverted={Platform.OS !== 'web' || messages.length === 0}
    timeTextStyle={{
      left: { color: colors.fontMainColor },
      right: { color: colors.horizontalLine }
    }}
    // actionSheet={}
    // renderActions={handleAttachmentPress}
    // renderInputToolbar={renderInputToolbar}
    renderComposer={renderComposer}
    alwaysShowSend
    onSend={onSend}
    placeholder="Message"
    textInputStyle={{ paddingTop: 10 }}
    renderAccessory={image.length > 0 ? renderAccessory : null}
    text={inputMessage}
    onInputTextChanged={m => setInputMessage(m)}
    renderMessage={renderCustomMessage}
  />
    </>
    
  )
}

export default ChatScreen
