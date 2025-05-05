import React, { useCallback, useContext, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
// import { colors, scale } from '../../utilities';
import { EFFECTS } from '../../utilities/constants';
import { Icon, Input } from 'react-native-elements';
import { useUserContext } from '../../context/user';
import colors from '../../utilities/colors';
import { scale } from '../../utilities/scaling';
import TextDefault from '../../components/Text/TextDefault/TextDefault';
import { AuthContext } from '../../context/auth';
import { useFocusEffect } from '@react-navigation/native';
import { useEffect } from 'react';
import { getOrderChatList } from '../../utilities/commonUtilities';

const ChatList = ({navigation, route}) => {
    
    const {
        loadingProfile,
        errorProfile,
        dataProfile,
        loadingAssigned,
        errorAssigned,
        assignedOrders,
        refetchAssigned,
        networkStatusAssigned,
        dataAssigned,
        myOrdersLength,
        getChats
      } = useUserContext()

      const {userData, setUserData} = useContext(AuthContext)
    const [search, setSearch] = useState('');
    

    let allChats = getOrderChatList(assignedOrders, userData?.chats) 
    const [chats, setChats] = useState(allChats);

    const updateSearch = (search) => {
        setSearch(search);
        if(!search){
            setChats(allChats);
            return;
        }
        setChats(allChats.filter(chat => chat.name.toLowerCase().includes(search.toLowerCase())));
        
    }

    const openChat = (id, orderNumber) => {
         navigation.navigate('ChatWithCustomer',{id, orderNumber})
    }


    const markAsRead = (id) => {
        setChats(chats.map(chat => 
            chat.id === id ? { ...chat, unread: false } : chat
        ));
    };

    useEffect(() => {
        setChats(getOrderChatList(assignedOrders, userData?.chats) )
    },[userData?.chats, assignedOrders])

    useFocusEffect(
        useCallback(() => {
          
            // updateSnackbar()
           setChats(getOrderChatList(assignedOrders, userData?.chats) )
          // You can return a cleanup function here if needed
          return () => {
           
          };
        }, [])
      );


    const renderItem = ({ item }) => {

        let orderId = `${item?.orderNumber}` ?? ""
        return (
            <TouchableOpacity onPress={() => openChat(item?.id, item?.orderNumber)} style={styles.chatItem}>

                <View style={{ ...styles.borderContainer, flexDirection: 'row',alignItems: 'center' }}>

                    <TextDefault H3 >
                        {'#'}{orderId?.slice(0, orderId?.length - 4)}{' '}
                    </TextDefault>
                    <TextDefault bolder H3 style={{ backgroundColor: colors.darkgreen, padding: scale(5), borderRadius: scale(10) }}>
                        {orderId?.slice(orderId?.length - 4)}
                    </TextDefault>

                </View>
                <Text style={[styles.message, item.unread && styles.unread]}>{item?.lastMessage}</Text>
            </TouchableOpacity>
        );
    }


   
    return (
        <View style={styles.container}>
            <View style={{
                backgroundColor: colors.white,
                borderRadius: scale(10),
                paddingTop: scale(5),
            }}>
                <Input
                    placeholder="Search By Order Number"
                    onChangeText={updateSearch}
                    value={search}
                    clearButtonMode='always'
                    rightIcon={search?.length ? { type: 'font-awesome', name: 'close', onPress: () => updateSearch('') } : {}}
                />
            </View>
            <View style={{
                backgroundColor: colors.white,
                borderRadius: scale(10),
                padding: scale(5),
                marginTop: scale(5),
                alignItems: 'center',
                width: '55%',
                alignSelf: 'center',
                flexDirection: 'row',
                justifyContent: 'center'
            }}>
                <Icon name='refresh' type='ionicons'/>
                <TextDefault H5>Drag to refresh chat list</TextDefault>
                </View>
            <FlatList
                data={chats}

                refreshControl={
                    <RefreshControl refreshing={loadingProfile} onRefresh={getChats} />
                }
                keyExtractor={item => `${item?._id}`}
                renderItem={renderItem}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        marginTop: scale(35),
        backgroundColor: colors.primary,
        // paddingBottom: scale(60)
    },
    chatItem: {
        ...EFFECTS.shadow, marginVertical: 5, borderRadius: 10, padding: 10,
        backgroundColor: colors.white,
    },
    name: {
        fontSize: 20,
        fontWeight: 'bold',
    },
    message: {
        fontSize: 16,
        color: 'black',
    },
    unread: {
        fontWeight: 'bold',
    },
});

export default ChatList;
