import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const TestingFadeScreen = () => {
    <View style={styles.container}>
    <View style={styles.leftPanel}></View>
    <View style={styles.rightPanel}></View>
  </View>
}

export default TestingFadeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        flexDirection: 'row', // Horizontal layout
      },
      leftPanel: {
        flex: 1,
        backgroundColor: 'red',
        height: 200
      },
      rightPanel: {
        flex: 1,
        backgroundColor: 'green',
      },
})