import { View, FlatList, Alert, TouchableOpacity, Image, ActivityIndicator } from 'react-native'
import React, { useContext, useState, useEffect } from 'react'
import ScreenBackground from '../../components/ScreenBackground/ScreenBackground'
import styles from './style'
import Tabs from '../../components/Tabs/Tabs'
import Order from '../../components/Order/Order'
import { TabsContext } from '../../context/tabs'
import { useFocusEffect } from '@react-navigation/native'
import ConfigurationContext from '../../context/configuration'
import UserContext, { useUserContext } from '../../context/user'
import Spinner from '../../components/Spinner/Spinner'
import TextError from '../../components/Text/TextError/TextError'
import LottieView from 'lottie-react-native'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import colors from '../../utilities/colors'
import messaging from '@react-native-firebase/messaging'
import { rupeeSymbol } from '../../utilities/constants'
import { scale } from '../../utilities/scaling'
import { useOrder } from '../../components/Order/useOrder'
import Styles from '../../components/Order/style'
import BlinkingText from '../../components/CustomSnackBar/BlinkingText'
import { useprofileContext } from '../../context/profile'
import { AuthContext } from '../../context/auth'
import { Icon } from 'react-native-elements'
import useLoginApi from '../Login/useLoginApi'
import images from '../../utilities/images'

const Orders = ({ navigation }) => {
  const { setActive } = useContext(TabsContext)
  const configuration = useContext(ConfigurationContext)
  const {userData} = useContext(AuthContext)
  const {
    loadingProfile,
    errorProfile,
    dataProfile,
    loadingAssigned,
    errorAssigned,
    assignedOrders,
    refetchAssigned,
    networkStatusAssigned,
    dataAssigned,
    myOrdersLength
  } = useUserContext()

  const {
    userAlert,
    setUserAlert,
    setMoneyCredited,
    setShowBlockedInfo
} = useprofileContext()
const {refreshRiderData} = useLoginApi()

  if (userData?.newUser) {
    navigation.replace('SignUp2')
  }

  const [orders, setOrders] = useState([])
  const {ongoingOrders} = useOrder()

  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    if (assignedOrders) {
      setOrders(
        assignedOrders
        .length > 0
          ? assignedOrders.filter(
            o =>
              ['PICKED', 'DELIVERED', 'ASSIGNED'].includes(
                o.orderStatus
              ) 
          )
          : []
      )
    }
  }, [assignedOrders, dataAssigned, ongoingOrders])

  useFocusEffect(() => {
    setActive('MyOrders')
  })

  const getRiderData = async () => {
    setRefreshing(true)
    refreshRiderData().then(() => {
      setRefreshing(false)
    }
    ).catch(() => {
      setRefreshing(false)
    })
  }
  

  return (
    <ScreenBackground>
      <View style={[styles.innerContainer]}>
        <View>
          {!userData?.hasBlocker ? <Tabs navigation={navigation} /> : null}
        </View>
        {false && ongoingOrders?.length || myOrdersLength ? <View style={{
          width: '80%',
          height: '10%'
        }}>
          <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => userData?.hasBlocker ? setShowBlockedInfo(true): navigation.navigate('LiveOrders')}
                  style={[Styles.row, Styles.btn, {paddingHorizontal: 10, backgroundColor: userData?.hasBlocker ? colors.textErrorColor: colors.fire}]}>
                  <TextDefault
                    bolder
                    H5
                    textColor={ colors.white }>
                    {!loadingAssigned ? <BlinkingText 
                    blink={!userData?.hasBlocker}
                      component={
                        <TextDefault H3 bolder style={{color: 'white'}}>
                          {userData?.hasBlocker ? "Show block Info" :  "Live orders"}
                          </TextDefault>
                      }
                    /> : null}
                    {loadingAssigned ? <ActivityIndicator color={'white'}/> : null}
                  </TextDefault>
                </TouchableOpacity>
        </View> : null}
       
        {loadingProfile || loadingAssigned ? (
          <View style={styles.margin500}>
            <Spinner />
          </View>
        ) : userData?.hasBlocker ? <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => getRiderData()}
        style={[Styles.row, Styles.btn, {paddingHorizontal: 10, backgroundColor: colors.primary, width: '70%', alignSelf: 'center'}]}>
        <TextDefault
          bolder
          H5
          textColor={ colors.white }>
          {!loadingAssigned ?
          <View style={{alignItems: 'center', flexDirection: 'row', display: 'flex'}}>

             {refreshing ? <Spinner spinnerColor={colors.white}/> : <Icon name='refresh' type='material' color='white' size={30} />}
          <TextDefault H3 bolder style={{color: 'white'}}>
           Refresh
            </TextDefault>
          
          </View>
            
           : null}
          {loadingAssigned ? <ActivityIndicator color={'white'}/> : null}
        </TextDefault>
      </TouchableOpacity> :  assignedOrders.length > 0 ? (
          <FlatList
            style={[styles.ordersContainer, {paddingBottom: scale(200)}]}
            contentContainerStyle={{
              justifyContent: 'center',
              alignItems: 'center'
            }}
            keyExtractor={item => item._id}
            data={assignedOrders.sort((a, b) => {
              const order = ['DELIVERED', 'PICKED', 'ACCEPTED', 'ASSIGNED']
              if (
                a.orderStatus === b.orderStatus &&
                order.includes(a.orderStatus)
              ) {
                return a.orderStatus - b.orderStatus
              } else {
                return (
                  order.indexOf(b.orderStatus) - order.indexOf(a.orderStatus)
                )
              }
            })}
            showsVerticalScrollIndicator={false}
            refreshing={networkStatusAssigned === 4}
            onRefresh={refetchAssigned}
            renderItem={({ item, index }) => (
              <Order
                order={item}
                alwaysShow={true}
                key={item._id}
                id={item._id}
                orderAmount={`${rupeeSymbol}${item.orderAmount}`}
                lastItem={index === orders?.length - 1}
                orderType='assigned'
                orderIndex={index}
              />
            )}
          />
        ) : (
          <View>
            <Image
              style={{
                // width: '100%',
                height: scale(300),
                width: scale(300),
                marginTop: scale(20),
              }}
              source={images.loader}
              // autoPlay
              // loop
            />
            <TextDefault bolder center H3 textColor={colors.fontSecondColor}>
              You don&apos;t have any orders yet!
            </TextDefault>
          </View>
        )}
      </View>
    </ScreenBackground>
  )
}

export default Orders
