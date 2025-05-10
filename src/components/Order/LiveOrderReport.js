import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
// import styles from '../SignUp/styles'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import profileContext from '../../context/profile'
import colors from '../../utilities/colors'
import { SelectCountry, Dropdown } from 'react-native-element-dropdown';
import { REPORT_IMAGE_COUNT, liveOrderIssues, reportIssues } from '../../utilities/constants'
import GridImageView from 'react-native-grid-image-viewer';
import ImagePicker from 'react-native-image-crop-picker';
import { getBase64Image, toast } from '../../utilities/commonUtilities'
import Spinner from '../../components/Spinner/Spinner'
// import { useAccountApi } from './useAccountApi'
import { Dialog, Icon } from 'react-native-elements'
import styles from '../../screens/SignUp/styles'
import useOrderApi from '../../screens/NewOrders/useOrderApi'
import { useOrder } from './useOrder'
import { useNavigation } from '@react-navigation/native'
import { AuthContext } from '../../context/auth'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { alignment } from '../../utilities/alignment'
import RadioButton from '../FdRadioBtn/RadioBtn'
import images from '../../utilities/images'

const { height, width } = Dimensions.get('screen')

let delays = Array(7).fill(0).map((i,idx) => {return{ value: idx * 5 , label: idx ? `${idx * 5} min.` : 'No delay'}})

const LiveOrderReport = () => {
    const navigation = useNavigation()
    const { reportIssue, setReportIssue, loading } = useContext(profileContext)

    // const { saveReportedIssue } = useAccountApi()
    const {
        updatingOrderStatus,
        setUpdatingOrderStatus,
        ongoingOrders,
        setOngoingOrders,
        currentRiderStatus,
        setCurrentRiderStatus,
        currentLiveOrderIndex, 
        setCurrentLiveOrderIndex,
        setDisplayVerifyOtp,
    } = useOrder()

    const [showImageTypeDialog, setImageTypeDialog]= useState(false)
    const { userData, setUserData } = useContext(AuthContext)

    const { reportAndCancelRide, saveReportedIssue } = useOrderApi()

 
    const [btnDisabled, setBtnDisabled] = useState(true)

    const handleChange = (key, value) => {
        setReportIssue({...reportIssue, [key]:value})
    }

    useEffect(() => {
        if(
            reportIssue?.issueType !== null && 
            reportIssue?.newRiderNeeded !== null &&
            reportIssue?.canBeDelivered !== null &&
            (reportIssue?.description?.length || reportIssue?.images?.length) &&
            reportIssue?.contactNumber?.length
        ){
            setBtnDisabled(false)
        }else{
            setBtnDisabled(true)
        }
    },[reportIssue])

    const handleReport = async () => {
        if (!btnDisabled) {
            saveReportedIssue().then(res => {
                toast(res ? "Issue reported" : "Failed to report", res ? "success" : "error")
                setReportIssue(null)
                navigation.goBack()
            }).catch(err => {
                toast("Failed to report", "error")
            }
            )
        }
    }
    const handleReportandCancelRide = async () => {
        if(!btnDisabled){
            

             reportAndCancelRide({}).then(async res => {
                // ToastAndroid.show(res ? "Issue reported" : "Failed to report", ToastAndroid.SHORT)
                toast(res ? "Issue reported" : "Failed to report", res ? "success" : "error")
                if(res){
                    let tempData = { ...userData, hasBlocker: true }
                    setUserData({ ...tempData })
                    await AsyncStorage.setItem('dataProfile', JSON.stringify(tempData))
                    navigation.replace('Orders')
                }
        }).catch(err => {
            toast("Failed to report", "error")
        }
        )
        
    }
        }
    

    const deleteImage = (index) => {
        let images = reportIssue?.images
        let indexImage =  index?.slice(20, index?.length)
        images = images?.filter((img,idx) => img !== indexImage)
        setReportIssue({...reportIssue, images: images})
    }

    const pickImage = async (type) => {
        setImageTypeDialog(false)
        try {
            if(type === 'camera'){
                ImagePicker.openCamera({
                    width: 300,
                    height: 200,
                    cropping: true,
                    includeBase64: true
                  }).then(async image => {
                    if (!image.canceled) {
                      //   handleChange('image')(result.assets[0].uri)
                    //   handleChange(key)(image?.data)
        
                      setReportIssue({...reportIssue, images:reportIssue?.images?.length ? [...reportIssue?.images, image?.data] : [image?.data]})
                    } else {
                      alert('You did not select any image.');
                    }
                  });
            }else{

                ImagePicker.openPicker({
                  width: 300,
                  height: 200,
                  cropping: true,
                  includeBase64: true
                }).then(async image => {
                  if (!image.canceled) {
                    //   handleChange('image')(result.assets[0].uri)
                  //   handleChange(key)(image?.data)
      
                    setReportIssue({...reportIssue, images:reportIssue?.images?.length ? [...reportIssue?.images, image?.data] : [image?.data]})
                  } else {
                    alert('You did not select any image.');
                  }
                });
            }
    
        } catch (error) {
            ToastAndroid.show('Something went wrong', ToastAndroid.SHORT)
        }
    
      };

    const TextLabel = ({ label, center = false }) => {
        return (
            <TextDefault H5 bolder center={center} style={{
                marginLeft: scale(40),
                marginTop: scale(10),
                marginBottom: scale(-15)
            }}>{label}</TextDefault>
        )
    }

    useEffect(() => {
        if(reportIssue){
            setReportIssue(null)
        }
    }, [])

    return (
        <SafeAreaView style={[styles.flex, styles.bgColor]}>
            <BackButton icon='leftArrow' />
            {showImageTypeDialog ? <Dialog>
                <View style={{
                    flexDirection: 'row', 
                    alignItems: 'center', 
                    justifyContent: 'space-evenly', 
                    width: '100%'
                    }}>
                <View >
                <Icon
                    onPress={() =>  pickImage('camera')}
                    name={'camera'}
                    type='font-awesome'
                    size={30}
                    style={{ marginTop: scale(25), alignSelf: 'center'}}
                // style={styles.eyeBtn}
                />
                <TextDefault H4 bolder >Camera</TextDefault>
                </View>
                <View>
                <Icon
                    onPress={() =>  pickImage('gallery')}
                    name={'photo'}
                    type='font-awesome'
                    size={30}
                    style={{ marginTop: scale(25), alignSelf: 'center', }}
                // style={styles.eyeBtn}
                />
                <TextDefault H4 bolder >Gallery</TextDefault>
                </View>
                </View>
            </Dialog> : null}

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
                {/* <View style={styles.innerContainer}> */}
                    
                    <TextDefault bolder H2 center style={styles.signInText}>
                        Report an Issue
                    </TextDefault>

                    <TextDefault bolder center H5 >Can the parcel be delivered?</TextDefault>
                    <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'space-evenly', alignItems: "center", width: '50%', alignSelf: "center", marginTop: scale(30) }}>

                        <TouchableOpacity
                            activeOpacity={0.7}
                            // key={index}
                            onPress={() => handleChange('canBeDelivered', true)}
                            style={{flexDirection: 'row', alignItems: 'center',}}
                            >
                            <RadioButton
                                animation={'bounceIn'}
                                size={13}
                                outerColor={colors.radioOuterColor}
                                innerColor={colors.radioColor}
                                isSelected={reportIssue?.canBeDelivered!== undefined && reportIssue?.canBeDelivered}
                                onPress={() => handleChange('canBeDelivered', true)}
                            />
                            <TextDefault
                                numberOfLines={1}
                                textColor={colors.fontMainColor}
                                bold
                                style={alignment.MLsmall}>
                                {"Yes"}
                            </TextDefault>
                        </TouchableOpacity>
                        <TouchableOpacity
                            activeOpacity={0.7}
                            // key={index}
                            onPress={() => handleChange('canBeDelivered', false)}
                            style={{flexDirection: 'row', alignItems: 'center'}}>
                            <RadioButton
                                animation={'bounceIn'}
                                size={13}
                                outerColor={colors.radioOuterColor}
                                innerColor={colors.radioColor}
                                isSelected={reportIssue?.canBeDelivered!== undefined && !reportIssue?.canBeDelivered}
                                onPress={() => handleChange('canBeDelivered', false)}
                            />
                            <TextDefault
                                numberOfLines={1}
                                textColor={colors.fontMainColor}
                                bold
                                style={alignment.MLsmall}>
                                {"No"}
                            </TextDefault>
                        </TouchableOpacity>
                    </View>
                    <View style={{marginBottom: '3%', backgroundColor: 'red'}} />
                    {/* <TextLabel label={"Can the parcel be delivered?"} center /> */}
                    <TextDefault bolder center H5 >Should we asssign a new rider?</TextDefault>
                    <View style={{ flexDirection: 'row', flex: 1, justifyContent: 'space-evenly', alignItems: "center", width: '50%', alignSelf: "center", marginTop: scale(30) }}>

                    <TouchableOpacity
                        activeOpacity={0.7}
                        // key={index}
                        onPress={() => handleChange('newRiderNeeded', true)}
                        style={{ flexDirection: 'row', alignItems: 'center', }}
                    >
                        <RadioButton
                            animation={'bounceIn'}
                            size={13}
                            outerColor={colors.radioOuterColor}
                            innerColor={colors.radioColor}
                            isSelected={reportIssue?.newRiderNeeded!== undefined && reportIssue?.newRiderNeeded}
                            onPress={() => handleChange('newRiderNeeded', true)}
                        />
                        <TextDefault
                            numberOfLines={1}
                            textColor={colors.fontMainColor}
                            bold
                            style={alignment.MLsmall}>
                            {"Yes"}
                        </TextDefault>
                    </TouchableOpacity>
                    <TouchableOpacity
                        activeOpacity={0.7}
                        // key={index}
                        onPress={() => handleChange('newRiderNeeded', false)}
                        style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <RadioButton
                            animation={'bounceIn'}
                            size={13}
                            outerColor={colors.radioOuterColor}
                            innerColor={colors.radioColor}
                            isSelected={reportIssue?.newRiderNeeded!== undefined && !reportIssue?.newRiderNeeded}
                            onPress={() => handleChange('newRiderNeeded', false)}
                        />
                        <TextDefault
                            numberOfLines={1}
                            textColor={colors.fontMainColor}
                            bold
                            style={alignment.MLsmall}>
                            {"No"}
                        </TextDefault>
                    </TouchableOpacity>
                </View>
                <View style={{ marginBottom: '3%', backgroundColor: 'red' }} />


                  

                    <TextLabel label={"Possible Delay"} center />
                    <Dropdown
                        style={styles2.dropdown}
                        selectedTextStyle={styles2.selectedTextStyle}
                        placeholderStyle={styles2.placeholderStyle}
                        imageStyle={styles2.imageStyle}
                        iconStyle={styles2.iconStyle}
                        maxHeight={200}
                        value={reportIssue?.delay}
                        data={delays}
                        valueField="value"
                        labelField="label"
                        imageField={null}
                        placeholder="Select Delay"
                        searchPlaceholder="Search..."
                        onChange={e => {
                            handleChange('delay', e.value);
                        }}
                    />
                    <TextLabel label={"Select type of issue:"} center />
                    <Dropdown
                        style={styles2.dropdown}
                        selectedTextStyle={styles2.selectedTextStyle}
                        placeholderStyle={styles2.placeholderStyle}
                        imageStyle={styles2.imageStyle}
                        iconStyle={styles2.iconStyle}
                        maxHeight={200}
                        value={reportIssue?.issueType}
                        data={liveOrderIssues}
                        valueField="value"
                        labelField="label"
                        imageField={null}
                        placeholder="Select Issue"
                        searchPlaceholder="Search..."
                        onChange={e => {
                            handleChange('issueType', e.value);
                        }}
                    />

                    <TextLabel label={"Add Description:"} />
                    <TextInput
                        style={[styles.textInput, { backgroundColor: colors.white }]}
                        placeholder="Describe the issue"
                        numberOfLines={5}
                        textAlign='left'
                        verticalAlign='top'
                        textAlignVertical='top'
                        value={reportIssue?.description}
                        onChangeText={text => handleChange('description', text)}
                    />

                    <TextLabel label={"Contact Number:"} />
                    <TextInput
                        style={[styles.textInput, { backgroundColor: colors.white }]}
                        placeholder="Phone number to contact"
                        numberOfLines={1}
                        textAlign='left'
                        verticalAlign='top'
                        textAlignVertical='top'
                        keyboardType='phone-pad'
                        value={reportIssue?.contactNumber}
                        onChangeText={text => handleChange('contactNumber', text)}
                    />
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center',

                        }}
                    >

                    <TextLabel label={"Add images:"}  />
                    { reportIssue?.images === undefined ||
                    reportIssue?.images?.length < REPORT_IMAGE_COUNT ? <Icon
                        onPress={() => setImageTypeDialog(true)}
                        type='font-awesome'
                        name={ 'plus-circle'}
                        size={30}
                        style={{alignSelf: 'flex-end', marginTop: scale(25), marginLeft:  scale(100)}}
                        // style={styles.eyeBtn}
                        /> : null}
                        </View>
                    <View style={{marginVertical: '2%'}}>
                    </View>
                    {reportIssue?.images?.length ? <GridImageView 
                    // transparent={true}
                    renderGridImage={(img) => {
                        return (
                        <View>
                        <Image
                            source={{uri : img}}
                            style={{
                                height: scale(120),
                                width: scale(120),
                                resizeMode: 'contain'
                            }}
                        />
                        <Icon
                        onPress={() =>  deleteImage(img)}
                        name={ 'delete'}
                        type='antdesign'
                        size={25}
                        color={'red'}
                        style={{ 
                            position: 'absolute',
                            marginTop: scale(2),
                            alignSelf: 'flex-end'
                         }}
                        // style={styles.eyeBtn}
                        />
                        </View>
                        )

                        }}
                        data={
                            reportIssue?.images?.map(baseImage => getBase64Image(baseImage))
                            } /> : null}

                    <View style={{flexDirection: 'row'}}>
                    {btnDisabled ? 
                     <View
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                             {margin: scale(20),
                                 opacity: btnDisabled ? 0.2 : 1, 
                                 paddingBottom: scale(10), 
                                 flex: 0.85, height: scale(60), 
                                 alignItems: 'center', justifyContent: 'center'}
                            ]}
                        onPress={handleReport}>
                        <TextDefault H4 bold textColor={colors.black} >
                            {loading ? <Spinner size="small" /> : "Report"}
                        </TextDefault>
                    </View>:
                     <TouchableOpacity
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                            {margin: scale(20),
                                opacity: btnDisabled ? 0.2 : 1, 
                                paddingBottom: scale(10), 
                                flex: 0.85, height: scale(60), 
                                alignItems: 'center', justifyContent: 'center'}
                            ]}
                        onPress={handleReport}>
                        <TextDefault H4 bold textColor={colors.white}>
                            {loading ? <Spinner size="small" /> : "Report"}
                        </TextDefault>
                    </TouchableOpacity>
                    }
                    {btnDisabled ? 
                     <View
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                             {margin: scale(20), opacity: btnDisabled ? 0.2 : 1, flex: 0.85, 
                                height: scale(60),
                            }
                            ]}
                        onPress={handleReport}>
                        <TextDefault H4 bold textColor={colors.black}>
                            {loading ? <Spinner size="small" /> : "Report and cancel ride"}
                        </TextDefault>
                    </View>:
                     <TouchableOpacity
                        // activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                            {margin: scale(20), opacity: btnDisabled ? 0.2 : 1, flex: 0.85, 
                                height: scale(60),
                                backgroundColor: 'red'
                            
                            }
                            ]}
                        onPress={handleReportandCancelRide}>
                        <TextDefault H4 bold textColor={colors.white}>
                            {loading ? <Spinner size="small" /> : "Report and cancel ride"}
                        </TextDefault>
                    </TouchableOpacity>
                    }
                    </View>
                {/* </View> */}

            </ScrollView>
        </SafeAreaView>

    )
}

export default LiveOrderReport

const styles2 = StyleSheet.create({
    dropdown: {
        margin: scale(16),
        marginTop: scale(30),
        height: scale(50),
        width: scale(200),
        backgroundColor: '#EEEEEE',
        borderRadius: scale(22),
        paddingHorizontal: scale(8),
        alignSelf: 'center'

    },
    imageStyle: {
        width: scale(24),
        height: scale(24),
        borderRadius: scale(12),
    },
    placeholderStyle: {
        fontSize: scale(16),
    },
    selectedTextStyle: {
        fontSize: scale(16),
        marginLeft: scale(8),
    },
    iconStyle: {
        width: scale(20),
        height: scale(20),
    },
});