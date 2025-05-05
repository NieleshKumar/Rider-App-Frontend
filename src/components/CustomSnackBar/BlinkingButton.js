import React, { useState, useEffect } from 'react';
import { ActivityIndicator, Text, TouchableOpacity, View } from 'react-native';
import TextDefault from '../Text/TextDefault/TextDefault';
import colors from '../../utilities/colors';

const BlinkingButton = ({
    text = null,
    component = null,
    customStyles = {},
    onPress = { onPress },
    loading = false,
    children=null

}) => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsVisible((prevIsVisible) => !prevIsVisible);
        }, 600);

        return () => clearInterval(interval);
    }, []);

    return (
        <TouchableOpacity style={
            {...customStyles,
             opacity: isVisible ? 1 : 0.5 }
        }>

           {children}
        </TouchableOpacity>
    );
};

export default BlinkingButton;