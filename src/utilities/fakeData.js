export const fakeData = {
    "data": {
      "riderOrders": [
        {
          "_id": "order123",
          "orderId": "ORD123456",
          "createdAt": "2023-08-30T10:00:00Z",
          "acceptedAt": "2023-08-30T10:05:00Z",
          "pickedAt": "2023-08-30T10:20:00Z",
          "assignedAt": "2023-08-30T09:50:00Z",
          "isPickedUp": true,
          "deliveredAt": "2023-08-30T11:10:00Z",
          "expectedTime": 40,
          "deliveryCharges": 5.0,
          "restaurant": {
            "_id": "restaurant456",
            "name": "Delicious Eats",
            "address": "123 Main Street, City",
            "location": {
              "coordinates": [12.3456, 34.5678]
            }
          },
          "deliveryAddress": {
            "location": {
              "coordinates": [23.4567, 45.6789]
            },
            "deliveryAddress": "456 Elm Street, Town",
            "label": "Home",
            "details": "Apartment 789"
          },
          "items": [
            {
              "_id": "item789",
              "title": "Burger",
              "food": "Cheeseburger",
              "description": "Juicy cheeseburger with lettuce and tomato",
              "quantity": 2,
              "variation": {
                "_id": "variation123",
                "title": "Regular",
                "price": 8.0
              },
              "addons": [{
                "_id": "addon456",
                "options": [
                  {
                    "_id": "option1",
                    "title": "Extra Cheese",
                    "price": 1.5
                  },
                  {
                    "_id": "option2",
                    "title": "Bacon",
                    "price": 2.0
                  }
                ],
                "title": "Customizations",
                "description": "Add extra cheese or bacon",
                "quantityMinimum": 0,
                "quantityMaximum": 1
              }],
              "isActive": true,
              "createdAt": "2023-08-29T15:00:00Z"
            }
          ],
          "user": {
            "_id": "user123",
            "name": "Alice Smith",
            "phone": "123-456-7890"
          },
          "paymentMethod": "Credit Card",
          "paidAmount": 13.5,
          "orderAmount": 18.5,
          "paymentStatus": "Paid",
          "orderStatus": "Delivered",
          "tipping": 2.0,
          "taxationAmount": 1.5,
          "reason": "Special request from user",
          "isRiderRinged": false,
          "preparationTime": 15,
          "rider": {
            "_id": "rider789",
            "name": "John Rider",
            "username": "riderj"
          }
        }
      ]
    }
  }


export const fakeOrderTImelineData = [
  {
    orderId : '876543254321',
    location : 'Chillies Restaurant',
    type: 'pickup',
    name: 'pickup1',
    data: {}
  },
  {
    orderId : '876543254321',
    customer : 'Arpit Chawla',
    type: 'delivery',
    name: 'delivery1',
    data: {}
  },
  {
    orderId : '876543254321',
    location : 'Andhra  Restaurant',
    type: 'pickup',
    name: 'pickup2',
    data: {}
  },
  {
    orderId : '876543254321',
    customer : 'Tanisi Bansal',
    type: 'delivery',
    data: {},
    name: 'delivery2'
  },
  
]

export const orderConstants = {
  PICKUP: "PICKUP",
  DLEIVER: "DELIVER",
  INCOMINGORDER : 'INCOMINGORDER',
  MONEYCREDITED : 'MONEYCREDITED',
  ASSIGNED: 'ASSIGNED'
}

export const fakeLiveOrder = [
  {
    type: "ARRIVE",
    queue: 1,
    details : {
      name: "Restaurant 2222",
      address : "The street name, the area name, The full name",
      location : [79.40475114818216,13.621668971749834],
      time : new Date().valueOf() + 15 * 60 * 1000,
      completed: false,
      orderId: "abc1",
      orderData: fakeOrderDetails,
      phoneNumber: "+917095676436",
      code: 'rest1'
    }
  },
  {
    type: "PICKUP",
    queue: 2,
    details : {
      name: "Restaurant 1",
      address : "The street name, the area name, The full name",
      location : [79.40475114818216,13.621668971749834],
      time : new Date().valueOf() + 15 * 60 * 1000,
      completed: false,
      orderId: "abc1",
      orderData: fakeOrderDetails,
      phoneNumber: "+917095676436",
      code: 'order1'
    }
  },
  {
    type: "DELIVER",
    queue: 3,
    details : {
      name: "customer 1",
      address : "The street name, the area name, The full name",
      location : [79.40475114818216,13.621668971749834],
      time : new Date().valueOf() + 30 * 60 * 1000,
      completed: false,
      orderId: "abc2",
      orderData: fakeOrderDetails,
      phoneNumber: "+917095676436",
      code: 'order2'
    }
  },
]


export const fakeOrderDetails = {
  "locationPin": {
      "label": "Current Location",
      "location": {
          "latitude": 13.628755,
          "longitude": 79.4191783
      }
  },
  "restaurantAddressPin": {
      "label": "Restaurant Address",
      "location": {
          "latitude": -23.4255,
          "longitude": -157.2555
      }
  },
  "deliveryAddressPin": {
      "label": "Delivery Address",
      "location": {
          "latitude": 16.5426,
          "longitude": 128.1653
      }
  },
  "GOOGLE_MAPS_KEY": "AIzaSyCzNP5qQql2a5y8lOoO-1yj1lj_tzjVImA",
  "distance": null,
  "duration": null,
  "order": {
      "_id": "59ec14a2-575b-4786-ae84-f5ca636aedbc",
      "orderId": "S2693O1n6w",
      "createdAt": "2023-09-16T08:12:45.150Z",
      "acceptedAt": "2023-05-18T11:10:28.219Z",
      "pickedAt": null,
      "assignedAt": null,
      "isPickedUp": false,
      "deliveredAt": null,
      "expectedTime": "48893.00",
      "deliveryCharges": "893.00",
      "restaurant": {
          "_id": "restaurant456",
          "name": "Hermiston Inc",
          "address": "794 Princes Street",
          "location": {
              "coordinates": [
                  -157.2555,
                  -23.4255
              ]
          }
      },
      "deliveryAddress": {
          "location": {
              "coordinates": [
                  128.1653,
                  16.5426
              ]
          },
          "deliveryAddress": "975 S Division Street",
          "label": "sopor",
          "details": "Eos curto arcesso adimpleo alo aureus venio abscido tot tepidus."
      },
      "items": [
          {
              "_id": "2d88f89e-c7a4-4ff5-8841-9875f7c78dc6",
              "title": "Practical Concrete Sausages",
              "food": "Practical Concrete Sausages",
              "description": "The Apollotech B340 is an affordable wireless mouse with reliable connectivity, 12 months battery life and modern design",
              "quantity": 8,
              "variation": {
                  "_id": "706693a8-9a12-49f4-b702-97752b08686d",
                  "title": "Gorgeous Granite Mouse",
                  "price": "722.00"
              },
              "addons": [
                  {
                      "_id": "535e8dc1-a9db-4b68-9b5d-ef6ecb8ecd0a",
                      "options": [
                          {
                              "_id": "fd812b8b-0159-494b-bfd4-644399347b92",
                              "title": "Tasty Frozen Bike",
                              "price": "785.00"
                          }
                      ],
                      "title": "Generic Steel Chicken",
                      "description": "New range of formal shirts are designed keeping you in mind. With fits and styling that will make you stand apart",
                      "quantityMinimum": 1,
                      "quantityMaximum": 7
                  }
              ],
              "isActive": true,
              "createdAt": "2023-11-01T12:06:04.709Z"
          }
      ],
      "user": {
          "_id": "user123",
          "name": "Teri Sauer",
          "phone": "713-803-2594 x844"
      },
      "paymentMethod": "deposit",
      "paidAmount": "884.00",
      "orderAmount": "393.00",
      "paymentStatus": "unpaid",
      "orderStatus": "ACCEPTED",
      "tipping": 10,
      "taxationAmount": "300.00",
      "reason": "Tabesco reprehenderit ullus.",
      "preparationTime": 48,
      "rider": {
          "_id": "rider789",
          "name": "Erika Prohaska-Harber",
          "username": "Bryce.Smith95"
      }
  },
  "orderID": "59ec14a2-575b-4786-ae84-f5ca636aedbc"
}

export const fakeChat = {
  "data": {
    "chat": [
      {
        "id": "1",
        "message": "Hello there!",
        "user": {
          "id": "101",
          "name": "John"
        },
        "createdAt": "2024-02-29T08:00:00Z"
      },
      {
        "id": "2",
        "message": "Hi John, how are you?",
        "user": {
          "id": "102",
          "name": "Alice"
        },
        "createdAt": "2024-02-29T08:05:00Z"
      },
      {
        "id": "3",
        "message": "I'm good, thanks! How about you?",
        "user": {
          "id": "101",
          "name": "John"
        },
        "createdAt": "2024-02-29T08:10:00Z"
      },
      {
        "id": "4",
        "message": "I'm doing well too, thanks for asking.",
        "user": {
          "id": "102",
          "name": "Alice"
        },
        "createdAt": "2024-02-29T08:15:00Z"
      }
    ]
  }
}
