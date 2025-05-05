import React, { useState, useEffect } from 'react';
import { Text, View } from 'react-native';

const BlinkingText = ({ text = null, component = null, blink = true }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible((prevIsVisible) => !prevIsVisible);
    }, 600);

    return () => clearInterval(interval);
  }, []);

  return (
    <View style={{ opacity: isVisible ? 1 : blink ?  0.5 : 1}}>
        {component ? component : null}
      {text ? <Text >{text}</Text> : null}
    </View>
  );
};

export default BlinkingText;