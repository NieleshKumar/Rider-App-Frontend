import { useContext } from "react"
import profileContext from "../../context/profile"
import useApiClient from "../../utilities/ApiConstants"
import { AuthContext } from "../../context/auth"
import * as Location from 'expo-location';
import { walletHistoryLimit } from "../../utilities/constants";


export const useAccountApi = () => {

    const { ApiClient } = useApiClient()
    const { userData } = useContext(AuthContext)


    const {
        editedData, 
        setEditedData,
        loading, 
        setLoading,
        reportIssue,
        setReportIssue
    } = useContext(profileContext)

    const refreshWallet = () => {
        return new Promise((resolve, reject) => { 
            setLoading(true)
            ApiClient.get(`/riderinfo/wallet/${userData?._id}`)
            .then(res => {
                setLoading(false)
                resolve(res?.data)
            }).catch(err => {
                setLoading(false)
                reject(err)
            })
         })
    }

    const getWalletHistory = ({skip=0,limit=walletHistoryLimit}) => {
        let riderId = userData?._id
        return new Promise((resolve, reject) => {
          ApiClient.post(`riderinfo/walletHistory`,{
            riderId,
            skip,
            limit
          })
          .then(res => {
            resolve(res)
          }).catch(err => {
            console.log('err',err)
            reject(err)
          })
        })
      }
    

    const saveReportedIssue = async () => {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setErrorMsg('Permission to access location was denied');
          return;
        }
    
        let location = await Location.getCurrentPositionAsync({}) ;

        return new Promise((resolve, reject) => { 
            setLoading(true)
            ApiClient.post('/general/reportIssue', {
                userInfo: userData,
                appType: 'rider',
                riderId: userData?._id,
                reportIssue,
                timeStamp: new Date().valueOf(),
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                location: {
                    latitude: location.coords.latitude,
                    longitude: location.coords.longitude
                }
            })
            .then(res => {
                setLoading(false)
                resolve(true)
            }).catch(res => {
                setLoading(false)
                resolve(false)
            })
         })

    }

  const updateUserLocation = async (location) => {
    let res = await ApiClient.put('/riderInfo/updateLocation', {

      riderId: userData?._id,
      location
    })
  }


    return {
        saveReportedIssue,
        refreshWallet,
        getWalletHistory,
        updateUserLocation
    }


}