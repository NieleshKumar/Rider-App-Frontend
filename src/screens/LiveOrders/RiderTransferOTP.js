import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useRef, useState } from 'react'
import { alignment } from '../../utilities/alignment'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import { Dialog, Icon } from 'react-native-elements'
import OTPTextInput from 'react-native-otp-textinput'
import colors from '../../utilities/colors'


const {width, height} = Dimensions.get('screen')

const RiderTransferOTP = ({visible = false, onVerify= () => {}, setVisible = () => {}}) => {
    const  otpInput = useRef(null)
    const [otp, setOtp] = useState('')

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

    const handleVerify = () => {
        setVisible(false)
        onVerify(otp)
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
                <TextDefault bold H4 center>Request OTP from Rider</TextDefault>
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
                    onPress={handleVerify}
                    style={[styles.btn, { backgroundColor: colors.black }]}>
                    <TextDefault center H5 bold textColor={colors.white}>
                       Verify
                    </TextDefault>
                </TouchableOpacity>
                <TextLabel center label={"Resend OTP"} />
        </Dialog>: null}
        </>
        </View>
        
  )
}

export default RiderTransferOTP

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