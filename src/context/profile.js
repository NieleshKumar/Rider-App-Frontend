import React, { useState, useEffect, useContext, useRef } from 'react'
import { AuthContext } from './auth'
import { DEFAULT_USER_SIGNUP } from '../utilities/constants'
import { isEqual } from 'lodash'
import AsyncStorage from '@react-native-async-storage/async-storage'
import useApiClient from '../utilities/ApiConstants'

const profileContext = React.createContext({})

export const ProfileProvider = ({ children }) => {
    const { token , userData, setUserData, logout} = useContext(AuthContext)
    
    const originalData = {...DEFAULT_USER_SIGNUP}

    const [editedData, setEditedData] = useState({...DEFAULT_USER_SIGNUP, ...userData})
    const [loading, setLoading] = useState(false)
    const [userEdited, setUserEdited] = useState(false)
    const [bankInfoUpdated, setBankInfoUpdated] = useState(false)

    const [reportIssue, setReportIssue] = useState(null)
    const [userAlert, setUserAlert] = useState({type: 'error', message: "", title: 'Alert'})
    const [showBlockedInfo, setShowBlockedInfo] = useState(false)

  const [moneyCredited, setMoneyCredited] = useState(0)
  const [walletHistory, setWalletHistory] = useState([])

    const { ApiClient } = useApiClient()
    
  useEffect(() => {
    setEditedData({ ...DEFAULT_USER_SIGNUP, ...userData })
  }, [userData])

    useEffect(() => {
        setUserEdited(!isEqual(originalData,editedData))
        setBankInfoUpdated(!isEqual(
            {bankAccountNo: originalData?.bankAccountNo,
            ifscCode: originalData?.ifscCode,
            upiId: originalData?.upiId},
            {
                bankAccountNo: editedData?.bankAccountNo,
            ifscCode: editedData?.ifscCode,
            upiId: editedData?.upiId
            }
        ))
    },[editedData])

    const updateUserInfo = () => {
        setLoading(true)
        return new Promise((resolve, reject) => { 
            let payloadData = {...editedData}
            if(!payloadData?.password){
                delete payloadData?.password
                delete payloadData?.confirmPAssword
            }
          ApiClient.post('/rider/updateInfo', {
            riderId: userData?._id,
            data: payloadData
          }).then(async res => {
            
            await AsyncStorage.setItem('dataProfile', JSON.stringify(payloadData))
            setUserData(payloadData)
            setLoading(false)
            resolve(res)
          }).catch(err => {
            setLoading(false)
            reject(false)
          })
         })
      }

      const verifyAccountOTP = (otp) => {
        setLoading(true)
        return new Promise((resolve, reject) => { 
          ApiClient.post('/rider/verifyProfileOTP',{riderId: userData?._id, otp})
          .then(res => {
            setLoading(false)
            resolve(true)
          }).catch(err => {
            setLoading(false)
            reject(false)
    
          })
         })
      }
      const requestProfileOTP = () => {
        setLoading(true)
        return new Promise((resolve, reject) => {
          ApiClient.post('/rider/requestProfileOtp', {riderId: userData?._id})
          .then(res => {
            setLoading(false)
            resolve(true)
          }).catch(err => {
            setLoading(false)
            reject(false)
          })
         })
      }

    return (
        <profileContext.Provider value={{
            editedData,
            setEditedData,
            loading,
            setLoading,
            userEdited,
            setUserEdited,
            bankInfoUpdated,
            setBankInfoUpdated,
            reportIssue,
            setReportIssue,
            updateUserInfo,
            userAlert,
            setUserAlert,
            moneyCredited,
            setMoneyCredited,
            showBlockedInfo,
            setShowBlockedInfo,
            walletHistory, 
            setWalletHistory,
            verifyAccountOTP,
            requestProfileOTP
        }}>
          {children}
        </profileContext.Provider>
      )
}

export const ProfileConsumer = profileContext.Consumer
export const useprofileContext = () => useContext(profileContext)
export default profileContext