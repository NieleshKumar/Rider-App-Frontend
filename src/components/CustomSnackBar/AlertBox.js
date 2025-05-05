import { StyleSheet, View } from 'react-native'
import React from 'react'
import { Button, Dialog, Icon } from 'react-native-elements'
import colors from '../../utilities/colors'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import { useprofileContext } from '../../context/profile'

const AlertBox = () => {

    const {
        userAlert,
        setUserAlert
    } = useprofileContext()
    

    return (
        <>{userAlert?.message?.length ?
            <View style={{
                position: 'absolute',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Dialog 
                isVisible={userAlert?.message?.length > 0}
                    overlayStyle={{
                        borderRadius: scale(20)
                    }}
                    style={{
                        borderRadius: scale(10)

                    }}>
                    
                    <View style={{
                        backgroundColor: colors.primary,
                        width: scale(220),
                        height: scale(100),
                        marginTop: (-60),
                        borderRadius: scale(30),
                        justifyContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        flexDirection: 'row'
                    }}>
                        <TextDefault H1 bolder style={{alignItems: 'center'}}>
                            { userAlert?.title ?? "Alerts"} 
                        </TextDefault>
                        <Icon type='ionicon' name={userAlert?.icon ?? 'alert-circle'} size={scale(40)}/>

                    </View>
                    {
                        userAlert?.component ?
                        userAlert?.component :
                    <View style={{ marginVertical: scale(15), alignItems: 'center' }}>
                        <TextDefault H3 bold center>{userAlert?.component ?? userAlert?.message}</TextDefault>

                    </View>
                    }

                    <View>
                        <Button title={'OK'}
                            onPress={() => {
                                setUserAlert(null)
                                userAlert?.onPress ? userAlert?.onPress() : null
                            }}
                            buttonStyle={{
                                borderRadius: scale(10),
                                backgroundColor: colors.spinnerColor,
                                marginVertical: scale(5),
                                height: scale(50),
                            }}
                            style={{
                                borderRadius: scale(20)
                            }} />

                    </View>
                </Dialog>
            </View> : null}</>
    )
}

export default AlertBox

const styles = StyleSheet.create({
    tableContainer: {
        flex: 1,
        flexDirection: 'row',
    },
    leftColumn: {
        width: '70%',
        backgroundColor: '#f0f0f0', // Light gray background for reference
        padding: 10,
    },
    rightColumn: {
        width: '30%',
        backgroundColor: '#e0e0e0', // Light blue background for reference
        padding: 10,
    },
    loading: {
        position: 'absolute',
        left: scale(-20),
        right: scale(-20),
        top: scale(-20),
        bottom: scale(-30),
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(0,0,0,0.2)'
    }
})