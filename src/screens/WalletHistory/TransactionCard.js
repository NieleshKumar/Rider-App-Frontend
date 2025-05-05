import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
// import { colors, scale } from '../../utilities'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import { rupeeSymbol } from '../../utilities/constants'
import { scale } from '../../utilities/scaling'
import colors from '../../utilities/colors'
import moment from 'moment'
import { formatTimestamp } from '../../utilities/utils'

const TransactionCard = ({orderData={}, index=0}) => {
    let orderId = orderData?._id
    // console.log(orderData)
    let orderNumber = orderData?.orderNumber ?? '713871873784787'
    let orderAmount = orderData?.billBreakDown?.restaurantTotal ?? orderData?.amount
    let moneyCredited = orderData?.type === 'delivery'

    const renderOrderID = () => {
        let orderString = String(orderNumber)
        return (
          <View style={{
            flexDirection: 'row',
            alignItems: 'center'
          }}>
            <TextDefault H4 style={{marginRight: scale(5)}} >
              {'#'}{orderString?.slice(0, orderString?.length - 4)}
            </TextDefault>
            <TextDefault bolder H3 style={{ backgroundColor: colors.darkgreen, padding: scale(5), borderRadius: scale(10) }}>
              {orderString?.slice(orderString?.length - 4)}
            </TextDefault>
          </View>
        )
      }

  return (
    <TouchableOpacity style={[styles.cardContainer, {borderColor: moneyCredited ? 'green' : 'red'}]}>
      { <TextDefault H5  bold style={{color: moneyCredited ? 'green' : 'red', marginBottom: scale(5)}}> {moment(orderData?.time).format("DD-MMM-YY hh:mm A")} </TextDefault>}
      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
        {renderOrderID()}
        <TextDefault H5  bold center style={{color: moneyCredited ? 'green' : 'red', alignSelf: 'center', marginLeft: scale(20)}}> {moneyCredited ? '+' : '-'} {rupeeSymbol} {orderAmount ? Number(orderAmount).toFixed(2) : "N/A"} </TextDefault>
      </View>
      {!moneyCredited ? <TextDefault H5  bold style={{color: moneyCredited ? 'green' : 'red', marginTop: scale(5)}}> Reason : {orderData?.type ?? "N/A"} </TextDefault> : null}
    </TouchableOpacity>
  )
}

export default TransactionCard

const styles = StyleSheet.create({

    cardContainer: {
        backgroundColor: '#fff',
        width: '100%',
        alignSelf: 'center',
        borderColor: colors.green,
        borderWidth: scale(1),
        padding: scale(15),
        borderRadius: scale(15),
        shadowColor: 'gray',
        marginBottom: scale(10),
        shadowOffset: {
            width: 0,
            height: 7
        },
        shadowOpacity: 0.43,
        shadowRadius: 9.51,
        elevation: 15
    },
})