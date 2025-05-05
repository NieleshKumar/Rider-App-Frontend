


import { ActivityIndicator, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useContext } from 'react'
import { Button, Dialog, Icon, PricingCard } from 'react-native-elements'
import colors from '../../utilities/colors'
import TextDefault from '../Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { useOrder } from '../Order/useOrder'
import { FlashMessage } from '../FlashMessage/FlashMessage'
import { useNavigation } from '@react-navigation/native'
import { toast } from '../../utilities/commonUtilities'
import { rupeeSymbol } from '../../utilities/constants'
import { useUserContext } from '../../context/user'
import { useprofileContext } from '../../context/profile'
import { AuthContext } from '../../context/auth'
import notifee from '@notifee/react-native';
import { orderConstants } from '../../utilities/fakeData'
import AsyncStorage from '@react-native-async-storage/async-storage'

const MoneyCreditedBox = () => {
    const navigation = useNavigation()

    const {
        cancelRide,
        continueRide
    } = useOrderApi()

    const {moneyCredited, setMoneyCredited} = useprofileContext()
    const { token , userData, setUserData, logout} = useContext(AuthContext)

    const {
        delayedOrder,
        setDelayedOrder,
        delayedLoading,
        setDelayedLoading
    } = useOrder()

    const TableView = ({ left, right }) => {
        return <View style={{
            width: '100%',
            justifyContent: 'space-between',
            flexDirection: "row",
            marginVertical: scale(5)
        }}>

            <TextDefault H5 bold  >
                {left}:
            </TextDefault>

            <TextDefault H5   >
                {right}
            </TextDefault>
        </View>
    }


    const handleContinue = () => {
        continueRide(delayedOrder?.orderId).then(res => {
            if (res) {
                toast("Updated successfully", "success")
                setDelayedOrder(null)
            } else {
                toast("Failed to update server", "error")
            }
        })

    }
    const handleCancelRide = () => {
        // cancelRide(delayedOrder?.orderId).then(res => {
        //   if(res){
        //     FlashMessage({message: "Updated successfully"})
        //   }else{
        //     FlashMessage({message: "Failed to update server"})
        //   }
        //   setDelayedOrder(null)
        // })
        navigation.navigate("LiveOrderReport")
    }

    const handleCloseMoneyBox = async() => {
        setMoneyCredited(0)
        let tempUser = {...userData}
        tempUser.balance = tempUser.balance + moneyCredited
        setUserData(tempUser)
        notifee.cancelNotification(orderConstants.MONEYCREDITED)
        AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
    }

    return (
        <>{moneyCredited ?
            <View style={{
                position: 'absolute',
                // width: '100%',
                // height: '100%',
                // alignItems: 'center',
                justifyContent: 'center'
            }}>
                <Dialog
                    overlayStyle={{
                        borderRadius: scale(20)
                    }}
                    style={{
                        // width: '60%',
                        // height: '50%',
                        borderRadius: scale(10)

                    }}>
                    <View style={{
                        backgroundColor: colors.green,
                        width: scale(220),
                        height: scale(100),
                        marginTop: (-60),
                        borderRadius: scale(30),
                        justifyContent: 'center',
                        alignItems: 'center',
                        alignSelf: 'center',
                        flexDirection: 'row'
                    }}>
                        <TextDefault H1 bolder style={{ alignItems: 'center' }}>
                            {"Info "}
                        </TextDefault>
                        <Icon type='ionicon' name={'alert-circle'} size={scale(40)} />

                    </View>
                    {delayedLoading ? <ActivityIndicator size={scale(50)} style={styles.loading} /> : null}
                    <TextDefault H2 center bolder textColor={colors.textErrorColor}>
                    <Icon type='antdesign' name={'checkcircle'} size={scale(80)} color={colors.green} style={{marginVertical: scale(20)}}/>
                    </TextDefault>
                    <TextDefault H1 center bolder textColor={colors.green} style={{marginTop: scale(20)}}>
                        {rupeeSymbol} {Number(parseFloat(moneyCredited)).toFixed(2)}
                    </TextDefault>
                    <TextDefault H3 center bolder textColor={colors.black} style={{marginTop: scale(20)}}>
                        Credited to your wallet
                    </TextDefault>
                    <View style={{ marginVertical: scale(15) }}>
                        <Button title={'OK'}
                        TouchableComponent={TouchableOpacity}
                            onPress={handleCloseMoneyBox}
                            buttonStyle={{
                                borderRadius: scale(10),
                                backgroundColor: colors.green,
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

export default MoneyCreditedBox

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