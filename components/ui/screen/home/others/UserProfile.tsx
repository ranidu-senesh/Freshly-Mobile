import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Image, SafeAreaView, ScrollView, Dimensions } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { LinearGradient } from 'expo-linear-gradient';
import { BarChart } from 'react-native-chart-kit';

export default function UserProfile() {
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const fetchProfile = async () => {
        try {
            const userString = await AsyncStorage.getItem('user');
            const token = await AsyncStorage.getItem('token');
            if (!userString || !token) return;

            const user = JSON.parse(userString);
            const userId = user.userId;

            const response = await axios.get(`http://localhost:3001/api/v1/users/Profile/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            });

            setProfile(response.data);
        } catch (error) {
            console.error('Profile fetch error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#4caf50" />
            </View>
        );
    }

    if (!profile) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Failed to load profile.</Text>
            </View>
        );
    }

    // Sample bar chart data (you can replace it with dynamic data later)
    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
        datasets: [
            {
                data: [8000, 6500, 9000, 7000, 7500],
            },
        ],
    };

    const chartConfig = {
        backgroundGradientFrom: '#e8f5e9',
        backgroundGradientTo: '#a5d6a7',
        color: (opacity = 1) => `rgba(46, 125, 50, ${opacity})`,
        barPercentage: 0.6,
        decimalPlaces: 0,
        style: {
            borderRadius: 16,
        },
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <LinearGradient
                colors={['#a8e063', '#56ab2f']}
                style={styles.header}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Text style={styles.headerText}>My Profile</Text>
            </LinearGradient>

            <ScrollView contentContainerStyle={styles.scrollContainer}>
                <View style={styles.card}>
                    <Image
                        source={{ uri: 'https://cdn-icons-png.flaticon.com/512/219/219970.png' }}
                        style={styles.avatar}
                    />
                    <Text style={styles.name}>{profile.displayName}</Text>
                    <Text style={styles.email}>{profile.email}</Text>
                    <View style={styles.roleBox}>
                        <Text style={styles.roleLabel}>Role:</Text>
                        <Text style={styles.role}>{profile.primaryRole}</Text>
                    </View>
                </View>

                {/* Chart Section: Only show if user is a seller */}
                {profile.primaryRole === 'seller' && (
                    <>
                        <Text style={styles.chartTitle}>Monthly Bid Activity</Text>
                        <BarChart
                            data={chartData}
                            width={Dimensions.get('window').width - 40}
                            height={250}
                            yAxisLabel="Rs. "
                            yAxisSuffix=""
                            chartConfig={chartConfig}
                            verticalLabelRotation={10}
                            style={styles.chart}
                        />
                    </>
                )}
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#f1f8e9',
    },
    header: {
        height: 130,
        justifyContent: 'flex-end',
        padding: 20,
        borderBottomLeftRadius: 20,
        borderBottomRightRadius: 20,
        elevation: 5,
    },
    headerText: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#fff',
    },
    scrollContainer: {
        alignItems: 'center',
        paddingVertical: 30,
    },
    card: {
        backgroundColor: '#fff',
        width: '85%',
        borderRadius: 20,
        paddingVertical: 30,
        paddingHorizontal: 20,
        alignItems: 'center',
        elevation: 5,
        shadowColor: '#4caf50',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.5,
    },
    avatar: {
        width: 110,
        height: 110,
        borderRadius: 55,
        borderWidth: 3,
        borderColor: '#66bb6a',
        marginBottom: 15,
    },
    name: {
        fontSize: 24,
        fontWeight: '600',
        color: '#2e7d32',
        marginBottom: 8,
    },
    email: {
        fontSize: 16,
        color: '#757575',
        marginBottom: 20,
    },
    roleBox: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 10,
    },
    roleLabel: {
        fontSize: 16,
        fontWeight: '500',
        marginRight: 5,
        color: '#4caf50',
    },
    role: {
        fontSize: 16,
        fontStyle: 'italic',
        color: '#388e3c',
    },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#fff',
    },
    errorText: {
        fontSize: 18,
        color: 'red',
    },
    chartTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#2e7d32',
        marginTop: 30,
        marginBottom: 10,
    },
    chart: {
        borderRadius: 16,
        marginBottom: 30,
    },
});
