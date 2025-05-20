import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { AnimatedCircularProgress } from 'react-native-circular-progress';
import { NO_RESPOSE_TIME } from '../../../utilities/constants';

const Countdown = ({price = 0, distance =0, noResponse=() => {}}) => {
  const [inputValue, setInputValue] = useState(NO_RESPOSE_TIME);
  const [remainingTime, setRemainingTime] = useState(inputValue);
  const [isCounting, setIsCounting] = useState(false);

  useEffect(() => {
    let interval;
    if (isCounting && remainingTime > 0) {
      interval = setInterval(() => {
        setRemainingTime((prevTime) => (prevTime > 0 ? prevTime - 1 : 0));
      }, 1000);
    } else if (remainingTime === 0 && isCounting) {
      setIsCounting(false);
      noResponse()
    }

    return () => clearInterval(interval);
  }, [isCounting, remainingTime]);

  const startCountdown = () => {
    setIsCounting(true);
    setRemainingTime(inputValue);
  };

  const resetCountdown = () => {
    setIsCounting(false);
    setRemainingTime(inputValue);
  };

  const formatTime = (time) => {
    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / 1000 / 60) % 60);
    const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
    const days = Math.floor(time / (1000 * 60 * 60 * 24));

    return `${days}d ${hours}h ${minutes}m ${seconds}s`;
  };

  useEffect(() => {
    startCountdown()
  },[])

  return (
    <View style={styles.container}>
      {/* <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={inputValue}
        onChangeText={(text) => setInputValue(parseInt(text))}
      />
      <Button title="Start Countdown" onPress={startCountdown} />
      <Button title="Reset Countdown" onPress={resetCountdown} />
      <Text style={styles.text}>
        {isCounting ? remainingTime : `Set the countdown and start`}
      </Text> */}
          <AnimatedCircularProgress
              size={200}
              width={20}
              fill={remainingTime/inputValue * 100 }
              tintColor="#00e0ff"
              backgroundColor="white"
              arcSweepAngle={360}
              rotation={0}
              // onAnimationComplete={onAnimationComplete}
              >
              {
                  (fill) => (
                    <View>
                      <Text style={styles.price}>
                          {'\u20B9'+ price}
                      </Text>
                      <Text style={styles.price}>
                          {distance} km
                      </Text>
                      </View>
                  )
              }
          </AnimatedCircularProgress>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    backgroundColor: 'black'
  },
  input: {
    width: 200,
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
  },
  text: {
    fontSize: 24,
    marginTop: 20,
  },
  price: {
    color: 'white',
    fontSize: 30,
    textAlign: 'center'
  }
});

export default Countdown;
