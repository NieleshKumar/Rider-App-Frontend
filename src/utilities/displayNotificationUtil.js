import notifee, { AndroidImportance, AndroidCategory, EventType } from '@notifee/react-native';
import { useNavigation } from '@react-navigation/native';
import { call, event } from 'react-native-reanimated';
import { NOTIFICATION_CONSTANTS, notificationRoutes, rupeeSymbol } from './constants';
import AsyncStorage from '@react-native-async-storage/async-storage'

export async function displayIncomingOrderNotification(remoteMessage = null, callback = () => {}) {
  await notifee.requestPermission()
  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
    id: 'incomingOrder',
    name: 'incomingOrder Notifications',
    importance: AndroidImportance.HIGH,
});
remoteMessage = remoteMessage?.data
await notifee.displayNotification({
  title: '<b> New Incoming order</b>',
  body: remoteMessage?.message,
  data: remoteMessage?.orderData,
  android: {
    channelId,
    // Recommended to set a category
    category: AndroidCategory.CALL,
    // Recommended to set importance to high
    importance: AndroidImportance.HIGH,
    // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
    // pressAction is needed if you want the notification to open the app when pressed
    pressAction: {
        id: 'default',
    },}
})
notifee.onForegroundEvent(({ type, detail }) => {
  switch (type) {
    case EventType.DISMISSED:
      console.log('User dismissed notification');
      break;
    case EventType.PRESS:
      callback()
      // console.log('User dismissed notification', detail.notification);
      break;
  }
})
}



const notificationClickHandler = (type, detail, navigation) => {
  if (type === 1) {
    const notification = detail.notification;
    const action = notification.android?.pressAction;
    if (action) {
      const data = detail?.notification?.data
      
      const notificationType = detail?.notification?.data?.type
      if(Object.keys(notificationRoutes)?.includes(notificationType)){
      
        AsyncStorage.setItem(notificationType,JSON.stringify(data)).then(res => {
      
          navigation.navigate(notificationRoutes[notificationType])
      
        }).catch(err => console.log(err))
      }
    }
  }
}

export async function displayNotification(remoteMessage = null, callback = () => {}) {
  await notifee.requestPermission()
  // console.log(remoteMessage)

  const data = JSON.parse(remoteMessage?.data?.data ?? "{}")

  // Create a channel (required for Android)
  const channelId = await notifee.createChannel({
      id: 'important',
      name: 'Important Notifications',
      importance: AndroidImportance.HIGH,
  });
  notifee.displayNotification({
    title: data?.title ?? data?.info?.title ?? data?.data?.title ?? NOTIFICATION_CONSTANTS.title,
    body: data?.message ??  data?.info?.message ?? data?.data?.message,
    data: data?.info ?? data?.data,
    android: {
      channelId,

    // Remote image
    // largeIcon: require('../assets/images/hot_delivery.png'),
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

export async function onDisplayNotification(remoteMessage = null, callback = () => {}) {
    // Request permissions (required for iOS)
    // const navigation = useNavigation()
    await notifee.requestPermission()
    // console.log(remoteMessage)

    // Create a channel (required for Android)
    const channelId = await notifee.createChannel({
        id: 'important',
        name: 'Important Notifications',
        importance: AndroidImportance.HIGH,
    });

    // Display a notification
    await notifee.displayNotification({
        // title: remoteMessage?.notification?.title ?? 'Notification Title',
        title: '<b> New Incoming Multi order</b>',
        body: `<h3>${rupeeSymbol}. ${remoteMessage?.orderData?.riderShare + remoteMessage?.orderData?.additionalRiderShare}</h3> - <h3>${((remoteMessage?.routeData?.distance ?? 0)/ 1000).toFixed(1)} km`,
        
        data:JSON.parse(remoteMessage?.data?.data),
        android: {
            channelId,
            // Recommended to set a category
            category: AndroidCategory.CALL,
            // Recommended to set importance to high
            importance: AndroidImportance.HIGH,
            // smallIcon: 'name-of-a-small-icon', // optional, defaults to 'ic_launcher'.
            // pressAction is needed if you want the notification to open the app when pressed
            pressAction: {
                id: 'default',
            },
            actions: [
                {
                  title: '<b>Dance</b> &#128111;',
                  pressAction: { id: 'dance' },
                },
                {
                  title: '<p style="color: #f44336;"><b>Cry</b> &#128557;</p>',
                  pressAction: { id: 'cry' },
                },
              ],
        },
    });

    notifee.onForegroundEvent(({ type, detail }) => {
      switch (type) {
        case EventType.DISMISSED:
          // console.log('User dismissed notification', detail.notification);
          break;
        case EventType.PRESS:
          callback()
          // console.log('User dismissed notification', detail.notification);
          break;
      }
    })
}

export const intializeForeGroundNotification = async (navigation) => {
  
  
  notifee.onForegroundEvent(({ type, detail }) => {
   notificationClickHandler(type,detail, navigation)
  });

  notifee.onBackgroundEvent(async({type, detail}) => {
    notificationClickHandler(type,detail, navigation)
  })

  
}