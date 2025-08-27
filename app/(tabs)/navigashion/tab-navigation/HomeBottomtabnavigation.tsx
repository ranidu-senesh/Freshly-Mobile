import React, { useEffect, useState } from 'react';
import { Image, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import homeBookmarkScreen from "@/components/ui/screen/home/homeBookmarkScreen";
import homeCartScreen from "@/components/ui/screen/home/homeCartScreen";
import homeMenuScreen from "@/components/ui/screen/home/homeMenuScreen";
import homeProductScreen from "@/components/ui/screen/home/homeProductScreen";
import homeScreen from "@/components/ui/screen/home/homeScreen";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "@/constants/colorpallets";
import { Text } from '@react-navigation/elements';
const logo = { uri: 'https://cdn-icons-png.flaticon.com/512/219/219970.png' };

const Tab = createBottomTabNavigator();



export default function HomeBottomTabNavigation({navigation}:any) {
    const [role, setRole] = useState<string | null>(null);

    useEffect(() => {
        const fetchRole = async () => {
            const userString = await AsyncStorage.getItem('user');
            if (userString) {
                const user = JSON.parse(userString);
                setRole(user.primaryRole);
            }
        };
        fetchRole();
    }, []);

    return (
        <Tab.Navigator
            initialRouteName="Home"
            screenOptions={({ route }) => ({
                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;

                    if (route.name === 'Menu') iconName = focused ? 'menu' : 'menu-outline';
                    else if (route.name === 'Cart') iconName = focused ? 'cart' : 'cart-outline';
                    else if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
                    else if (route.name === 'Bookmarks') {
                        iconName = role === 'seller'
                            ? (focused ? 'person' : 'person-outline') // Account icon for sellers
                            : (focused ? 'heart' : 'heart-outline');   // Heart icon for others
                    }
                    else if (route.name === 'Products') iconName = focused ? 'grid' : 'grid-outline';
                   // else if (route.name === 'SellerHub') iconName = focused ? 'star' : 'star-outline';
                   // else iconName = 'ellipse'; // Default icon

                    return <Ionicons name={iconName} size={20} color={color} />;
                },
                tabBarActiveTintColor: COLORS.red,
                tabBarInactiveTintColor: COLORS.darkGray
            })}
        >
            <Tab.Screen name="Menu" component={homeMenuScreen} />
            <Tab.Screen name="Cart" component={homeCartScreen} />
            <Tab.Screen name="Home" component={homeScreen}
                options={{
                    headerLeft: () => (
                        <Image source={logo} resizeMode={'contain'}
                            style={{ width: 90, height: 63, marginLeft: 10 }}
                        />
                    ),
                    headerTitle: '',
                    headerRight: () => (
                        <TouchableOpacity onPress={() => navigation.navigate('Login')}
                            style={{
                                marginRight: 10,
                                width: 120,
                                backgroundColor: COLORS.red,
                                borderRadius: 3,
                                height: 35,
                                alignItems: 'center',
                                justifyContent: 'center'
                            }}>
                            <Text> admin console</Text>
                        </TouchableOpacity>
                    )
                }}
            />
            {/* Only show Bookmarks tab if role is not 'seller' */}
            {role !== 'seller' && (
                <Tab.Screen name="Bookmarks" component={homeBookmarkScreen} />
            )}
            {/* Show Seller Hub tab if role is 'seller' */}
            {role === 'seller' && (
                <Tab.Screen
                    name="SellerHub"
                    component={() => (
                        <Image
                            source={{ uri: 'https://cdn-icons-png.flaticon.com/512/616/616494.png' }}
                            style={{ width: '100%', height: '100%', resizeMode: 'contain', backgroundColor: '#fff' }}
                        />
                    )}
                    options={{
                        tabBarLabel: 'Seller Hub',
                        headerTitle: 'Welcome Seller!',
                        tabBarIcon: ({ color, size }) => (
                            <Ionicons name="star" size={size} color={color} />
                        ),
                    }}
                />
            )}
            <Tab.Screen name="Products" component={homeProductScreen} />
        </Tab.Navigator>
    );
}