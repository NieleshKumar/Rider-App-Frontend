import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated, Alert } from 'react-native';
// import { MAX_TIME, colors, scale } from '../../utilities';
// import { TextDefault } from '../Text';
import BlinkingText from './BlinkingText';
import { useNavigation } from '@react-navigation/native';
// import BlinkingText from './BlinkingText';
import messaging from '@react-native-firebase/messaging'
import AsyncStorage from '@react-native-async-storage/async-storage';
import { scale } from '../../utilities/scaling';
import colors from '../../utilities/colors';
import TextDefault from '../Text/TextDefault/TextDefault';

const CustomSnackbar = () => {


  const navigation = useNavigation()

  const [snackbarVisible, setSnackbarVisible] = useState(false);
  const [orderData, setOrderData] = useState(null)
  const [timeLeft, setTimeleft] = useState(20)

  const translateY = new Animated.Value(100);

  const showSnackbar = () => {
    setSnackbarVisible(true);
    
  };

  const convertData = (data) => {

    let convertedData = {}

    Object.keys(data).forEach(key => {
      let value = null
      try {
        value = JSON.parse(data[key])
      } catch (error) {
        value = data[key]
      } 
      convertedData = {...convertedData, [key]: value}
    })
    return convertedData
}



  useEffect(() => {
    if(snackbarVisible){
        Animated.timing(translateY, {
            toValue: 0,
            duration: 500,
            useNativeDriver: true,
          }).start();
    }

  },[snackbarVisible])

  // useEffect(() => {
  //   s
  // })

  const hideSnackbar = () => {
    Animated.timing(translateY, {
      toValue: 200,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setSnackbarVisible(false));
  };


  const handleSnackBarClick = async() => {
    hideSnackbar()
    const asyncData = await AsyncStorage.getItem('orderData')
    const newOrderData = JSON.parse(asyncData)
    // navigation.navigate('AddMenu')
    try {
      
      navigation.navigate('Orders',{

        screen: 'IncomingOrder',
        params:
        {
        //   activeBar: 0,
          orderData: newOrderData,
        // //   remainingTime: getRemainingTime(newOrderData?.createdAt) ,
        //   createdAt: newOrderData?.createdAt,
        //   MAX_TIME,
        //   acceptanceTime: getAcceptanceTime(newOrderData?.orderDate),
        //   preparationTime: newOrderData?.acceptanceTime,
        //   isRinged: newOrderData?.isRinged
        }
       
      
      }
        
      );
    } catch (error) {
      console.log('error',error)
    }

  }

  return (
    
        <Animated.View style={[
          styles.snackbar, 
        { transform: [{ translateY }] }, 
        {backgroundColor: colors.fire}
        ]}>
          <TouchableOpacity 
          onPress={handleSnackBarClick} 
          style={[styles.snackbar, { transform: [{ translateY }] }]}>
            {/* <Text style={styles.snackbarText}>This is a custom snackbar</Text> */}


            <BlinkingText component={
              <TextDefault
                H3
                bolder
                style={{
                  color: colors.white
                }}
              >You have a new order</TextDefault>
            } />
          </TouchableOpacity>
        </Animated.View>
      
  );
};

const styles = StyleSheet.create({

  button: {
    padding: 15,
    backgroundColor: '#3498db',
    borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
  },
  snackbar: {
    position: 'absolute',
    borderTopRightRadius: scale(15),
    borderTopLeftRadius: scale(15),
    bottom: 0,
    left: 0,
    right: 0,
    height: scale(60),
    backgroundColor: colors.fire,
    alignItems: 'center',
    padding: 16,
  },
  snackbarText: {
    color: 'white',
    fontSize: 16,
  },
});

export default CustomSnackbar;
