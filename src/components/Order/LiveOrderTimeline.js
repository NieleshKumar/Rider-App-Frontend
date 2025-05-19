import React from 'react';
import {View, Text} from 'react-native';
import {Timeline} from 'react-native-just-timeline';

import data from './TimelineUtils/LiveTimelineData';
import styles from './TimelineUtils/LiveTImeLineStyle';
import { fakeLiveOrder, fakeOrderDetails } from '../../utilities/fakeData';
import colors from '../../utilities/colors';
import { getTimeLineData } from './TimelineUtils/LiveTimelineUtils';
import { scale } from '../../utilities/scaling';
import {useOrder} from './useOrder';
import { useNavigation } from '@react-navigation/native';
import { useUserContext } from '../../context/user';
import { Icon } from 'react-native-elements';
// import { Icon } from 'react-native-vector-icons/Icon';

const TimelineHeader = () => (
    <View style={styles.timelineHeadingContainer}>
      <Text style={styles.timelineHeadingTitleText}>Ongoing Orders</Text>
      <View style={styles.underline} />
    </View>
  );

const LiveOrderTimeline = () => {

  const {ongoingOrders} = useUserContext()

  const { updatingOrderStatus, setUpdatingOrderStatus, setOngoingOrders } = useOrder()
  const navigation = useNavigation()
    const {
        locationPin=null,
        restaurantAddressPin=null,
        deliveryAddressPin=null,
        GOOGLE_MAPS_KEY=null,
        distance=null,
        setDistance=null,
        duration=null,
        setDuration=null,
        order=null,
        route=null,
        // navigation=null,
        orderID=null,
      } = fakeOrderDetails
    return (

        <View style={styles.exampleContainer}>
          <View style={{position: 'absolute'}}>
          <Icon
            onPress={() => navigation.goBack()}
            name="chevron-back"
            type="ionicon"
            size={26}
            color={colors.white}
            style={{ position: 'absolute',
            backgroundColor: colors.black,
            borderRadius: 5,
            marginLeft: 15,
            marginTop: 10,
            overflow: 'hidden'}}
          />
        </View>
          <Timeline
            TimelineHeader={TimelineHeader}

            data={getTimeLineData(ongoingOrders)}
            timeContainerStyle={{display: 'none'}}
            contentContainerStyle={{
                flexBasis: '80%',
                borderWidth: scale(1),
                // backgroundColor: colors.fontMainColor
            }}
          />
        </View>
      );
}

export default LiveOrderTimeline