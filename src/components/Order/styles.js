import { StyleSheet, Dimensions, Platform } from 'react-native'
export const colors = {
    themeBackground: '#FAFAFA',
    iconColor: '#333333',
    tagColor: '#6FCF97',
    iconPink: '#6FCF97',
    radioColor: '#FFF',
    radioOuterColor: '#6FCF97',
    spinnerColor: '#6FCF97',
    orderComplete: '#1DB20D',
    orderUncomplete: '#fe0000',
    horizontalLine: '#B8B8B8',
    buttonBackground: '#6FCF97',
    buttonText: '#FFF',
    textErrorColor: '#FA7751',
    headerBackground: '#FFF',
    headerText: '#2a2a2a',
    fontMainColor: '#212121',
    fontSecondColor: '#949393',
    cartContainer: '#FFF',
    startColor: '#6FCF97',
    white: '#FFF',
    dimWhite: '#d0d0d0',
    green: '#4CC6FD',
    darkgreen: '#4CC6FD',
    rounded: '#3E6F52',
    veg:'rgb(34,170,0)',
    nonveg: 'rgb(201, 28, 31)',
    egg: 'rgb(240, 160, 73)',
    fire: '#ff9a00',
    black: '#000',
    primary: '#4CC6FD',
    orderComplete: '#1DB20D',
    orderUncomplete: '#fe0000',
    lightGray: "#F5F5F8",
  }
  
const { height } = Dimensions.get('window')
const styles = StyleSheet.create({
  image: {
    flex: 1,
    marginBottom: Platform === 'ios' ? height * 0.12 : height * 0.08
  },
  topContainer: {
    backgroundColor: '#ffffffab',
    flex: 0.3,
    justifyContent: 'center',
    alignItems: 'center'
  },
  lowerContainer: {
    backgroundColor: '#ffffffab',
    flex: 0.7
  },
  scrollView: {
    backgroundColor: '#ffff'
  },
  barContainer: {
    backgroundColor: '#ffff',
    borderTopRightRadius: 30,
    borderTopLeftRadius: 30
  },
  roundedBar: {
    backgroundColor: '#E9E9E9',
    width: '100%',
    alignSelf: 'center',
    height: 80,
    borderRadius: 30,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center'
  },
  iconContainer: {
    backgroundColor: colors.primary,
    width: 60,
    height: 60,
    borderRadius: 50,
    marginLeft: 10,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  textContainer: {
    marginLeft: 15
  },
  borderContainer: {
    borderBottomWidth: 1,
    marginTop: 20,
  paddingBottom: 20,
    borderBottomColor: colors.fontSecondColor,
    width: '90%',
    marginBottom: 30,
    alignSelf: 'center'
  },
  cardContainer: {
    backgroundColor: '#fff',
    width: '90%',
    alignSelf: 'center',
    padding: 25,
    paddingTop: 15,
    borderRadius: 15,
    shadowColor: 'gray',
    shadowOffset: {
      width: 0,
      height: 7
    },
    shadowOpacity: 0.43,
    shadowRadius: 9.51,
    elevation: 15,
    marginBottom: 45
  },
  row: {
    display: 'flex',
    flexDirection: 'row',
    width: '100%',
    justifyContent: 'flex-start'
  },
  heading: {
    flex: 0.4,
    marginTop: 10,
    color: colors.fontSecondColor,
    fontWeight: '700'
  },
  text: {
    flex: 0.6,
    marginTop: 10,
    fontWeight: '700'
  },
  itemRowBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 0.5,
    borderBottomColor: colors.fontSecondColor,
    marginTop: 10,
    paddingBottom: 5
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between'
  },
  itemHeading: {
    marginTop: 10
  },
  itemText: {
    marginTop: 10
  },
  borderContainer: {
    borderBottomWidth: 1,
    marginTop: 20,
    paddingBottom: 20,
    borderBottomColor: colors.fontSecondColor,
    width: '90%',
    marginBottom: 30,
    alignSelf: 'center'
  },
  rowItem1: {
    flex: 5
  },
  rowItem2: {
    flex: 5
  },
  btn: {
    backgroundColor: colors.black,
    borderRadius: 10,
    marginTop: 10,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center'
  }
})

export default styles
