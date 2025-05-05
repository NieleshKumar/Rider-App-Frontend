import { Dimensions, FlatList, StyleSheet, TouchableOpacity, View } from 'react-native'
import React, { useContext, useState } from 'react'
import WalletScreenBg from '../../components/ScreenBackground/WalletScreenBg'
import Amount from '../../components/Amount/Amount'
// import styles from './style'
import { riderWithdrawRequest } from '../../apollo/queries'
import { gql, NetworkStatus, useQuery } from '@apollo/client'
import Spinner from '../../components/Spinner/Spinner'
import TextDefault from '../../components/Text/TextDefault/TextDefault'
import colors from '../../utilities/colors'
import RequestCard from '../../components/WalletCard/WithDrawRequestCard'
import UserContext from '../../context/user'
import { alignment } from '../../utilities/alignment'
import { scale } from '../../utilities/scaling'
import { useAccountApi } from '../Account/useAccountApi'
import { useprofileContext } from '../../context/profile'
import { walletHistoryLimit } from '../../utilities/constants'
import { toast } from '../../utilities/commonUtilities'
import TransactionCard from './TransactionCard'
const { height, width } = Dimensions.get('window')
const WALLET_HISTORY = gql`
  ${riderWithdrawRequest}
`

const WalletHistory = () => {
//   const {
    let error, data, refetch, fetchMore, networkStatus 
//     } = useQuery(
//     WALLET_HISTORY,
//     {
//       variables: { offset: 0 },
//       fetchPolicy: 'network-only'
//     }
//   )
//   const { 
// } = useContext(UserContext)


const [loading, setLoading] = useState(false)
const [total, setTotal] = useState(0)
  const { loadingProfile, errorProfile, dataProfile } = useContext(UserContext)
  const { walletHistory, setWalletHistory } = useprofileContext()

  const { getWalletHistory } = useAccountApi()


  const handleRefresh = (loadMore = false) => {
    setLoading(true)
    getWalletHistory({skip: loadMore ? walletHistory?.length ?? 0 : 0, limit: walletHistoryLimit}).then(res => {

      if(loadMore){
        setWalletHistory([...walletHistory, ...res?.data?.walletHistory] )
      }else{
        setWalletHistory(res?.data?.walletHistory ?? [])
      }
      
      setLoading(false)
    }).catch(err => {
      console.log(err)
      toast('Failed to refresh Transactions', 'error')
      setLoading(false)
    })
  }




  if (loadingProfile) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Spinner />
      </View>
    )
  }
  if (errorProfile) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <TextDefault>
          an error occured while fetching rider information
        </TextDefault>
      </View>
    )
  }
  return (
    <WalletScreenBg backBtn>
     <View style={{paddingHorizontal: scale(20), backgroundColor: colors.white, borderRadius: scale(10)}}>
        <TouchableOpacity
          onPress={ () => handleRefresh(false)}
          activeOpacity={0.8}
          style={[styles.btn, styles.withdrawBtn]}>
          <TextDefault bolder H5 center>
            Refresh
          </TextDefault>
        </TouchableOpacity>
        {loading ? (
          <Spinner />
        ) : error ? (
        <TextDefault center H5 textColor={colors.fontSecondColor}>
          An Error occured!
        </TextDefault>
      ) : (
        <FlatList
          style={styles.transactionHistory}
          ListHeaderComponent={
            <Amount
              text="Wallet balance"
              amount={dataProfile?.balance ? dataProfile?.balance?.toFixed(2): "N/A"}
            />
          }
                ListFooterComponent={
                  <>{
                    walletHistory?.length ?
                      <TouchableOpacity
                        onPress={() => handleRefresh(true)}
                        activeOpacity={0.8}
                        style={[styles.btn, styles.withdrawBtn, { width: width * 0.4 }]}>
                        <TextDefault bolder H5 center>
                          Load more
                        </TextDefault>
                      </TouchableOpacity> : null
                  }
                  </>
          }
          data={walletHistory}
          renderItem={({ item, index }) => <TransactionCard orderData={item} index ={index}/>}
          keyExtractor={item => `${Math.random()}`}
          showsVerticalScrollIndicator={false}
          onRefresh={refetch}
          ListEmptyComponent={
            <View>

            <TextDefault center H5 textColor={colors.fontMainColor}>
              No Transaction History
            </TextDefault>
            </View>
            }
          onEndReached={() =>{}
            // fetchMore({
            //   variables: { offset: data.riderWithdrawRequests.length }
            // })
          }
          refreshing={networkStatus === NetworkStatus.refetch}
        />
      )}     
      </View>
    </WalletScreenBg>
  )
}

export default WalletHistory


const styles = StyleSheet.create({
  transactionHistory: {
    height: height * 0.4,
    paddingBottom: scale(100)
  },
  btn: {
    width: width * 0.8,
    borderRadius: 10,
    marginTop: scale(20),
    ...alignment.MBmedium,
    ...alignment.Pmedium,
    alignSelf: 'center'
},
withdrawBtn: {
    backgroundColor: colors.primary
},
historyBtn: {
    borderWidth: 1
},
})
