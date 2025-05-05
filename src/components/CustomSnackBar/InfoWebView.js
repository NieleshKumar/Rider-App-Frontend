
import { StyleSheet, Text, View, Modal, TouchableOpacity, Dimensions } from 'react-native'
import React, { useState } from 'react'
import { WebView } from 'react-native-webview'
import { Button, Icon } from 'react-native-elements'
import colors from '../../utilities/colors'
import { scale } from '../../utilities/scaling'

const InfoWebView = () => {
    const [showModal, setShowModal] = useState(false)

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={showModal}
            onRequestClose={() => setShowModal(false)}
        >
            <View style={styles.modalContainer}>
                <View style={styles.modalContent}>


                    <TouchableOpacity
                        style={styles.closeButton}
                        onPress={() => setShowModal(false)}
                    >
                        <Text style={styles.closeButtonText}>
                            <Icon name='close' type='material-community' color={'white'} />
                        </Text>
                    </TouchableOpacity>

                    <WebView
                        source={{ uri: 'https://www.fudeaze.com' }}
                        style={styles.webview}
                    />
                </View>
            </View>
        </Modal>
    )
}

export default InfoWebView

const styles = StyleSheet.create({
    modalContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)'
    },
    modalContent: {
        width: Dimensions.get('window').width * 0.9,
        height: Dimensions.get('window').height * 0.9,
        backgroundColor: 'white',
        borderRadius: 10,
        padding: 20
    },
    closeButton: {
        position: 'absolute',
        right: 10,
        top: 10,
        zIndex: 1,
        padding: 10,
        backgroundColor: colors.black,
        borderRadius: scale(10),
    },
    closeButtonText: {
        fontSize: 20,
        fontWeight: 'bold'
    },
    webview: {
        flex: 1,
        marginTop: 40
    }
})