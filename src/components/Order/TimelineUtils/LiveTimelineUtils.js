import { View } from "react-native"
import TextDefault from "../../Text/TextDefault/TextDefault"
import colors from "../../../utilities/colors"
import { scale } from "../../../utilities/scaling"

export const getTimeLineData = (data = []) => {
    const timeLineData = data?.map((item,index) =>{
      const completed = item?.details?.completed
      const orderId = `${item?.details?.orderData?.orderId}`
        return   {
            title: ({styles}) => (
                <View style={{
                    marginHorizontal: scale(10),
                  }}> 
                    
                    <TextDefault H4 bolder textColor={colors.fontMainColor} style={{marginBottom: scale(10)}}>
                      {item?.type} {item?.index}
                    </TextDefault>
                    <View style={{...styles.borderContainer, ...styles.cardContainer,marginBottom: scale(10), flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                  <TextDefault bolder H5 >
                    Order : 
                  </TextDefault>
                  <TextDefault H5 >
                  {' '}{orderId?.slice(0,orderId?.length - 4)}{' '}
                  </TextDefault>
                  <TextDefault bolder H4  style={{backgroundColor: colors.darkgreen, padding: scale(5), borderRadius: scale(10)}}>
                   {orderId?.slice(orderId?.length - 4)}
                  </TextDefault>
                </View>
                <TextDefault H5 bold textColor={colors.fontMainColor} >
                  Pickup : {item?.details?.name}
                </TextDefault>
                  </View>
            ),
            icon: {
              content: completed ? 'check' :  'circle',
              style: {
                width: scale(30),
                height: scale(30),
                backgroundColor: completed ? colors.primary : '#d2584b',
                color: '#FFF',
                borderColor: '#FFF',
                fontSize: scale(16),
                paddingTop: scale(6),
                borderRadius: scale(18),
                alignItems: 'center',
                justifyContent: 'center'
              },
            },
          }
    })

    return timeLineData
}