export const fakeNotifData =  {
  "routeData": {
      "_id": "65e60d34131be7fbb4550781",
      "riderId": 66,
      "totalOrders": 0,
      "riderLocation": {
          "type": "Point",
          "coordinates": [
              79.46890517459359,
              13.67830597008409
          ]
      },
      "status": "DELIVERING",
      "deliveryLocation": {
          "type": "Point",
          "coordinates": [
              79.42558176416941,
              13.71368026284045
          ]
      },
      "orderCount": 1,
      "currentLocation": {
          "type": "Point",
          "coordinates": [
              79.39182046739653,
              13.717458238100962
          ]
      },
      "distance": 9459.882865559845,
      "distances": {
          "patternIndex": 0,
          "pattern": [
              "riderLocation",
              "deliveryLocation1",
              "pickupLocation2",
              "deliveryLocation2"
          ],
          "distance": "16.86"
      },
      "time": 84.0464
  },
  "orderData": {
      "_id": "65f302b985808df9855e6ae4",
      "orderId": 1710424761099,
      "restaurant": {
          "_id": "65b94394dc604afdbe31b26e",
          "username": "rest62",
          "restaurantName": "Dhawat Restaurant",
          "rating": "3.9",
          "tags": "South Indian, Fast Food, Chinese, Seafood, Biryani, North Indian",
          "price": "₹200 for one",
          "address": "13/5/532, D6, Korlagunta, Opposite Vaishnavi Hospital First Floor Parking, Tata Nagar, Tirupati",
          "latitude": 13.624292535029223,
          "longitude": 79.40139182314432,
          "phoneNumber": "+919030703882",
          "email": "Emily.Grant@hotmail.com",
          "website": "https://compassionate-chainstay.info",
          "isAvailable": false,
          "rushHour": true,
          "location": {
              "type": "Point",
              "coordinates": [
                  79.40139182314432,
                  13.624292535029223
              ]
          },
          "imageurl": "https://b.zmtcdn.com/data/pictures/6/20577306/06c11bd801603b52305bfd8f497371d3_o2_featured_v2.jpg",
          "password": "$2b$10$.EI54s0bEuqTb29cmRp.du612vPvNXj4cOLrzRioVZHcks4P5c4Iy",
          "restIndex": 55
      },
      "deliveryAddress": {
          "deliveryAddress": "delhi address\nasdsad\n",
          "label": "delhi1",
          "location": {
              "lat": 13.621668971749834,
              "lon": 79.40475114818216
          },
          "contactNumber": "7095676435"
      },
      "items": [
          {
              "restaurantName": "Dhawat Restaurant",
              "resId": "65b94394dc604afdbe31b26e",
              "rating": null,
              "id": "GGNq2lnbgX",
              "name": "Mushroom Biriyani",
              "price": 269,
              "fType": 0,
              "desc": "",
              "distance": 466.2400384994676,
              "qty": 1,
              "cIndex": "c0.6684303910976285",
              "iIndex": "i0.29671410210283283",
              "itemId": "GGNq2lnbgX"
          }
      ],
      "user": {
          "_id": "64fc54af3e4052ca4d150304",
          "email": "vpvamsi@gmail.com",
          "phone": "7095676435",
          "contactNumber": "7095676435"
      },
      "paymentMethod": "UPI",
      "orderAmount": 0,
      "orderStatus": "ACCEPTED",
      "tipping": 20,
      "taxationAmount": null,
      "status": "Active",
      "paymentStatus": false,
      "reason": null,
      "isActive": true,
      "createdAt": "Thu Mar 14 2024",
      "orderDate": "Thu Mar 14 2024",
      "deliveryCharges": 25,
      "isPickedUp": false,
      "preparationTime": 80,
      "acceptedAt": "",
      "isRinged": false,
      "rider": {
          "_id": "null",
          "name": "",
          "username": "",
          "available": false
      },
      "userId": "64fc54af3e4052ca4d150304",
      "riderId": "",
      "userToken": "d5kPqRu7RJaWSXcIGpI3We:APA91bGd8o2eDC09kKFxUw51Iaq2UeH8JZI5TQnj_tg089mnqy5_o-g1MMMJQ_qkzMIyCtQ9Ucws8rS_vHtgZJqZgnoNe1ZBNlVhyBFStAckirhLbo7KNwk6rhbZ1zo0OWR5QrMt5pp2",
      "otp": 6813,
      "resToken": null,
      "contactedRiders": [
          "64ef89394f8c23236f8b6c8d",
          "65e60d34131be7fbb4550742",
          "65e60d34131be7fbb4550765",
          "65e60d34131be7fbb4550768",
          "65e60d34131be7fbb455074e"
      ]
  }
}


export const fakeORderNotif = {
    "data": {
        "data": "{\"route\":\"orderChat\",\"data\":{\"title\":\"New Message on order\",\"message\":\"New Message on order\",\"chatData\":{\"_id\":\"nores\",\"createdAt\":1712828201466,\"text\":\"ororoor\",\"user\":{\"_id\":\"65b94392dc604afdbe31b238\",\"name\":\"Khaleel's Samosa\",\"type\":\"user\"}},\"type\":\"orderChat\",\"id\":\"65e46486870eb461e752f9f0\"}}"
    },
    "from": "600069724003",
    "messageId": "0:1713471724339867%80ee7559f9fd7ecd",
    "sentTime": 1713471724330,
    "ttl": 2419200
}

export const fakeIncomgMultiOrderNotif = {"data": {"data": "{\"route\":\"incomingMultiOrder\",\"data\":{\"title\":\"New Message on order\",\"message\":\"New Message on order\",\"orderData\":[{\"type\":\"ARRIVE\",\"queue\":1,\"details\":{\"name\":\"Restaurant 1\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714411339522,\"completed\":false,\"orderId\":\"abc1\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"rest1\"}},{\"type\":\"PICKUP\",\"queue\":2,\"details\":{\"name\":\"Restaurant 1\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714411339522,\"completed\":false,\"orderId\":\"abc1\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"order1\"}},{\"type\":\"DELIVER\",\"queue\":3,\"details\":{\"name\":\"customer 1\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714412239522,\"completed\":false,\"orderId\":\"abc1\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"order1\"}},{\"type\":\"ARRIVE\",\"queue\":4,\"details\":{\"name\":\"Restaurant 2\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714411339522,\"completed\":false,\"orderId\":\"abc2\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"rest2\"}},{\"type\":\"PICKUP\",\"queue\":5,\"details\":{\"name\":\"Restaurant 2\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714411339522,\"completed\":false,\"orderId\":\"abc2\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"order2\"}},{\"type\":\"DELIVER\",\"queue\":6,\"details\":{\"name\":\"customer 2\",\"address\":\"The street name, the area name, The full name\",\"location\":[79.40475114818216,13.621668971749834],\"time\":1714412239522,\"completed\":false,\"orderId\":\"abc2\",\"orderData\":\"fakeOrderDetails\",\"phoneNumber\":\"+917095676436\",\"code\":\"order2\"}}],\"type\":\"incomingMultiOrder\",\"id\":\"662fcdaf99b863c5290fd069\"}}"}, "from": "600069724003", "messageId": "0:1714410439908746%80ee7559f9fd7ecd", "sentTime": 1714410439899, "ttl": 2419200}