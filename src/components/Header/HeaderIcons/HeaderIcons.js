import React, { useContext } from 'react'
import styles from './styles'
import { useNavigation } from '@react-navigation/native'
// import { HeaderBackButton } from '@react-navigation/stack'
import PropTypes from 'prop-types'
import { TouchableOpacity } from 'react-native'
import colors from '../../../utilities/colors'
import { scale } from '../../../utilities/scaling'
import { Icon } from 'react-native-elements'
import { AuthContext } from '../../../context/auth'

function BackButton(props) {
  const navigation = useNavigation()
  const {signUpData, setSignUpData, logout} = useContext(AuthContext)
  let arrowStyle= props.icon === 'logout' ? {
    position: 'absolute',
      top: scale(10),
      right:scale(10),
      zIndex: 100,
  }: {
    position: 'absolute',
      top: scale(10),
      left:scale(10),
      zIndex: 100,
  }
  return (
    <TouchableOpacity 
    style={arrowStyle}
    onPress={() => props.icon === 'logout' ? logout() : props.icon === 'leftArrow' ? navigation.goBack() : null}>

      {props.icon === 'leftArrow' ?

        <Icon
          name="chevron-back"
          size={scale(30)}
          type="ionicon"
          color={colors.white}
          style={{
            
            backgroundColor: colors.black,
            borderRadius: scale(5),
            marginLeft: scale(15),
            marginTop: scale(10),
            overflow: 'hidden'
          }}

        />

        :
        props.icon === 'logout' ?

        <Icon
          name="logout"
          size={scale(30)}
          // type="ionicon"
          color={colors.white}
          style={{
            
            backgroundColor: colors.black,
            borderRadius: scale(5),
            marginRight: scale(15),
            marginTop: scale(10),
            overflow: 'hidden',
            padding: scale(5),
            alignItems: 'flex-end',
            transform: [{ rotate: '180deg' }]
          }}

        />

        :

        <Icon
          name="menu"
          size={scale(30)}
          style={styles.leftIconPadding}
          color="#000"
        />

      }
    </TouchableOpacity>
  )
}

function LeftButton(props) {
  const navigation = useNavigation()
  if (props.icon === 'back') {
    return (
      <BackButton icon={'leftArrow'} />
      
    )
  } else {
    return (
      <BackButton icon={'menu'} />
    )
  }
}
LeftButton.propTypes = {
  icon: PropTypes.string
}

BackButton.propTypes = {
  icon: PropTypes.string.isRequired
}

export { BackButton, LeftButton }
