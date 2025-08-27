import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

interface Order {
    _id: string;
    product: string;
    Qty: number;
    total: number;
    StreetAddress: string;
    City: string;
    PostalCode: number;
    Contact: number;
    customer?: string;
    Cname?: string;
    placedDate: string;
    cancelled?: boolean; // Add this flag
}

export default function MyOrderScreen() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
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

    useEffect(() => {
        if (role === 'seller') {
            fetchOrders();
        }
    }, [role]);

    const fetchOrders = async () => {
        try {
            const response = await axios.get('http://localhost:3001/api/v1/Orders/orders');
            setOrders(response.data.orders); // <-- Fix here
        } catch (error) {
            // Handle error
        } finally {
            setLoading(false);
        }
    };

    const handleDone = (orderId: string) => {
        setOrders(prev => prev.filter(order => order._id !== orderId));
    };

    const handleCancel = (orderId: string) => {
        setOrders(prev =>
            prev.map(order =>
                order._id === orderId ? { ...order, cancelled: true } : order
            )
        );
    };

    if (role !== 'seller') {
        return (
            <View style={styles.container}>
                <Text style={styles.notSeller}>Orders are only visible to sellers.</Text>
            </View>
        );
    }

    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" color="#388e3c" />
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Customer Orders</Text>
            <ScrollView>
                <FlatList
                    data={orders}
                    keyExtractor={item => item._id}
                    contentContainerStyle={styles.list}
                    renderItem={({ item }) => (
                        <View style={[
                            styles.card,
                            item.cancelled && { opacity: 0.4 }
                        ]}>
                            <Text style={styles.product}>{item.product}</Text>
                            <View style={styles.row}>
                                <Text style={styles.detail}>Qty: {item.Qty}</Text>
                                <Text style={styles.detail}>Total: LKR {item.total}</Text>
                            </View>
                            <Text style={styles.detail}>Customer: {item.customer || item.Cname || '-'}</Text>
                            <Text style={styles.detail}>Address: {item.StreetAddress}, {item.City}, {item.PostalCode}</Text>
                            <Text style={styles.detail}>Contact: {item.Contact}</Text>
                            <Text style={styles.detail}>Placed: {new Date(item.placedDate).toLocaleString()}</Text>
                            <View style={styles.buttonRow}>
                                {!item.cancelled && (
                                    <TouchableOpacity
                                        style={[styles.button, styles.done]}
                                        onPress={() => handleDone(item._id)}
                                    >
                                        <Text style={styles.buttonText}>Done</Text>
                                    </TouchableOpacity>
                                )}
                                {!item.cancelled && (
                                    <TouchableOpacity
                                        style={[styles.button, styles.cancel]}
                                        onPress={() => handleCancel(item._id)}
                                    >
                                        <Text style={styles.buttonText}>Cancel</Text>
                                    </TouchableOpacity>
                                )}
                            </View>
                        </View>
                    )}
                    ListEmptyComponent={<Text style={styles.empty}>No orders found.</Text>}
                    scrollEnabled={false} // Prevent FlatList from scrolling
                />
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f1f8e9',
        padding: 0,
    },
    header: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#388e3c',
        marginTop: 18,
        marginBottom: 6,
        alignSelf: 'center',
        letterSpacing: 0.5,
    },
    list: {
        paddingHorizontal: 8,
        paddingBottom: 24,
    },
    card: {
        backgroundColor: '#fff',
        borderRadius: 14,
        padding: 12,
        marginVertical: 7,
        elevation: 3,
        shadowColor: '#4caf50',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.12,
        shadowRadius: 3,
    },
    product: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#2e7d32',
        marginBottom: 2,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 2,
    },
    detail: {
        fontSize: 13,
        color: '#444',
        marginBottom: 1,
    },
    buttonRow: {
        flexDirection: 'row',
        justifyContent: 'flex-end',
        marginTop: 8,
    },
    button: {
        paddingVertical: 5,
        paddingHorizontal: 16,
        borderRadius: 7,
        marginLeft: 8,
    },
    done: {
        backgroundColor: '#4caf50',
    },
    cancel: {
        backgroundColor: '#e91e63',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 13,
    },
    empty: {
        textAlign: 'center',
        color: '#888',
        marginTop: 40,
        fontSize: 15,
    },
    notSeller: {
        fontSize: 16,
        color: '#e91e63',
        textAlign: 'center',
        marginTop: 40,
    },
});