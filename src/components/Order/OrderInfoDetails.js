import React, { useContext } from 'react'
import { View, Text, Linking } from 'react-native'
import styles, { colors } from './styles'
import { rupeeSymbol } from '../../utilities/constants'
import { Button } from 'react-native-elements'
import { scale } from '../../utilities/scaling'
import TextDefault from '../Text/TextDefault/TextDefault'

export default function OrderInfoDetails({ orderData={} }) {
  const { orderId=null, user=null, deliveryAddress=null } = orderData ?? {}

  const callCustomer = () => {
    Linking.openURL(`tel:${orderData?.user?.contactNumber}`)
  }

  const callRider = () => {
    Linking.openURL(`tel:${orderData?.restaurantId?.phoneNumber}`)
  }

  return (
    <View style={{ flex: 1 }}>
      <View>
        <TextDefault bold H3 center>
          Total Items : {orderData?.items?.length}
        </TextDefault>
      </View>
      <OrderItems orderData={orderData} />
      <View style={styles.cardContainer}>
        <View style={styles.row}>
          <Text style={styles.heading}>Order No.</Text>
          <Text style={styles.text} selectable>
            {orderId}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.heading}>Email</Text>
          <Text style={styles.text} selectable>
            {user?.email ?? "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.heading}>Contact</Text>
          <Text style={styles.text} selectable>
            {user?.contactNumber ?? "N/A"}
          </Text>
        </View>
        <View style={styles.row}>
          <Text style={styles.heading}>Address</Text>
          <Text style={styles.text} selectable>
            {deliveryAddress?.deliveryAddress}
          </Text>
        </View>
        <View style={[styles.row, { 
          justifyContent: orderData?.user?.contactNumber?.length && orderData?.user?.contactNumber?.length ? 'space-evenly': 'center', 
          alignItems: 'center', 
          }]}>
          {orderData?.user?.contactNumber?.length && orderData?.isRiderAssigned ? <Button
            title="Customer"
            icon={{ name: 'phone', color: 'black' }}
            buttonStyle={{
              backgroundColor: colors.green,
              borderColor: colors.darkgreen,
              borderWidth: 1.5,
              borderRadius: 10,
              padding: 15
            }}
            titleStyle={{
              color: 'black',
              fontWeight: '500'
            }}
            containerStyle={{
              width: '48%',
              marginVertical: 10
            }}
            onPress={callCustomer}
          /> : null}
          {orderData?.restaurantId?.phoneNumber?.length ? <Button
            title="Restaurant"
            icon={{ name: 'phone', color: 'black' }}
            buttonStyle={{
              backgroundColor: colors.green,
              borderColor: colors.darkgreen,
              borderWidth: 1.5,
              borderRadius: 10,
              padding: 15
            }}
            titleStyle={{
              color: 'black',
              fontWeight: '500'
            }}
            containerStyle={{
              width: '48%',
              marginVertical: 10
            }}
            onPress={callRider}
          /> : null}
        </View>
      </View>

    </View>
  )
}
export function OrderItems({ orderData }) {
  const {
    items,
    orderAmount,
    tipping,
    // deliveryCharges,
    taxationAmount
  } = orderData
  let subTotal = orderData?.billBreakDown?.foodTotal
  const deliveryCharges = orderData?.billBreakDown?.deliveryCharges
  const tip = orderData?.billBreakDown?.tip
  const riderShare = orderData?.billBreakDown?.riderShare
  const additionalRiderShare = orderData?.billBreakDown?.additionalRiderShare ?? 0
  const ItemQuantity = ({ title, quantity, addOns = null, variant = null, item }) => {
    return (
      <View style={{borderBottomWidth: scale(0.5),padding: scale(5)}}>
      <View style={[styles.itemRowBar, {borderBottomWidth: 0}]}>
        <TextDefault
        style={{flex: 0.75}}
          H4
          numberOfLines={2}
          ellipsizeMode={'tail'}
          textColor={colors.fontMainColor}
          bold>
          {`${title}`}
        </TextDefault>
        <TextDefault
          bold H4>{`x${quantity}`}</TextDefault>
        {/* <TextDefault H6>{variant?.price ? `${rupeeSymbol}${variant?.price}` : item?.price}</TextDefault> */}
      </View>
        {/* {addOns &&
          addOns?.map((addOnGroup, gIndex) => {
            return(
              <>
              {
                addOnGroup?.map((addOn,aIndex) => {
                  return (
                    <View style={[styles.itemRowBar, {borderBottomWidth: 0}]}>
                    <TextDefault
                    numberOfLines={2}
                    ellipsizeMode={'tail'}
                      H5
                      style={{flex: 0.75}}
                      textColor={colors.fontMainColor}
                      bold>
                      {`${addOn?.name}`}
                    </TextDefault>
                    <TextDefault
                      bold>{`x${1}`}</TextDefault>
                    <TextDefault H6>{addOn?.price ? `${rupeeSymbol}${addOn?.price}` : item?.price}</TextDefault>
                  </View>
                  )
                })
              }
              </>
            )
             
          })} */}
      </View>
      )
  }

  return (
    <View style={[styles.cardContainer, { marginTop: 30, marginBottom: 45 }]}>
      {items &&
        items.map((item, index) => {
          let itemData = item
          let variant = itemData?.variant?.[itemData?.variantIndex]
          let addOns = itemData?.addOns
          
          return (
            <ItemQuantity
              title={itemData?.name ?? itemData?.itemData?.name}
              quantity={itemData?.qty}
              key={index}
              item={item}
              variant={variant} 
              addOns={addOns}
              />
          )
        })}
      <View style={{
        marginVertical: scale(10),
        // borderWidth: scale(1),
        borderColor: 'rgba(0,0,0,0.5)',
        padding: scale(5),
        borderTopWidth: scale(1),
        borderBottomWidth: scale(1)
      }}>
        <TextDefault H5 bold>
          Driving Instructions:
        </TextDefault>
        <TextDefault H5 style={{
          marginTop: scale(10)
        }}>
          {orderData?.drivingInstructions}
        </TextDefault>
      </View>
      {/* <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Subtotal
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${subTotal}`}
        </TextDefault>
      </View>

      <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Tip
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${tipping}`}
        </TextDefault>
      </View>
      <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          CGST
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${Number(orderData?.billBreakDown?.gst?.CGST ?? 0)?.toFixed(2)}`}
        </TextDefault>
      </View>
      <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          SGST
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${Number(orderData?.billBreakDown?.gst?.SGST ?? 0)?.toFixed(2)}`}
        </TextDefault>
      </View> */}
      
      {/* <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Discount Amount
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${orderData?.billBreakDown?.appliedDiscount}`}
        </TextDefault>
      </View> */}
      {/* <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          ({orderData?.billBreakDown?.discountPromo})
        </TextDefault>
        
      </View> */}

      {/* <View style={[styles.itemRow, { marginBottom: 30 }]}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Amount paid by customer
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${orderData?.billBreakDown?.orderAmount}`}
        </TextDefault>
      </View> */}
      <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Delivery Charges
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${Number(deliveryCharges ?? 0).toFixed(2)}`}
        </TextDefault>
      </View>
      <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          tip
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`${rupeeSymbol}${Number(tip ?? 0).toFixed(2)}`}
        </TextDefault>
      </View>
      {additionalRiderShare ?  <View style={styles.itemRow}>
        <TextDefault
          H6
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          Ride bonus
        </TextDefault>
        <TextDefault bold style={styles.itemText}>
          {`+${rupeeSymbol}${Number(additionalRiderShare ?? 0).toFixed(2)}`}
        </TextDefault>
      </View> : null}
      
     



      <View style={[styles.itemRow, { marginTop: 30 }]}>
        <TextDefault
          H4
          textColor={colors.fontSecondColor}
          bolder
          style={styles.itemHeading}>
          Your Share 
        </TextDefault>
        <TextDefault bolder H4 style={styles.itemText}>
          {`${rupeeSymbol}${(riderShare ?? 0) + (additionalRiderShare ?? 0)}`}
        </TextDefault>
      </View>
      <View style={styles.itemRow}>
        <TextDefault
          H5
          textColor={colors.fontSecondColor}
          bold
          style={styles.itemHeading}>
          (Amount to be added to wallet)
        </TextDefault>
        
      </View>
    </View>
  )
}
