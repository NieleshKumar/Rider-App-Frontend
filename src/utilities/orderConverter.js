
  
  // Function to convert the data
 export function convertToRiderData(orders) {
   return orders?.map(originalData => {

        return {
          "_id":  originalData?._id,
          "orderId": originalData?.orderId,
          "createdAt": originalData?.createdAt,
          "acceptedAt": originalData?.acceptedAt,
          "pickedAt": originalData?.isPickedUp ? originalData?.acceptedAt : null,
          "assignedAt": originalData?.isPickedUp ? originalData?.createdAt : null,
          "isPickedUp": originalData?.isPickedUp,
          "deliveredAt": originalData?.orderStatus === "DELIVERED" ? originalData?.createdAt : null,
          "expectedTime": originalData?.preparationTime,
          "deliveryCharges": originalData?.deliveryCharges,
          "additionalRiderShare": originalData?.additionalRiderShare,
          "restaurant": {
            "_id": "restaurant456",
            "name": originalData?.restaurant?.name,
            "address": originalData?.restaurant?.address,
            "location": originalData?.restaurant?.location
          },
          "deliveryAddress": {
            "location": originalData?.deliveryAddress?.location,
            "deliveryAddress": originalData?.deliveryAddress?.deliveryAddress,
            "label": originalData?.deliveryAddress?.label,
            "details": originalData?.deliveryAddress?.details
          },
          "items": originalData?.items?.map(item => ({
            "_id": item?._id,
            "title": item?.title,
            "food": item?.title,
            "description": item?.description,
            "quantity": item?.quantity,
            "variation": item?.variation,
            "addons": item?.addons,
            "isActive": item?.isActive,
            "createdAt": item?.createdAt
          })),
          "user": {
            "_id": "user123",
            "name": originalData?.user?.name,
            "phone": originalData?.user?.phone
          },
          "paymentMethod": originalData?.paymentMethod,
          "paidAmount": originalData?.paidAmount,
          "orderAmount": originalData?.orderAmount,
          "paymentStatus": originalData?.paymentStatus,
          "orderStatus": originalData?.orderStatus,
          "tipping": originalData?.tipping,
          "taxationAmount": originalData?.taxationAmount,
          "reason": originalData?.reason,
          "isRiderRinged": originalData?.isRinged,
          "preparationTime": originalData?.preparationTime,
          "rider": {
            "_id": "rider789",
            "name": originalData?.rider?.name,
            "username": originalData?.rider?.username
          },
          orderData: originalData,
          orderRoute: originalData?.orderRoute
        };
    })
  }
  
  
