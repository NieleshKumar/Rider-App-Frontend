import React, { useContext } from 'react'
import {
  View,
  TouchableOpacity,
  TextInput,
  Image,
  ScrollView
} from 'react-native'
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
import { AuthContext } from '../../context/auth'
import { uploadImgPlaceHolder } from '../../utilities/constants'
// import * as ImagePicker from 'expo-image-picker';
import { toast } from '../../utilities/commonUtilities'
import ImagePicker from 'react-native-image-crop-picker';
import { getbase64Image } from '../../utilities/utils'
import images from '../../utilities/images'
import AsyncStorage from '@react-native-async-storage/async-storage'

export default function SignUp3() {
  const navigation = useNavigation()
  const {
    username,
    setUsername,
    // password,
    setPassword,
    usernameError,
    passwordError,
    onSubmit,
    showPassword,
    setShowPassword,
    loading,
    height,
    registerUser,
    completeSignUp
  } = useSignUpApi()

  const { userData, setUserData} = useContext(AuthContext)

  const {
    name,
    phoneNumber,
    password,
    confirmPAssword,

    bankAccountNo,
    ifscCode,
    passBookImage,
    bankingName=""
  } = userData


  const handleChange = (key, value) => {
    setUserData({...userData, [key]: value})
  }

  const TextLabel = ({label, center=false}) => {
    return (  
      <TextDefault H5 bolder center={center} style={{
        marginLeft: center ?  0: scale(40),
        marginTop: scale(10),
        marginBottom: scale(-15),
        
      }}>{label}</TextDefault>
    )
  }

  


  // const pickImage = async (key) => {
  //   // const pickImageAsync = async () => {
  //       let result = await ImagePicker.launchImageLibraryAsync({
  //         allowsEditing: true,
  //         quality: 1,
  //         base64: true
  //       });
    
  //       if (!result.canceled) {
  //         handleChange(key,{
  //           base64: result.assets[0].base64
  //       })
  //       } else {
  //         toast('You did not select any image.', 'info');
  //       }
  //     };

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

    const handleRegister = () => {
      if(!bankAccountNo){
        toast('Please Enter your bank account number', 'error')
        return
     }
  
     if(!ifscCode){
        toast('Please Enter your ifsc code', 'error')
        return
     }
  
     if(!passBookImage?.base64?.length){
        toast('Please upload your passbook image', 'error')
        return
     }

     completeSignUp(userData).then(async (value) => {
      if(value){
          toast("Registered Successfully")
          let newData = {...userData, newUser:false}
          setUserData(newData)
          await AsyncStorage.setItem('dataProfile', JSON.stringify(newData))
          navigation.navigate('Orders')
      }else{
          toast("Failed !! Please try later")
      }
  }).catch((err) => {
      
      toast(err ?? "Something went wrong !!")
  })
    }

  return (
    <SafeAreaView style={[styles.flex, styles.bgColor]}>
      <BackButton icon='logout'/>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ minHeight: height * 1 }}
        style={styles.container}>
        <Image
          source={images.RiderLogin}
          style={[styles.image]}
          height={150}
          width={250}
        />
        <View style={styles.innerContainerScroll}>
          <TextDefault bolder H2 center style={styles.signInText}>
            Add you Bank Info
          </TextDefault>
          
         

          <TextLabel label={"Bank Account Name."} />
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Bank Account Name."
            // keyboardType='number-pad'
            value={bankingName}
            onChangeText={text => handleChange('bankingName', text)}
          />
          <TextLabel label={"Bank Account No."} />
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="Bank Account No."
            keyboardType='number-pad'
            value={bankAccountNo}
            onChangeText={text => handleChange('bankAccountNo', text)}
          />
          <TextLabel label={"IFSC code"} />
          <TextInput
            style={[styles.textInput, usernameError && styles.errorInput]}
            placeholder="IFSC code"
            // keyboardType='number-pad'
            value={ifscCode}
            onChangeText={text => handleChange('ifscCode', text)}
          />

        
          <TextLabel center label={"upload passbook first page"} />
          <TextLabel center label={"or "} />
          <TextLabel center label={"bank statement first page"} />
          <TouchableOpacity
            onPress={() => pickImage('passBookImage')}
          >
            <Image
              onPress={() => pickImage('passBookImage')}
              containerStyle={{
                // height: height * 0.2,
              }}
              source={
                passBookImage?.base64?.length ? { uri: getbase64Image(passBookImage?.base64) } : uploadImgPlaceHolder}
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


          <TouchableOpacity
            activeOpacity={0.7}
            style={[styles.btn, loading ? styles.pt5 : styles.pt15]}
            onPress={handleRegister}>
            <TextDefault H4 bold textColor={colors.white}>
              {loading ? <Spinner size="small" /> : "Register"}
            </TextDefault>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}


const InputField = ({
  label,
  value,
  key,
  keyboard = 'default',
  usernameError=null
}) => {
  return (
      <>
      <TextLabel label={label}/>
        <TextInput
          style={[styles.textInput, usernameError && styles.errorInput]}
          placeholder={label}
          keyboardType={keyboard}
          value={value}
          onChangeText={text => handleChange(key,text)}
        />
        {usernameError ? (
          <TextDefault
            style={styles.error}
            bold
            textColor={colors.textErrorColor}>
            {usernameError}
          </TextDefault>
        ) : null}
      </>
  )
}
