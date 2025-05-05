import RNFS from 'react-native-fs';
import { isBundle } from './ApiConstants';

const MuseoSans300 = require('../../assets/fonts/MuseoSans300.ttf')
const MuseoSans500 = require('../../assets/fonts/MuseoSans500.ttf')
const MuseoSans700 = require('../../assets/fonts/MuseoSans700.ttf')

let assetType = {
    MuseoSans300: 'ttf',
    MuseoSans500: 'ttf',
    MuseoSans700: 'ttf',
}

let fonts = {
    MuseoSans300,
    MuseoSans500,
    MuseoSans700

}


const getRNFontsUri = (key) => {
   let imageUri = {uri :`file://${RNFS.DocumentDirectoryPath}/assets/fonts/${key}.${assetType[key]}`}
   return imageUri

}


if (isBundle) {
   Object.keys(fonts).forEach(key => {
       fonts[key] = getRNFontsUri(key);
   });
}

export default fonts