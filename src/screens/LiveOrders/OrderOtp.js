import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { Dialog, Icon } from 'react-native-elements'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import OTPTextInput from 'react-native-otp-textinput'
import colors from '../../utilities/colors'
import { alignment } from '../../utilities/alignment'
import { useOrder } from '../../components/Order/useOrder'
import useOrderApi from '../NewOrders/useOrderApi'
import { toast } from '../../utilities/commonUtilities'
import Spinner from '../../components/Spinner/Spinner'

const {width, height} = Dimensions.get('screen')

const OrderOtp = ({onVerify = () => {}, onClose = () => {}, orderId=null}) => {

    const {
        updatingOrderStatus,
        setUpdatingOrderStatus,
        ongoingOrders,
        setOngoingOrders,
        currentRiderStatus,
        setCurrentRiderStatus,
        currentLiveOrderIndex, 
        setCurrentLiveOrderIndex,
        displayVerifyOtp,
        setDisplayVerifyOtp,
        deliveryOtp,
        setDeliveryOtp
    } = useOrder()

   const { verifyOrderOtp } = useOrderApi()
 
    const  otpInput = useRef(null)
    const [otp, setOtp] = useState('')
    const [otpError, setOtpError] = useState(false)

    const handleVerifyDeliveryOtp = () => {
        // const orderId = ongoingOrders?.[currentLiveOrderIndex]?.details?.orderData?._id
        setUpdatingOrderStatus(true)
        if(orderId){
            verifyOrderOtp(orderId,otp).then(res => {
                setUpdatingOrderStatus(false)
                if(res){
                    setDisplayVerifyOtp(false)
                    onVerify()
                }else{
                    setOtpError(true)
                }
            }).catch(err => {
                setUpdatingOrderStatus(false)
                toast("Error verifying OTP", "error")
                console.log(err)
            })
        }else{
            toast("Error verifying OTP", "error")
            setUpdatingOrderStatus(false)
            setOtpError(true)
    
        }
    }

    useEffect(() => {
        if(otpError){
            setOtpError(false)
        }
    },[otp])

    useEffect(() => {
       
            setOtp('')
        
    },[displayVerifyOtp])

    const TextLabel = ({ label, center = false }) => {
        return (
            <TouchableOpacity>
            <TextDefault H5 bolder underLine center={center} style={{
                marginLeft: center ? 0 : scale(40),
                marginTop: scale(10),
                // marginBottom: scale(-15),

            }}>{label}</TextDefault>
            </TouchableOpacity>
        )
    }
    return (
        <View>
            <>{ displayVerifyOtp ?
            <Dialog 
                overlayStyle={{
                    borderRadius: scale(20),
                    // paddingBottom: scale(-10)
                  }}
                collapsable
                
                onBackdropPress={onClose}
                
            >
                <TouchableOpacity
                    onPress={onClose}
                    style={{
                        alignItems: 'flex-end'
                    }}
                >
                    <Icon
                        name='close'
                        style={{
                            alignSelf: 'flex-end',
                            backfaceColor: 'red'
                        }}
                        onPress={onClose}
                    />
                    </TouchableOpacity>
                <TextDefault bold H4 center>Request OTP from customer</TextDefault>
                <OTPTextInput ref={otpInput}
                autoFocus={true}
                    inputCount={4}
                    defaultValue={otp}
                    handleTextChange={(text) => setOtp(text)}
                    containerStyle={{
                        backgroundColor: colors.white,
                        padding: scale(10),
                        borderRadius: scale(20),
                        marginBottom: scale(20)
                    }}
                />
                {otpError ?  <TextDefault center H4 textColor={colors.nonveg}>OTP error</TextDefault> : null}
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleVerifyDeliveryOtp}
                    style={[styles.btn, { backgroundColor: colors.black, marginTop: scale(10) }]}>
                    <TextDefault center H5 bold textColor={colors.white}>
                        {updatingOrderStatus ? <Spinner size="small" /> : 'Verify'}
                    </TextDefault>
                </TouchableOpacity>
                <TextLabel center label={"Resend OTP"} />
            </Dialog>
            : null}</>
        </View>
    )
}

export default OrderOtp

const styles = StyleSheet.create({
    
    btn: {
        alignSelf: 'center',
        alignItems: 'center',
        justifyContent: 'center',
        width: width * 0.5,
        borderRadius: 10,
        height: height * 0.07,
        ...alignment.MBmedium
      },
})