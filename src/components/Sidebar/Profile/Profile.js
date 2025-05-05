import React, { useContext } from 'react'
import { Image, View } from 'react-native'
import { useQuery, gql } from '@apollo/client'
import styles from './styles'
import { profile } from '../../../apollo/queries'
import TextDefault from '../../Text/TextDefault/TextDefault'
import colors from '../../../utilities/colors'
import Spinner from '../../Spinner/Spinner'
import TextError from '../../Text/TextError/TextError'
import { AuthContext } from '../../../context/auth'
import { scale } from '../../../utilities/scaling'
import images from '../../../utilities/images'

const PROFILE = gql`
  ${profile}
`

function Profile() {
  // const { data, loading, error } = useQuery(PROFILE)

  const { token , userData, setUserData, logout} = useContext(AuthContext)
  // console.log(userData)

  // if (loading) return <Spinner />
  // if (error) return <TextError text="Something went wrong. Try again later!" />
  return (
    <View style={styles.container}>
      <View style={{
        alignItems: 'center',
        marginBottom: scale(10)
      }}>
        <Image 
          source={images.DeliveryBoy}
        
          style={{
            resizeMode: 'contain',
            height: scale(200),
            // width: scale(100)
          }}
        />
      </View>
        <TextDefault textColor={colors.white} bold H2 center>
          {userData?.name}
        </TextDefault>
     
    </View>
  )
}

export default Profile
