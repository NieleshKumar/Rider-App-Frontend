import React, { useContext } from 'react'
import {
    View,
    TouchableOpacity,
    TextInput,
    // Image,
    ScrollView,
    ActivityIndicator
} from 'react-native'
import { Image} from 'react-native-elements'
import { SafeAreaView } from 'react-native-safe-area-context'
import styles from './styles'
import colors from '../../utilities/colors'
import i18n from '../../../i18n'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import Spinner from '../../components/Spinner/Spinner'
import useSignUpApi from './useSignUpApi'
import { scale } from '../../utilities/scaling'
import { useNavigation } from '@react-navigation/native'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import { uploadImgPlaceHolder } from '../../utilities/constants'
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view'
import ImagePicker from 'react-native-image-crop-picker';
import { AuthContext } from '../../context/auth'
import { getbase64Image } from '../../utilities/utils'
import { toast } from '../../utilities/commonUtilities'
import images from '../../utilities/images'

export default function SignUp2() {
    const navigation = useNavigation()
    const {
        username,
        setUsername,
        password,
        setPassword,
        usernameError,
        passwordError,
        onSubmit,
        showPassword,
        setShowPassword,
        loading,
        height
    } = useSignUpApi()

    const {userData, setUserData, logout} = useContext(AuthContext)

    const {
        aadharImage,
        aadharNo,
        licenseImage,
        licenseNo,
        addressLine1,
        addressLine2,
        city,
        state,
    } = userData

    const handleChange = (key, value) => {
        setUserData({ ...userData, [key]: value })
    }

    const TextLabel = ({ label }) => {
        return (
            <TextDefault H5 bolder style={{
                marginLeft: scale(40),
                marginTop: scale(10),
                marginBottom: scale(-15)
            }}>{label}</TextDefault>
        )
    }

    const pickImage = async (key) => {
        try {
            ImagePicker.openPicker({
                width: 300,
                height: 200,
                cropping: true,
                includeBase64: true
              }).then(async image => {
                if (!image.canceled) {
                    //   handleChange('image')(result.assets[0].uri)
                    handleChange(key, {base64: image?.data})
                } else {
                    toast('You did not select any image.', 'info');
                }
              });

        } catch (error) {

        }

    };
    const handleNext = () => {
        if(!licenseNo){
            toast('Please Enter your driving license number', 'error')
            return
        }
        if(!licenseImage?.base64?.length){
            toast('Please upload your driving license image', 'error')
            return
        }
        if(!aadharNo){
            toast('Please Enter your aadhar number', 'error')
            return
        }
        if(!aadharImage?.base64?.length){
            toast('Please upload your aadhar image', 'error')
            return
        }
        navigation.navigate('SignUp3')
    }

    return (
        <SafeAreaView style={[styles.flex, styles.bgColor]}>
            <BackButton icon='logout' />
            
            <KeyboardAwareScrollView
                showsVerticalScrollIndicator={false}
                scrollEnabled={true}
                contentContainerStyle={{ minHeight: height * 1 }}
                style={{
                    width: '100%',
                    // alignSelf: 'center',
                    paddingBottom: height 
                }}>
                <Image
                    source={images.RiderLogin}
                    style={[styles.image]}
                    height={150}
                    width={250}
                />
                <View style={styles.innerContainerScroll}>
                    <TextDefault bolder H2 center style={styles.signInText}>
                        Please provide the below details
                    </TextDefault>
                    <TextLabel label={"Driving License No."} />
                    <TextInput
                        style={[styles.textInput, usernameError && styles.errorInput]}
                        placeholder="Driving License No."
                        value={licenseNo}
                        onChangeText={text => handleChange('licenseNo', text)}
                    />
                    {usernameError ? (
                        <TextDefault
                            style={styles.error}
                            bold
                            textColor={colors.textErrorColor}>
                            {usernameError}
                        </TextDefault>
                    ) : null}
                    <TextLabel label={"Aadhar No."} />
                    <TextInput
                        style={[styles.textInput, usernameError && styles.errorInput]}
                        placeholder="Aadhar No."
                        keyboardType='number-pad'
                        value={aadharNo}
                        onChangeText={text => handleChange('aadharNo', text)}
                    />
                    {usernameError ? (
                        <TextDefault
                            style={styles.error}
                            bold
                            textColor={colors.textErrorColor}>
                            {usernameError}
                        </TextDefault>
                    ) : null}

                    <TextLabel label={"Upload Aadhar Image"} />
                    <TouchableOpacity 
                    onPress={() => pickImage('aadharImage')}
                    >
                    <Image
                        onPress={() => pickImage('aadharImage')}
                        containerStyle={{
                            // height: height * 0.2,
                        }}
                        source={
                            aadharImage?.base64?.length ? { uri : getbase64Image(aadharImage?.base64) } : uploadImgPlaceHolder}
                        style={{
                            // backgroundColor: 'red',
                            height: scale(200),
                            borderRadius: scale(20),
                            margin: scale(25),
                            width: scale(300),
                            resizeMode: 'contain'
                        }}
                        // PlaceholderContent={<ActivityIndicator />}
                    />
                    </TouchableOpacity>
                    <TextLabel label={"Upload License Image"} />
                    <Image
                    onPress={() => pickImage('licenseImage')}
                    
                    source={
                        licenseImage?.base64?.length ? { uri : getbase64Image(licenseImage?.base64) } : uploadImgPlaceHolder
                    }
                    containerStyle={{
                        // height: height * 0.2,
                    }}
                    style={{
                        margin: scale(20),
                        height: scale(200),
                        borderRadius: 20,
                        resizeMode: 'contain'
                        // marginVertical: '5%',
                    }}
                    // PlaceholderContent={<ActivityIndicator />}
                />
                    {/* <Image
                        // onPress={() => pickImage('hotelLogo')}
                        containerStyle={{
                            // height: height * 0.2,
                        }}
                        // source={
                        //     licenseImage?.length ? { uri : licenseImage } : uploadImgPlaceHolder
                        // }
                        style={{
                            // backgroundColor: 'red',
                            height: scale(200),
                            borderRadius: scale(20),
                            margin: scale(25),
                            // marginVertical: '5%',
                        }}
                        PlaceholderContent={<ActivityIndicator />}
                    /> */}


                    <TouchableOpacity
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15]}
                        onPress={handleNext}>
                        <TextDefault H4 bold textColor={colors.white}>
                            {loading ? <Spinner size="small" /> : "Next"}
                        </TextDefault>
                    </TouchableOpacity>
                </View>
            </KeyboardAwareScrollView>
        </SafeAreaView>
    )
}
