import { FlatList, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import TimelineItem from './TimelineItem';
import { fakeOrderTImelineData } from '../../../utilities/fakeData';

const OrderTimeline = () => {
    const timelineData = [...fakeOrderTImelineData];
    return (
        <View style={styles.container}>
          <Text style={styles.header}>Ongoing Trips</Text>
          <FlatList
            data={timelineData}
            renderItem={({ item }) => (
              <TimelineItem item={item} />
            )}
            keyExtractor={(item) => item?.id}
          />
        </View>
      );
}

export default OrderTimeline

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