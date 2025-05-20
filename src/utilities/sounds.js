import RNFS from 'react-native-fs';
import { isBundle } from './ApiConstants';

const beep = require('../../assets/sounds/beep3.mp3')
const incoming_order = require('../../assets/sounds/incoming_order.mp3')

let assetType = {
   beep: 'mp3',
   incoming_order: 'mp3',
}

let sounds = {
   beep,
   incoming_order,

}

const getRNSoundUri = (key) => {
   let imageUri = {uri :`file://${RNFS.DocumentDirectoryPath}/assets/sounds/${key}.${assetType[key]}`}
   return imageUri

}


if (isBundle) {
   Object.keys(sounds).forEach(key => {
       sounds[key] = getRNSoundUri(key);
   });
}

export default sounds