import { useContext, useEffect, useState } from 'react'
import { AuthContext } from '../../context/auth'
import { gql, useMutation } from '@apollo/client'
import { toggleAvailablity } from '../../apollo/mutations'
import UserContext from '../../context/user'
import { profile } from '../../apollo/queries'


const PRODUCT_URL = 'http://www.beta.enatega.com/'
const PRIVACY_URL = 'https://pensive-liskov-5320d4.netlify.app/#/privacy'
const ABOUT_URL = 'https://ninjascode.com/'

// constants
const datas = [
  {
    title: 'My Account',
    icon: 'user',
    navigateTo: 'Account'
  },
  {
    title: 'Report',
    icon: 'exclamation-circle',
    navigateTo: "Report"
  },
  {
    title: 'Support',
    icon: 'support-agent',
    navigateTo: "ChatWithCustomer",
    type: "MaterialIcons"
  },
  {
    title: 'Change Password',
    icon: 'lock',
    navigateTo: "ChangePassword"
  },
  // {
  //   title: 'About Us',
  //   icon: 'info-circle',
  //   navigateTo: ABOUT_URL
  // }
]

const useSidebar = () => {
  const { logout } = useContext(AuthContext)
  const { dataProfile } = useContext(UserContext)
  const [isEnabled, setIsEnabled] = useState(dataProfile?.rider?.available)

  const toggleSwitch = () => {
    // mutateToggle({ variables: { id: dataProfile.rider._id }, onCompleted })
    // setIsEnabled(previousState => !previousState)
  }

  useEffect(() => {
    if (!dataProfile) return
    setIsEnabled(dataProfile?.rider?.available)
  }, [dataProfile])

  function onCompleted({ toggleAvailability }) {
    if (toggleAvailability) {
      setIsEnabled(toggleAvailability.available)
    }
  }
 
  return {
    logout,
    isEnabled,
    toggleSwitch,
    datas,
    dataProfile
  }
}

export default useSidebar
