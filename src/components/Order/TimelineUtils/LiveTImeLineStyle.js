import {StyleSheet, Dimensions} from 'react-native';
import { scale } from '../../../utilities/scaling';

export default StyleSheet.create({
  exampleContainer: {
    height: Dimensions.get('window').height,
    paddingHorizontal: scale(13),
    paddingTop: scale(40),
    backgroundColor: 'white',
    paddingBottom: scale(25)
  },
  timelineHeadingContainer: {paddingVertical: 30, paddingHorizontal: 15},
  timelineHeadingTitleText: {fontSize: 26, fontWeight: 'bold', color: '#222'},
  underline: {
    height: 3,
    width: '30%',
    marginBottom: 10,
    marginTop: 5,
    backgroundColor: '#6F98FA',
    marginLeft: 20,
  },
});