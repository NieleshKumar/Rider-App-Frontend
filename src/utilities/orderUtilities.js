const initialArray2 = [
    { type: 'PICKUP', orderIndex: 1 },
    { type: 'ARRIVE', orderIndex: 1 },
    { type: 'PICKUP', orderIndex: 2 },
    { type: 'ARRIVE', orderIndex: 2 },
    { type: 'DELIVER', orderIndex: 2 },
    { type: 'DELIVER', orderIndex: 1 }
];
const initialArray1 = [
    { type: 'PICKUP', orderIndex: 1, details: {} },
    { type: 'ARRIVE', orderIndex: 1, details: {} },
    { type: 'DELIVER', orderIndex: 1,  details: {} }
];



const locationsArray1 = [
    "pickupLocation1",
    "deliveryLocation1"
];

const locationsArray2 = [
    "pickupLocation2",
    "pickupLocation1",
    "deliveryLocation1",
    "deliveryLocation2",
];

let NA = "N/A"
const getNewOrder = (newOrder, isPickup, orderIndex = 2) => {
    let routeInfo = []
    if (isPickup) {
        // write code to fetch restaurant details from newOrder
        let restaurantInfo = newOrder?.restaurant?.restaurantName?.length ? newOrder?.restaurant : newOrder?.restaurantId

        const restaurantName = restaurantInfo?.restaurantName
        const address = restaurantInfo?.address
        const location = restaurantInfo?.location
        const phoneNumber = restaurantInfo?.phoneNumber

        let details = {
            name: restaurantName, // restaurant name
                address : address, // restaurant address
                location : location?.coordinates, // restaurant coordinates
                time : new Date().valueOf() + 15 * 60 * 1000,
                completed: false,
                orderId: newOrder?._id, // orderID
                // orderData: newOrder, // orderData
                phoneNumber: phoneNumber, // restaurant Phone number
                code: 'rest1' //task code
              }
       

        routeInfo = [
            { type: 'PICKUP', orderIndex,  details},
            { type: 'ARRIVE', orderIndex, details }
        ]
    }else{
        // write code to fetch delivery details from newOrder
        let userData = newOrder?.user
        let deliveryAddress = newOrder?.deliveryAddress
    
        let details = {
                name: "customer 1", // user name
                address : deliveryAddress?.deliveryAddress, // user address
                location : [deliveryAddress?.location?.lon,deliveryAddress?.location?.lat], // user coordinates
                time : new Date().valueOf() + 30 * 60 * 1000,
                completed: false,
                orderId: newOrder?._id, // orderId
                // orderData: newOrder, // orderData
                phoneNumber: deliveryAddress?.contactNumber, // user phone number
                code: 'order1' // task code
              }

        routeInfo = [
            { type: 'DELIVER', orderIndex, details },
        ]

    }

    return routeInfo
}

const generateNewLiveOrder = (currentOrder, pattern, newOrder) => {
    let newCurrentOrder = []
    if(!currentOrder?.length){
        newCurrentOrder.push(...getNewOrder(newOrder,true, 1))
        newCurrentOrder.push(...getNewOrder(newOrder,false, 1))
        return newCurrentOrder
    }
    pattern = pattern?.filter(route => route !== "riderLocation")
    pattern.forEach((route) => {
        let orderIndex = route?.charAt(route?.length - 1)
        let isPickup = route?.includes("pickup")
        // console.log(route)
        if(isPickup){
            if(orderIndex == 1){
                newCurrentOrder.push(...[currentOrder[0], currentOrder[1]])
            }else{
                newCurrentOrder.push(...getNewOrder(newOrder, isPickup))

            }
        }else{
            if(orderIndex == 1){
                newCurrentOrder.push(currentOrder[2])
            }else{
                newCurrentOrder.push(...getNewOrder(newOrder, isPickup))
            }
        }
    });
    if(pattern?.length === 3){
        newCurrentOrder = [currentOrder[0], currentOrder[1], ...newCurrentOrder]
    }
    return newCurrentOrder
}

export default generateNewLiveOrder


export function convertOrderToTimeline(order, index = 0) {
    const timeline = [];
  
    const orderData = order?.orderData;
    // Extract basic details from orderData
    const restaurant = orderData?.restaurant?.restaurantName?.length ? orderData?.restaurant : orderData?.restaurantId
    const deliveryAddress = orderData?.deliveryAddress;
    const rider = orderData?.rider;
    const user = orderData?.user;
    // ARRIVE event - Arrival at restaurant
    timeline?.push({
      type: "ARRIVE",
      queue: 1,
      details: {
        name: orderData?.pickFromRider ? "Old Rider" : restaurant?.restaurantName,
        address: orderData?.pickFromRider ? "N/A" : restaurant?.address,
        location: orderData?.pickFromRider ? orderData?.oldRiderLocation?.location?.coordinates : restaurant?.location?.coordinates,
        time: new Date().valueOf() + 15 * 60 * 1000,  // Arbitrary time (15 minutes from now)
        completed: orderData?.isRiderArrived ?? false,
        orderId: orderData?.orderId,
        orderData: orderData,
        phoneNumber: orderData?.pickFromRider ? orderData?.oldRiderContactNumber : restaurant?.phoneNumber,
        code: `${orderData?.pickFromRider ? 'rider' : 'rest'}-${index + 1}`
      }
    });
  
    // PICKUP event - Pick up the order from the restaurant
    timeline?.push({
      type: "PICKUP",
      queue: 2,
      details: {
        name: orderData?.pickFromRider ? "Old Rider" : restaurant?.restaurantName,
        address: orderData?.pickFromRider ? "N/A" : restaurant?.address,
        location: orderData?.pickFromRider ? orderData?.oldRiderLocation?.location?.coordinates : restaurant?.location?.coordinates,
        time: new Date().valueOf() + 15 * 60 * 1000,  // Arbitrary time (15 minutes from now)
        completed: orderData?.isOrderPicked ?? false,
        orderId: orderData?.orderId,
        orderData: orderData,
        phoneNumber: orderData?.pickFromRider ? orderData?.oldRiderContactNumber : restaurant?.phoneNumber,
        code: `order-${index + 1}`
      }
    });
  
    // DELIVER event - Deliver the order to the customer
    timeline?.push({
      type: "DELIVER",
      queue: 3,
      details: {
        name: user?.email, // Using email for now, can replace with name if available
        address: deliveryAddress?.deliveryAddress,
        location: [deliveryAddress?.location?.lon, deliveryAddress?.location?.lat],
        time: new Date().valueOf() + 30 * 60 * 1000,  // Arbitrary time (30 minutes from now)
        completed: orderData?.isDelivered ?? false,
        orderId: orderData?.orderId,
        orderData: orderData,
        phoneNumber: user?.contactNumber,
        code: `order-${index + 1}`
      }
    });
  
    return timeline;
  }

  export const addArrive = (route) => {
    let newRoute = []
    route?.forEach((item, index) => {
      if(route?.includes("pickup")){
        newRoute.push(`arrive${item?.slice(-1)}`)
        newRoute.push(item)
      }else{
        newRoute.push(item)
      }
    })
    return newRoute
  }

  export const getMultiOrderOngoing = (tempOngoing, orderRoute) => {
    let newOngoing = []
          orderRoute?.slice(1)?.forEach((item, index) => {
            let orderIndex = item?.slice(-1)
            if(orderIndex == "1" && item?.includes("pickup")){
              newOngoing.push(tempOngoing[0])
              newOngoing.push(tempOngoing[1])
            }
            if(orderIndex == "2" && item?.includes("pickup")){
              newOngoing.push(tempOngoing[3])
              newOngoing.push(tempOngoing[4])
            }
            if(orderIndex == "1" && item?.includes("delivery")){
              newOngoing.push(tempOngoing[2])
            }
            if(orderIndex == "2" && item?.includes("delivery")){
              newOngoing.push(tempOngoing[5])
            }
          })
        return newOngoing
  }
  
  export const getOnGoingOrders = (dataAssigned) => {
    let tempOngoing = []
        dataAssigned?.riderOrders?.forEach((order, index) => {
          
          if(index < 2){
            let convertedOrders =  convertOrderToTimeline(order, index) ?? []
            tempOngoing = [...tempOngoing, ...convertedOrders]
          }
        })
        if(tempOngoing?.length > 3){
          
          return getMultiOrderOngoing(tempOngoing, dataAssigned?.orderRoute)

        }else{
          return tempOngoing
        }

  }
  

// console.time('s')
// let k = generateNewLiveOrder(initialArray1, locationsArray2, require('./sampleOrder.json'))

// console.timeEnd('s')
// console.log(JSON.stringify(k))
