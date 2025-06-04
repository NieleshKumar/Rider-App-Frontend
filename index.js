/**
 * @format
 */

import {AppRegistry} from 'react-native';
import App from './App';
import {name as appName} from './app.json';
import messaging from '@react-native-firebase/messaging'
import notifee, { AndroidImportance, AndroidCategory, EventType, AndroidVisibility } from '@notifee/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { orderConstants } from './src/utilities/fakeData';
import { ORDER_CANCELLED, ORDER_CHAT, ORDER_DELAY, ORDER_PREPARED, RIDER_DELAY, orderInfoUrl, rupeeSymbol } from './src/utilities/constants';
import hotUpdate from 'react-native-ota-hot-update';
import ReactNativeBlobUtil from 'react-native-blob-util';
import axios from 'axios';


// messaging().getToken().then(token => console.log(token))

messaging().setBackgroundMessageHandler(async remoteMessage => {
    try {
      
     
    const message = remoteMessage
    const value = await AsyncStorage.setItem('notification',JSON.stringify(remoteMessage));
    let incomingData = JSON.parse(message?.data?.data ?? '{}')
    const res = await AsyncStorage.setItem("orderNotification", JSON.stringify(incomingData?.data ?? {}))
    // Display a notification
    
    if(incomingData?.data?.type === orderConstants.INCOMINGORDER){
      try {
        let token = incomingData?.data?.token
        let orderId = incomingData?.data?.id
        let resp = await axios.get(`${orderInfoUrl}/${orderId}`,{headers: {Authorization: token}})
        if(resp.status !== 200){return}
  
  
        const channelId = await notifee.createChannel({
          id: 'incoming_order3',
          name: 'Important Notifications',
          importance: AndroidImportance.HIGH,
          category: AndroidCategory.CALL,
          sound: 'incoming_order',
          loopSound: true,
      });
        let remoteMessage = incomingData?.data
        remoteMessage['data']=resp.data?.order
        notifee.displayNotification({
          title: '<b> New Incoming order</b>',
          body: remoteMessage?.message,
          sound: 'incoming_order',
          id: 'incoming_order3',
          data: remoteMessage,
        android: {
          channelId,
          smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
          visibility: AndroidVisibility.PUBLIC,
          importance: AndroidImportance.HIGH,
          category: AndroidCategory.CALL,
          sound: 'incoming_order',
          loopSound: true,
          // pressAction is needed if you want the notification to open the app when pressed
          pressAction: {
            id: 'default',    
          },
          fullScreenAction:{
          
              // // For custom component:
              // id: 'default',
              // mainComponent: 'custom-component',
        
              // For Android Activity other than the default:
              visibility: AndroidVisibility.PUBLIC,
              importance: AndroidImportance.HIGH,
              category: AndroidCategory.CALL,
              id: 'full-screen',
              launchActivity: 'com.fudeaze.rider.MainActivity',
              
          },
          lightUpScreen: true,
          
  
        },
        });
        const res = await AsyncStorage.setItem("incomingOrder", JSON.stringify(incomingData?.data ?? {}))
      } catch (error) {
        console.log('error',error)
      }
    }else if (incomingData?.type === ORDER_CHAT) {
      let data = JSON.parse(remoteMessage?.data?.data ?? "{}")
      let newMessage = data?.data?.messageData?.chatData
      let orderId = data?.data?._id
      let messageCount = newMessage?.messageCount

      let savedChat = await AsyncStorage.getItem(`chat-${orderId}`)
      let messages = savedChat?.length ? JSON.parse(savedChat) : []
      // Insert the newMessage in the correct position
      
      for (let i = 0; i < messages?.length; i++) {
        if (newMessage?.messageCount < messages?.[i]?.messageCount) {
          messages.splice(i, 0, newMessage);
          break;
        }
      }

      // If the newMessage has the highest messageCount, add it at the end
      if (!messages?.includes(newMessage)) {
        messages?.push(newMessage);
    }
    await AsyncStorage.setItem(`chat-${orderId}`, JSON.stringify(messages ?? []))
    data = JSON.parse(remoteMessage?.data?.data ?? "{}")

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'important',
        name: 'Important Notifications',
        importance: AndroidImportance.HIGH,
        // sound: 'incoming_order'
    });
    notifee.displayNotification({
      title: data?.title ?? data?.info?.title ?? data?.data?.title ?? NOTIFICATION_CONSTANTS.title,
      body: data?.message ??  data?.info?.message ?? data?.data?.message,
      data: data?.info ?? data,
      android: {
        channelId,
        // sound: 'incoming_order',
        // loopSound: true,
      // Remote image
      // largeIcon: require('../assets/images/hot_delivery.png'),
      importance: AndroidImportance.HIGH,
        category: AndroidCategory.CALL,
      smallIcon: 'ic_launcher',
      // circularLargeIcon: require('../assets/images/hot_delivery.png'),
      // style:{ 
      //   type: AndroidStyle.BIGPICTURE,`
      //   // picture: getbase64Image(data?.info?.image)
      // },
      pressAction: {
          id: 'default',
          launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
          mainComponent: 'App', // for React Navigation
        
      }
    },
      });
    }
   else if (incomingData?.type === orderConstants.MONEYCREDITED) {
    try {
      const channelId = await notifee.createChannel({
        id: orderConstants.MONEYCREDITED,
        name: orderConstants.MONEYCREDITED,
        importance: AndroidImportance.HIGH,
    });

      let remoteMessage = incomingData
      notifee.displayNotification({
        title: '<b>Amount Credited </b>',
        body: `<h3>${incomingData?.message} </h3>`,
        data: remoteMessage,
      android: {
        channelId,
        smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
        importance: AndroidImportance.HIGH,
        category: AndroidCategory.CALL,
        // pressAction is needed if you want the notification to open the app when pressed
        pressAction: {
          id: 'default',
          launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
          mainComponent: 'App', // for React Navigation
        
      }
       
      },
    });
    notifee.onBackgroundEvent(async ({ type, detail }) => {
      if (type === 1) {
        console.log('alert store')
        await AsyncStorage.setItem('alert',JSON.stringify(incomingData))
      }
    })
    } catch (error) {
      console.log(error)
    }
  }
    else if (incomingData?.status === ORDER_CANCELLED) {
      try {

        let remoteMessage = incomingData
        notifee.displayNotification({
          title: '<b>Alert !!! Order Cancelled </b>',
          body: `<h3>OrderId : ${remoteMessage?.orderNumber} </h3>`,
          data: remoteMessage,
        android: {
          channelId,
          smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
          importance: AndroidImportance.HIGH,
          category: AndroidCategory.CALL,
          // pressAction is needed if you want the notification to open the app when pressed
          pressAction: {
            id: 'default',
            launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
            mainComponent: 'App', // for React Navigation
          
        }
         
        },
      });
      notifee.onBackgroundEvent(async ({ type, detail }) => {
        if (type === 1) {
          await AsyncStorage.setItem('alert',JSON.stringify(incomingData))
        }
      })
      } catch (error) {
        console.log(error)
      }

    }
    else if (incomingData?.status === ORDER_PREPARED) {
      try {

        let remoteMessage = incomingData
        notifee.displayNotification({
          title: '<b>Alert !!! Order Prepared </b>',
          body: `<h3>OrderId : ${remoteMessage?.orderNumber} </h3>`,
          data: remoteMessage,
        android: {
          channelId,
          smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
          importance: AndroidImportance.HIGH,
          category: AndroidCategory.CALL,
          // pressAction is needed if you want the notification to open the app when pressed
          pressAction: {
            id: 'default',
            launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
            mainComponent: 'App', // for React Navigation
          
        }
         
        },
      });
      notifee.onBackgroundEvent(async ({ type, detail }) => {
        if (type === 1) {
          await AsyncStorage.setItem('alert',JSON.stringify(incomingData))
        }
      })
      } catch (error) {
        console.log(error)
      }

    }
    else if (incomingData?.type === RIDER_DELAY) {
      // console.log('here')
      try {

        let remoteMessage = incomingData
        notifee.displayNotification({
          title: '<b>Alert !!! Order Delayed </b>',
          body: `<h3>OrderId : ${remoteMessage?.orderId} </h3>`,
        android: {
          channelId,
          smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
          importance: AndroidImportance.HIGH,
          category: AndroidCategory.CALL,
          // pressAction is needed if you want the notification to open the app when pressed
          pressAction: {
            id: 'default',
            launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
            mainComponent: 'App', // for React Navigation
          
        }
         
        },
      });
      notifee.onBackgroundEvent(async ({ type, detail }) => {
        if (type === 1) {
          await AsyncStorage.setItem('alert',JSON.stringify(incomingData))
        }
      })
      } catch (error) {
        console.log(error)
      }
    }else if (incomingData?.type === 'bundleUpdate') {
      let data = incomingData
      let bundelUrl = data?.data?.bundleUrl
      let version = data?.data?.version
      if (bundelUrl && version) {
        hotUpdate.downloadBundleUri(ReactNativeBlobUtil, bundelUrl, version, {
          updateSuccess: () => {},
          updateFail: (message) => {},
          // restartAfterInstall: true,
        });
      }

      
    }
    
    else{
      notifee.displayNotification({
      title: message?.notification?.title ?? 'simple title',
      body: message?.notification?.body ?? 'simple body',
      android: {
        channelId,
        smallIcon: 'ic_launcher', // optional, defaults to 'ic_launcher'.
        importance: AndroidImportance.HIGH,
        // pressAction is needed if you want the notification to open the app when pressed
        pressAction: {
          id: 'default',
          launchActivity: 'com.fudeaze.rider.MainActivity', // for Android
          mainComponent: 'App', // for React Navigation
        
      }
        
      },
    });
  }
    } catch (error) {
        console.log(error)
    }
    // Linking.openURL("app://notifeeapp")
  });
  
  notifee.onBackgroundEvent(async () => {
    
  })


AppRegistry.registerComponent(appName, () => App);
