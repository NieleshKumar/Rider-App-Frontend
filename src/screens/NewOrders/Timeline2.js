import { StyleSheet, Text, View } from 'react-native'
import Timeline from 'react-native-timeline-flatlist';
import React from 'react'

const Timeline2 = () => {
    const data = [
        {
          time: '1',
          title: 'Event 1',
          description:
            'Lorem Ipsum is simply dummy text of the printing.',
          circleColor: 'red',
          lineColor: 'red',
        },
        {
          time: '2',
          title: 'Event 2',
          description:
            'Lorem Ipsum is simply dummy text of the printing.',
        },
        {time: '3', title: 'Event 2'},
        {
          time: '5',
          title: 'Event 3',
          description:
            'Lorem Ipsum is simply dummy text of the printing.',
          lineColor: '#009688',
        },
        {
          time: '4',
          title: 'Event 4',
          description:
            'Lorem Ipsum is simply dummy text of the printing.',
          circleColor: '#009688',
        },
      ];
    
      return (
        <View style={styles.container}>
          <Text style={styles.title}>Custom TimeLine Example</Text>
          <Timeline
          style={styles.Timeline}
            data={data}
            circleSize={20}
            circleColor="rgb(45,156,219)"
            lineColor="rgb(45,156,219)"
            
            timeContainerStyle={{
              minWidth: 52, 
              
              marginTop: -5}}
            timeStyle={{
              textAlign: 'center',
              backgroundColor: '#ff9797',
              color: 'white',
              padding: 5,
              borderRadius: 13,
            }}
            detailContainerStyle={{
            }}
            listViewStyle = {{
                backgroundColor: 'green'
            }}
            descriptionStyle={{color: 'gray'}}
            options={{
              style: {paddingTop: 5},
            }}
          />
        </View>
      );
}

export default Timeline2

const styles = StyleSheet.create({
    container: {
      flex: 1,
    },
    title: {
      padding: 16,
      fontSize: 20,
      textAlign: 'center',
      fontWeight: 'bold',
    },
    Timeline: {
      // backgroundColor: 'red'
    }
  });