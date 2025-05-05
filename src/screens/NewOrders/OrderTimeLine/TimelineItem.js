import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TextDefault from '../../../components/Text/TextDefault/TextDefault';

const TimelineItem = ({ item }) => {
    return (
      <View style={styles.itemContainer}>
        <TextDefault>{item?.name}</TextDefault>
        <TextDefault>{item?.name}</TextDefault>
        <TextDefault>{item?.name}</TextDefault>
      </View>
    );
  };

export default TimelineItem

const styles = StyleSheet.create({
    container: {
      // ...styles for the overall container
    },
    header: {
      // ...styles for the header text
    },
    itemContainer: {
      // ...styles for each timeline item, including borders and colors
    },
    // ...other styles for text, icons, separators, etc.
  });