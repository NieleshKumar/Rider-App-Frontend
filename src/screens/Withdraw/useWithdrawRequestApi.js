import { Dimensions } from 'react-native'
import { useContext, useState, useEffect } from 'react'

import { gql, useMutation } from '@apollo/client'
import { createWithdrawRequest } from '../../apollo/mutations'
import UserContext from '../../context/user'

import { FlashMessage } from '../../components/FlashMessage/FlashMessage'
import { MIN_WITHDRAW_AMOUNT } from '../../utilities/constants'
import useApiClient from '../../utilities/ApiConstants'
import AsyncStorage from '@react-native-async-storage/async-storage'
import { AuthContext } from '../../context/auth'

// const WITHDRAW_REQUEST = gql`
//   ${createWithdrawRequest}
// `

export const useWithdrawRequestApi = () => {
  const [error, setError] = useState(false)
  const [amount, setAmount] = useState(0)
  const [requestSent, setRequestSent] = useState(false)
  const { height } = Dimensions.get('window')
  const { userData, setUserData } = useContext(AuthContext)
  const { dataProfile, setDataProfile } = useContext(UserContext)
  const [loadingWithdraw, setLoadingWithdraw] = useState(false)
  const [withdrawRequestError, setWithdrawRequestError] = useState(false)
  const { ApiClient } = useApiClient()



  const withdrawMoney = async () => {

    let payload = {
      id : userData?._id,
      amount
    }
    setLoadingWithdraw(true)
    return new Promise((resolve, reject) => { 
        ApiClient.post('/riderInfo/riderWithdrawRequest',payload)
        .then(res => {
            if(res.status === 200 ){
                setWithdrawRequestError(null)
                  // console.log('success')
                resolve(true)
                onCompleted()
            }else{
                setWithdrawRequestError(res.data)
                setError(res?.data?.message ??"Something went wrong. please try later")
                resolve(false)
            }
        }).catch(err => {
          setLoadingWithdraw(false)
          setError(err?.response?.data?.message ?? "Something went wrong. please try later")
          reject(err)
        })
     })
  }


  useEffect(() => {
    if (withdrawRequestError) {
      setError(withdrawRequestError.message)
    }
  }, withdrawRequestError)
  function validateForm() {
    let result = true
    setError('')

    if (!amount) {
      setError('Amount is required!')
      result = false
    } else if (amount < MIN_WITHDRAW_AMOUNT) {
      setError(`Amount must be grater than ${MIN_WITHDRAW_AMOUNT}!`)
      result = false
    } else if (amount > userData?.balance) {
      setError('Withdraw amount must be less than or equal to wallet amount!')
      result = false
    }
    return result
  }

  async function onCompleted() {
    try {
      
      setRequestSent(true)
      let newBalance = (dataProfile?.balance ?? 0) - amount
      setDataProfile( {...dataProfile, balance : newBalance})
      let tempData ={...userData, balance : newBalance}
      setUserData({...tempData})
      await AsyncStorage.setItem('dataProfile', JSON.stringify(tempData))
    } catch (error) {
      console.log(error)
    }
  }

  function onError(error) {
    console.log('error onError', error)
    FlashMessage({
      message: error.message
    })
  }

  function onSubmit() {
    if (validateForm()) {
        withdrawMoney().then(res => setLoadingWithdraw(false)).catch(err => console.log(err))
    //   mutate({
    //     variables: {
    //       amount: parseFloat(amount)
    //     }
    //   })
    }
  }
  return {
    dataProfile,
    error,
    amount,
    setAmount,
    requestSent,
    height,
    loading: loadingWithdraw,
    onSubmit,
    setError
  }
}
