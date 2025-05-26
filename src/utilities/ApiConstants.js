import axios from "axios"
// import { AuthContext } from "../ui/context"
import { useContext } from "react"
import { AuthContext } from "../context/auth"
import { ORDER_CHAT_URL } from "./constants"
import messaging from '@react-native-firebase/messaging'
import AsyncStorage from "@react-native-async-storage/async-storage"



// export const BASE_URL = "http://192.168.0.109:3000/"
// export const BASE_URL = "http://10.0.2.2:3000/"
export const BASE_URL = "https://www.fudeaze.com/"
// export const BASE_URL = "http://65.0.71.199/"


const useApiClient = () => {
    const { token , userData, setUserData} = useContext(AuthContext)
    // console.log(userData)
    // const {  userData } = useContext(AuthContext)

    // let authToken = userData?.restaurantLogin?.token
    const getInstance = (url = BASE_URL) => {
        const instance = axios.create({
            baseURL: url,
            timeout: 15 * 1000, // Adjust timeout as needed
            headers: {
              Authorization: userData?.authToken
          }
          });
        instance.interceptors.request.use(function (config) {
          // Log the route being called
          // console.log('Calling API route:', config.url);
          return config;
        }, function (error) {
          return Promise.reject(error);
        });

        instance.interceptors.response.use(
          response => response,
          async error => {
              const { config, response } = error;
              if (response && response.status === 404) {
                // If the status code is 404, return null without throwing an error
                // console.log('Resource not found, returning null');
                return Promise.resolve(null); // Return null in case of 404
              }

              if (response && response.status === 403 && !config.__isRetryRequest && response?.data?.tokenError) {
                let fcmToken = await messaging().getToken()
              try {
                const tokenResponse = await instance.post('/rider/rider/token', {
                    refreshToken: userData?.refreshToken,
                    fcmToken: fcmToken
                  // Include any necessary payload for token request
                });
                // Retry the original request with the new token
                config.headers.Authorization = `${tokenResponse.data.authToken}`;
                let tempUser = {...userData}
                tempUser['authToken'] = tokenResponse.data.authToken
                setUserData(tempUser)
                // saveInfoAndLogin(tempUser, setUser)
                await AsyncStorage.setItem('dataProfile', JSON.stringify(tempUser))
                await AsyncStorage.setItem('loginTime',JSON.stringify({loginTime: new Date().valueOf()}))
                await AsyncStorage.setItem('rider-id', tempUser.riderLogin.userId)
                config.__isRetryRequest = true;
                return instance(config);
              } catch (tokenError) {
                // Handle error fetching token or any other failure
                return Promise.reject(tokenError);
              }
            }
            return Promise.reject(error);
          }
        );
    
        return instance;
    }

  // const ApiClient = axios.create({
  //       baseURL: BASE_URL,
  //       timeout: 15 * 1000,
  //       headers: {
  //           // Authorization: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VybmFtZSI6Im93bmVyMiIsImlhdCI6MTY5MzI0MjM5MSwiZXhwIjoxNjkzMjQ3NzkxfQ.DqSkOIptfNLdnlavpTGFlHoL4FeH82OTszXeOQwDZLw"
  //           Authorization: userData?.authToken
  //       }
  //   })

  const ApiClient = getInstance()
  const orderClient = getInstance(ORDER_CHAT_URL)




    return{
        ApiClient,
        orderClient
    }
}


export default useApiClient

export const bundleVersion = "0.0.1"
export const isBundle = false
export const bundleMode = false
export const assetsPath = __DEV__ || !bundleMode ? "../" : RNFS.DocumentDirectoryPath + "/";
