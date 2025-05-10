import { Dimensions, Image, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, ToastAndroid, TouchableOpacity, View } from 'react-native'
import React, { useContext, useEffect, useState } from 'react'
import styles from '../SignUp/styles'
import { BackButton } from '../../components/Header/HeaderIcons/HeaderIcons'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { scale } from '../../utilities/scaling'
import profileContext from '../../context/profile'
import colors from '../../utilities/colors'
import { SelectCountry,Dropdown } from 'react-native-element-dropdown';
import { REPORT_IMAGE_COUNT, reportIssues } from '../../utilities/constants'
import GridImageView from 'react-native-grid-image-viewer';
import ImagePicker from 'react-native-image-crop-picker';
import { getBase64Image } from '../../utilities/commonUtilities'
import Spinner from '../../components/Spinner/Spinner'
import { useAccountApi } from './useAccountApi'
import { Dialog, Icon } from 'react-native-elements'
import images from '../../utilities/images'

const { height, width } = Dimensions.get('screen')

const Report = () => {

    const { reportIssue, setReportIssue, loading } = useContext(profileContext)

    const { saveReportedIssue } = useAccountApi()

    const [showImageTypeDialog, setImageTypeDialog]= useState(false)

 
    const [btnDisabled, setBtnDisabled] = useState(true)

    const handleChange = (key, value) => {
        setReportIssue({...reportIssue, [key]:value})
    }

    useEffect(() => {
        if(reportIssue?.issueType !== null && (reportIssue?.description?.length || reportIssue?.images?.length)){
            setBtnDisabled(false)
        }else{
            setBtnDisabled(true)
        }
    },[reportIssue])

    const handleReport = () => {
        if(!btnDisabled){
            saveReportedIssue().then(res => {
                ToastAndroid.show(res ? "Issue reported" : "Failed to report", ToastAndroid.SHORT)
            })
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
                <View style={styles.innerContainer}>
                    <TextDefault bolder H2 center style={styles.signInText}>
                        Report an Issue
                    </TextDefault>


                    <TextLabel label={"Select type of issue:"} center />
                    <Dropdown
                        style={styles2.dropdown}
                        selectedTextStyle={styles2.selectedTextStyle}
                        placeholderStyle={styles2.placeholderStyle}
                        imageStyle={styles2.imageStyle}
                        iconStyle={styles2.iconStyle}
                        maxHeight={200}
                        value={reportIssue?.issueType}
                        data={reportIssues}
                        valueField="value"
                        labelField="label"
                        imageField={<Image source={images.RiderLogin} style={{ width: 30, height: 30 }} />}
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
                                        source={{ uri: img }}
                                        style={{
                                            height: scale(120),
                                            width: scale(120),
                                            resizeMode: 'contain'
                                        }}
                                    />
                                    <Icon
                                        onPress={() => deleteImage(img)}
                                        name={'delete'}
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

                    {btnDisabled ? 
                     <View
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                             {marginBottom: scale(20), opacity: btnDisabled ? 0.2 : 1}
                            ]}
                        onPress={handleReport}>
                        <TextDefault H4 bold textColor={colors.black}>
                            {loading ? <Spinner size="small" /> : "Report"}
                        </TextDefault>
                    </View>:
                     <TouchableOpacity
                        activeOpacity={0.7}
                        style={[styles.btn, loading ? styles.pt5 : styles.pt15,
                             {marginBottom: scale(20), opacity: btnDisabled ? 0.2 : 1}
                            ]}
                        onPress={handleReport}>
                        <TextDefault H4 bold textColor={colors.white}>
                            {loading ? <Spinner size="small" /> : "Report"}
                        </TextDefault>
                    </TouchableOpacity>
                    }
                </View>

            </ScrollView>
        </SafeAreaView>

    )
}

export default Report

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
        width: 24,
        height: 24,
        borderRadius: 12,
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