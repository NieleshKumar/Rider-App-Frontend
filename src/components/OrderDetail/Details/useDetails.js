import { useContext, useState, useEffect } from 'react'
import UserContext from '../../../context/user'
import { gql, useQuery, useMutation, useSubscription } from '@apollo/client'
import { configuration, riderOrders } from '../../../apollo/queries'
import { assignOrder, updateOrderStatusRider } from '../../../apollo/mutations'
import { TabsContext } from '../../../context/tabs'
import { FlashMessage } from '../../FlashMessage/FlashMessage'
import { subscriptionOrder } from '../../../apollo/subscriptions'
import useApiClient from '../../../utilities/ApiConstants'
import { AuthContext } from '../../../context/auth'
import { rupeeSymbol } from '../../../utilities/constants'
import { toast } from '../../../utilities/commonUtilities'

const CONFIGURATION = gql`
  ${configuration}
`
const ASSIGN_ORDER = gql`
  ${assignOrder}
`
const ORDERS = gql`
  ${riderOrders}
`
const UPDATE_ORDER_STATUS = gql`
  ${updateOrderStatusRider}
`

// TO Do
// change configuration to get from profile
// change assign order
// check what is cache corders and remove
// change update order sattus logic

const useDetails = orderData => {
  const { active, setActive } = useContext(TabsContext)
  const { assignedOrders, setDataAssigned, loadingAssigned } = useContext(UserContext)
  const [order, setOrder] = useState(orderData)
  const [loadingAssignOrder, setLoadingAssignOrder] = useState(false)
  const {ApiClient} = useApiClient()
  const { userData } = useContext(AuthContext)
  const [loadingOrderStatus, setLoadingOrderStatus] = useState(false)

  useEffect(() => {
    if (!loadingAssigned && order) {
      setOrder(assignedOrders.find(o => o._id === order?._id))
    }
  }, [assignedOrders, order])

  const preparationTime = {
    hours: new Date(order?.preparationTime).getHours(),
    minutes: new Date(order?.preparationTime).getMinutes(),
    seconds: new Date(order?.preparationTime).getSeconds()
  }

  const currentTime = {
    hours: new Date().getHours(),
    minutes: new Date().getMinutes(),
    seconds: new Date().getSeconds()
  }

  const preparationSeconds =
    preparationTime.hours * 3600 +
    preparationTime.minutes * 60 +
    preparationTime.seconds
  const currentSeconds =
    currentTime.hours * 3600 + currentTime.minutes * 60 + currentTime.seconds

  useSubscription(
    gql`
      ${subscriptionOrder}
    `,
    { variables: { id: order?._id }, skip: !order }
  )

  // const {
  //   data: dataConfig,
  //   loading: loadingConfig,
  //   error: errorConfig
  // } = useQuery(CONFIGURATION)
  const loadingConfig = false
  const errorConfig = null

  const dataConfig = {configuration:{
    _id : userData?._id,
    currency: userData?.currency,
    currencySymbol: rupeeSymbol
  }}

  // const [mutateAssignOrder, { loading: loadingAssignOrder }] = useMutation(
  //   ASSIGN_ORDER,
  //   {
  //     onCompleted,
  //     onError,
  //     update
  //   }
  // )

  // const mutateOrderStatus = (id, orderStatus) => {
  //   mutateOrderStatus(id, orderStatus)
  // }

  const mutateAssignOrder = (orderId, orderStatus="ASSIGNED") => {
    setLoadingAssignOrder(true)
    setLoadingOrderStatus(true)
    
    const assignedAt = new Date().toDateString()
    ApiClient.put('/orders/updateOrderStatus',{
      riderId : userData?._id,
      orderId : orderId,
      assignedAt: new Date(),
      orderStatus: orderStatus
    }).then( res => {
      // this needs to be resolved
      let tempData  = assignedOrders
      const orderIndex = tempData?.findIndex(td => td?._id === orderId)
      if(orderIndex > -1){
        tempData[orderIndex] = {
          ...tempData[orderIndex],
          orderStatus: orderStatus,
          assignedAt: assignedAt
        }
        // tempData[orderIndex].orderStatus = 'ASSIGNED'      
        // tempData[orderIndex].assignedAt = assignedAt
        setDataAssigned({riderOrders: tempData})
      }
      toast("Assigned", 'success')
    }).catch(err => {
      toast("Failed to assign", 'error')
      FlashMessage({message: err?.response?.data?.error})
    })
    .finally(() => {
      setLoadingAssignOrder(false)
      setLoadingOrderStatus(false)
    })
  }

  async function onCompleted(result) {
    if (result.assignOrder) {
    }
  }

  // const [
  //   mutateOrderStatus,
  //   { loading: loadingOrderStatus }
  // ] = useMutation(UPDATE_ORDER_STATUS, { onCompleted, onError, update })


  async function onCompleted(result) {
    if (result.updateOrderStatusRider) {
      FlashMessage({
        message: `Order marked as ${result.updateOrderStatusRider.orderStatus}`
      })
    }
    if (result.assignOrder) {
      FlashMessage({
        message: 'Order assigned successfully'
      })
      setActive('MyOrders')
    }
  }

  function onError({ graphQLErrors, networkError }) {
    let message = 'Unknown error occured'
    if (networkError) message = 'Internal Server Error'
    if (graphQLErrors) message = graphQLErrors.map(o => o.message).join(', ')

    FlashMessage({ message: message })
  }

  
  return {
    active,
    order,
    dataConfig,
    currentSeconds,
    preparationSeconds,
    loadingConfig,
    errorConfig,
    mutateAssignOrder,
    mutateOrderStatus: mutateAssignOrder,
    loadingAssignOrder,
    loadingOrderStatus
  }
}

export default useDetails
