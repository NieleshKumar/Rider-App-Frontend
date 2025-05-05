import { View, TouchableOpacity } from 'react-native'
import React, { useContext, useEffect } from 'react'
import styles from './style'
import TextDefault from '../Text/TextDefault/TextDefault'
import colors from '../../utilities/colors'
import {useOrder} from './useOrder'
import Spinner from '../Spinner/Spinner'
import { TabsContext } from '../../context/tabs'
import { useNavigation } from '@react-navigation/native'
import { intializeForeGroundNotification } from '../../utilities/displayNotificationUtil'
import { scale } from '../../utilities/scaling'
import { rupeeSymbol } from '../../utilities/constants'
import UserContext from '../../context/user'

const Order = ({ order, orderAmount, lastItem = false, orderIndex, orderType="available" }) => {
  const {
    // navigation,
    time,
    mutateAssignOrder,
    loadingAssignOrder
  } = useOrder(order)
  const { active } = useContext(TabsContext)
  const navigation = useNavigation()
  const {
    assignedOrders, availableOrders,
    online
  } = useContext(UserContext)

  
  const earnings = (order?.orderData?.billBreakDown?.riderShare ?? 0) + (order?.orderData?.billBreakDown?.additionalRiderShare ?? 0)
  const distance = (order?.orderData?.distance ?? 0) + (order?.orderData?.restaurantId?.distance ?? 0)

  useEffect(() => {
    intializeForeGroundNotification(navigation)
  },[])

  return (
    <>
      <View style={{ marginTop: 20, marginBottom: lastItem ? scale(60) : 0 }}>
        {order?.isOrderPicked ||
        order?.isAssigned ? (
            <View
              style={[
                styles.badge,
                active === 'MyOrders' ? styles.bgRed : styles.bgBlack
              ]}
            />
          ) : null}

        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            styles.container,
            active === 'NewOrders' ? styles.bgPrimary : styles.bgWhite
          ]}
          onPress={() =>{
            navigation.navigate('OrderInfo', {
              _id: order?._id,
              order,
              orderIndex,
              orderType : assignedOrders?.length ?  'assigned' : 'available'
            })
          }
          }>
          <View style={styles.row}>
            <TextDefault style={styles.rowItem1} bolder H4>
              Order IDs:
            </TextDefault>
            <TextDefault style={styles.rowItem2} bolder H4>
              {order?.orderId}
            </TextDefault>
          </View>
          <View style={styles.row}>
            <TextDefault
              style={styles.rowItem1}
              bolder
              H5
              textColor={colors.black}>
              Distance:
            </TextDefault>
            <TextDefault style={styles.rowItem2} bolder H5>
            {Number((distance?? 0) / 1000).toFixed(2)} KM
            </TextDefault>
          </View>
          <View style={styles.row}>
            <TextDefault
              style={styles.rowItem1}
              bolder
              H5
              textColor={colors.black}>
              Earnings
            </TextDefault>
            <TextDefault style={styles.rowItem2} bolder H5>
              {rupeeSymbol} {Number(earnings).toFixed(2)}
            </TextDefault>
          </View>
          {active === 'MyOrders' && (
            <View style={styles.row}>
              <TextDefault
                style={styles.rowItem1}
                bolder
                H5
                textColor={colors.fontSecondColor}>
                Delivery Time:
              </TextDefault>
              <TextDefault style={styles.rowItem2} bolder H5>
                {new Date(order?.createdAt).toLocaleDateString()}{' '}
                {new Date(order?.createdAt).toLocaleTimeString()}
              </TextDefault>
            </View>
          )}
          <View style={styles.horizontalLine} />
          <View style={styles.row}>
            {active === 'NewOrders' && (
              <View style={[styles.row, styles.rowItem1, styles.timeLeft]}>
                <TextDefault bold H6 textColor={colors.fontSecondColor}>
                  Time Left
                </TextDefault>
                <TextDefault bolder H2 style={styles.time}>
                  {time}
                </TextDefault>
              </View>
            )}
            {active === 'MyOrders' ? (
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.rowItem2,
                  styles.btn,
                  active === 'MyOrders' && styles.paddingBottom
                ]}
                disabled>
                <TextDefault bolder center textColor={colors.primary}>
                  {order?.isDelivered
                    ? 'Delivered'
                    : 'In Progress'}
                </TextDefault>
              </TouchableOpacity>
            ) : (
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  styles.rowItem2,
                  styles.btn,
                  active === 'MyOrders' && styles.paddingBottom
                ]}
                onPress={() =>
                  navigation.navigate('OrderInfo', {
                    _id: order?._id,
                    order,
                    orderIndex,
                    orderType
                  })
                }>
                <TextDefault bolder center textColor={colors.white}>
                  {loadingAssignOrder ? (
                    <Spinner size="small" color="transparent" />
                  ) : (
                    'View'
                  )}
                </TextDefault>
                
              </TouchableOpacity>
            )}
          </View>
        </TouchableOpacity>
      </View>
    </>
  )
}

export default Order
