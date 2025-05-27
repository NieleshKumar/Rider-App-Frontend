import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { Dialog, Icon } from 'react-native-elements'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import OTPTextInput from 'react-native-otp-textinput'
import colors from '../../utilities/colors'
import { alignment } from '../../utilities/alignment'
import Spinner from '../../components/Spinner/Spinner'

const {width, height} = Dimensions.get('screen')

const AccountOTP = ({onVerify = () => {}, visible = false, loading = false, setVisible = () => {}}) => {

 
    const  otpInput = useRef(null)
    const [otp, setOtp] = useState('')

    const handleVerifyDeliveryOtp = () => {
       onVerify(otp)
    }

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
            <>{ visible ?
            <Dialog 
                overlayStyle={{
                    borderRadius: scale(20),
                    // paddingBottom: scale(-10)
                  }}
                collapsable
            >
                <TouchableOpacity
                    onPress={() => setVisible(false)}
                >
                    <Icon
                        name='close'
                        style={{
                            alignSelf: 'flex-end'
                        }}
                    />
                    </TouchableOpacity>
                <TextDefault bold H4 center>Enter OTP sent to Mobile no.</TextDefault>
                <OTPTextInput ref={otpInput}
                    inputCount={4}
                    defaultValue={otp}
                    handleTextChange={(text) => setOtp(text)}
                    onTextChange={(text,i) => console.log(text)}  
                    containerStyle={{
                        backgroundColor: colors.white,
                        padding: scale(10),
                        borderRadius: scale(20),
                        marginBottom: scale(20)
                    }}
                />
                <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={handleVerifyDeliveryOtp}
                    style={[styles.btn, { backgroundColor: colors.black }]}>
                    <TextDefault center H5 bold textColor={colors.white}>
                        {loading ? <Spinner size="small" /> : 'Verify'}
                    </TextDefault>
                </TouchableOpacity>
                <TextLabel center label={"Resend OTP"} />
            </Dialog>
            : null}</>
        </View>
    )
}

export default AccountOTP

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