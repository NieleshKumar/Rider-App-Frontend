import RNFS from 'react-native-fs';
import { isBundle } from './ApiConstants';
const uploadImage = require('../../assets/images/uploadImage.jpg')
const HomeIcon = require("../../assets/images/home_icon.png")
const RiderIcon = require('../../assets/images/rider_icon.png')
const RestIcon = require('../../assets/images/rest_icon.png')
const RiderLogin = require('../../assets/images/RiderLogin.png')
const Tick = require('../../assets/images/tick.png')
const Restaurant = require('../../assets/images/restaurant.png')
const DeliveryBoy = require('../../assets/images/DeliveryBoy.png')
const WalletBg = require('../../assets/images/WalletBg.png')
const rider = require('../../assets/images/rider.png')
const loader = require('../../assets/images/loader.png')
const NoInternetGreen = require('../../assets/images/noInernetGreen.png')
const DoneIcon = require('../../assets/images/doneIcon.png')




let assetType = {
    uploadImage: 'jpg',
    HomeIcon: 'png',
    RiderIcon: 'png',
    RestIcon: 'png',
    RiderLogin: 'png',
    Tick: 'png',
    Restaurant: 'png',
    DeliveryBoy: 'png',
    WalletBg: 'png',
    rider: 'png',
    loader: 'png',
    NoInternetGreen: 'png',
    DoneIcon: 'png',
}

let images = {
    uploadImage,
    HomeIcon,
    RiderIcon,
    RestIcon,
    RiderLogin,
    Tick,
    Restaurant,
    DeliveryBoy,
    WalletBg,
    rider,
    loader,
    NoInternetGreen,
    DoneIcon,
}



const getRNImageUri = (key) => {
    let imageUri = { uri: `file://${RNFS.DocumentDirectoryPath}/assets/images/${key}.${assetType[key]}` }
    return imageUri

}


if (isBundle) {
    Object.keys(images).forEach(key => {
        images[key] = getRNImageUri(key);
    });
}

export default images