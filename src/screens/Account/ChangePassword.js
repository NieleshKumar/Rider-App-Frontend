import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import { Button, Icon, Input } from 'react-native-elements'
// import { colors } from '../../utilities'
import Styles from '../Login/styles'
// import { useLogin } from '../../ui/api'
// import { Spinner, TextDefault } from '../../components'
import { toast } from '../../utilities/commonUtilities'
import { useNavigation } from '@react-navigation/native'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import colors from '../../utilities/colors'
import useLoginApi from '../Login/useLoginApi'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import Spinner from '../../components/Spinner/Spinner'

const ChangePassword = () => {
    const navigation = useNavigation()
    const [currentPassword, setCurrentPassword] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [passwordError, setPasswordError] = useState("")
    const [newMatchError, setNewMatchError] = useState("")

    const [showPassword, setShowPassword] = useState(false)
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [changeSuccess, setChangeSuccess] = useState(false)


    const {changePassword, loading} = useLoginApi()

    const handleChangePasssowrd = () => {
        if(newPassword !== confirmPassword){
            setNewMatchError("Passowrds do not match")
            return
        }
        if(!currentPassword?.length){
            setPasswordError("Please Enter current password")
            return
        }
        changePassword({
            oldPassword: currentPassword,
            newPassword: newPassword
        }).then(res => {
            if(res === 200){
                toast("Password changes sucessfully!!")
                setPasswordError(false)
                setChangeSuccess(true)
                setNewMatchError(false)
            }
        }).catch(err => {
            toast(err)
            setChangeSuccess(false)
            setPasswordError(err)
        })
    }

    return (
        <View style={{
            marginTop: '5%',
            alignItems: 'center',
            flex: 1,
            // justifyContent: 'center'
        }}>
            <BackButton icon='leftArrow'/>
            <View style={{marginTop: '15%'}}/>
            <View style={styles.headingText}>
                <Text style={{ fontSize: 20, fontWeight: 'bold' }}>
                    Change Password
                </Text>
            </View>
            <Input
                placeholder="Current Password"
                onChangeText={text => setCurrentPassword(text)}
                inputContainerStyle={styles.inputStyle}
                returnKeyType="go"
                style={{ paddingLeft: 8 }}
                containerStyle={{ marginTop: 15 }}
                secureTextEntry={!showPassword}
                rightIconContainerStyle={{ marginRight: 10 }}
                errorMessage={
                    passwordError?.length ? passwordError : null
                }
                // onBlur={isValid}
                autoCapitalize="none"
                errorStyle={{ color: colors.textErrorColor }}
                defaultValue={currentPassword}
                rightIcon={
                    <Icon
                        onPress={() => setShowPassword(!showPassword)}
                        type="font-awesome"
                        color="gray"
                        name={showPassword ? 'eye' : 'eye-slash'}
                        size={20}
                    />
                }
            />
            <Input
                placeholder="New Password"
                onChangeText={text => setNewPassword(text)}
                inputContainerStyle={styles.inputStyle}
                returnKeyType="go"
                style={{ paddingLeft: 8 }}
                containerStyle={{ marginTop: 15 }}
                secureTextEntry={!showPassword}
                rightIconContainerStyle={{ marginRight: 10 }}
                errorMessage={
                    newMatchError?.length ? newMatchError : null
                }
                // onBlur={isValid}
                autoCapitalize="none"
                errorStyle={{ color: colors.textErrorColor }}
                defaultValue={newPassword}
                rightIcon={
                    <Icon
                        onPress={() => setShowNewPassword(!showNewPassword)}
                        type="font-awesome"
                        color="gray"
                        name={showNewPassword ? 'eye' : 'eye-slash'}
                        size={20}
                    />
                }
            />
            <Input
                placeholder="Confirm new Password"
                onChangeText={text => setConfirmPassword(text)}
                inputContainerStyle={styles.inputStyle}
                returnKeyType="go"
                style={{ paddingLeft: 8 }}
                containerStyle={{ marginTop: 15 }}
                secureTextEntry={!showPassword}
                rightIconContainerStyle={{ marginRight: 10 }}
                errorMessage={
                    passwordError?.length ? passwordError : null
                }
                // onBlur={isValid}
                autoCapitalize="none"
                errorStyle={{ color: colors.textErrorColor }}
                defaultValue={confirmPassword}
                rightIcon={
                    <Icon
                        onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                        type="font-awesome"
                        color="gray"
                        name={showConfirmPassword ? 'eye' : 'eye-slash'}
                        size={20}
                    />
                }
            />

            {changeSuccess ? <TextDefault H4 bold center style={{marginBottom : '2%'}} textColor={colors.spinnerColor}>Password Changed successfully!!</TextDefault> : null}

            <Button
                title="Change Password"
                disabled={
                    loading || 
                    confirmPassword !== newPassword ||
                    !confirmPassword?.length || !newPassword?.length || !currentPassword?.length
                }
                onPress={handleChangePasssowrd}
                buttonStyle={{
                    backgroundColor: colors.primary,
                    borderColor: 'transparent',
                    borderWidth: 0,
                    borderRadius: 5,
                    width: 250,
                    height: 50
                }}
                style={{
                    shadowColor: '#000',
                    shadowOffset: {
                        width: 0,
                        height: 1
                    },
                    shadowOpacity: 0.22,
                    shadowRadius: 2.22,

                    elevation: 3
                }}
                titleStyle={{ color: 'black' }}>
                {loading ? (
                    <Spinner spinnerColor={colors.buttonText} />
                ) : (
                    <TextDefault textColor={colors.buttonText} H3 bold>
                        Login
                    </TextDefault>
                )}
            </Button>
        </View>
    )
}

export default ChangePassword

const styles = StyleSheet.create({
    inputStyle : {
        ...Styles.inputStyle,
        width: '100%'
    }
})