import { BASE_URL } from "./ApiConstants"
import colors from "./colors"
import images from "./images"

export const MAX_TIME = 120
export const MIN_WITHDRAW_AMOUNT = 100
export const backendUrl = 'http://10.0.2.2:3000'

export const DEFAULT_USER_SIGNUP = {
    name: "",
    username:"",
    password: "",
    confirmPassword: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    licenseNo: "",
    aadharNo:"",
    aadharImage: "",
    bankingName: "",
    licenseImage: "",
    bankAccountNo: "",
    ifscCode: "",
    upiId: "",
    rcNo: "",
    rcImage: "",
    passBookImage:""
}

export const EDITABLE_DATA = {
    name: "",
    username:"",
    password: "",
    confirmPAssword: "",
    phoneNumber: "",
    addressLine1: "",
    addressLine2: "",
    city: "",
    state: "",
    licenseNo: "",
    aadharNo:"",
    aadharImage: "",
    bankingName:"",
    licenseImage: "",
    bankAccountNo: "",
    ifscCode: "",
    upiId: "",
    rcNo: "",
    rcImage: "",
    passBookImage:""
}

export const OTP_REQUIRED_FIELDS = [
    'phoneNumber',
    'bankAccountNo',
    'ifscCode',
    'bankingName'
]

export const uploadImgPlaceHolder = images.uploadImage

export const tokenValidityTime = 85 * 60 * 1000

export const orderSequence = [
    {
        title : "Arrived at",
        value: "ARRIVED",
        route: '/riderArrivedOrder',
    },
    {
        title : "Picked up",
        value: "PICKED",
        route: '/riderPickOrder',
    },
    {
        title : "Delivered",
        value: "DELIVERED",
        route: '/deliverOrder',
    },
]

export const orderStatusSequence = orderSequence?.map(({value}) => value)
export const rupeeSymbol = "₹"

export const reportIssues = [
    {label: "Rain", value: 'rain'},
    {label: "Traffic", value: 'traffic'},
    {label: "Accident", value: 'accident'},
    {label: "Issue with customer", value: 'customerIssue'},
    {label: "App related", value: 'appRelated'},
    {label: "Payment", value: "payments"},
    {label : "Account", value: "account"}
]
export const liveOrderIssues = [
    {label: "Customer Unavailable", value: 'customerUnavailable'},
    {label: "Parcel damage", value: 'parcelDamage'},
    {label: "Rain", value: 'rain'},
    {label: "Accident", value: 'accident'},
    {label: "Traffic", value: 'traffic'},
    {label: "Restaurant busy", value: 'restaurantBusy'},
    {label: "Restaurant unavailable", value: 'restaurantUnavailable'},
    {label: "Issue with customer", value: 'customerIssue'},
    {label: "App related", value: 'appRelated'},
]

export const REPORT_IMAGE_COUNT = 6

export const GET_CHAT_URL = "https://pub-5cde4534d2f7408caf448dff3ea19539.r2.dev/"
export const ORDER_CHAT_URL = "https://order-management.p-vams-kiran.workers.dev/"

export const RUSH_HOUR = "rushHour"
export const RESTAURANT_REVIEW = "restaurantReview"
export const RIDER_REVIEW = "riderReview"
export const ORDER_STATUS = "orderStatus"
export const ORDER_DELAY = "orderDelay"
export const RIDER_DELAY = "riderDelay"
export const ORDER_CANCELLED = "CANCELLED"
export const ORDER_PREPARED = "PREPARED"
export const ORDER_CHAT = 'orderChat'

export const notificationRoutes = {
    [RUSH_HOUR] : 'RushhourRestaurant',
    [RESTAURANT_REVIEW] : 'RestaurantReview',
    [RIDER_REVIEW] : 'Review',
    [ORDER_STATUS] : 'Order',
    [ORDER_CHAT]: 'ChatWithCustomer'
}

export const NOTIFICATION_CONSTANTS = {
    title : "You have a new notification"
}

export const SINGLE_ORDER = 'single'
export const MULTI_ORDER = 'incomingMultiOrder'

export const riderStatusConstansts = {
    ONLINE: 'ONLINE',
    OFFLINE: 'OFFLINE',
    AVAILABLE: 'AVAILABLE',
    ASSIGNED: 'ASSIGNED',
    DELIVERING: 'DELIVERING',
    WAITING: 'WAITING'
}
// Regular expression to match typical username constraints
export const usernameRegex = /^[a-zA-Z][a-zA-Z0-9_]{2,14}$/;

export const walletHistoryLimit = 10

export const EFFECTS= {
    shadow: {
        backgroundColor: colors.dimWhite,
        shadowColor: "#000",
            shadowOffset: {
              width: 0,
              height: 5,
            },
            shadowOpacity: 0.36,
            shadowRadius: 10,
    
            elevation: 8,
        
    }
}

export const rejectionInterval = 24 * 60 * 60 * 1000

export const rejectionLimit = 2

export const NO_RESPONSE_FINE = 5

export const NO_RESPOSE_TIME = 15

export const orderInfoUrl = `${BASE_URL}orders/orderInfo`