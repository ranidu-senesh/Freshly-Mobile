import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Modal,
  Animated,
} from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

type Item = {
  name: string;
  quantity: number;
  price: number;
  discount?: number; // optional
};

export default function CashOnDelivery() {
  const route = useRoute<RouteProp<{ params: { items: Item[]; total: number } }, 'params'>>();
  const navigation = useNavigation();

  const { items, total } = route.params;

  const [street, setStreet] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [contact, setContact] = useState('');
  const [userName, setUserName] = useState('');

  // Modal state and animation
  const [successVisible, setSuccessVisible] = useState(false);
  const fadeAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const fetchUserName = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const token = await AsyncStorage.getItem('token');

        if (!storedUser || !token) return;

        const parsedUser = JSON.parse(storedUser);
        const userId = parsedUser.userId;

        const res = await axios.get(`http://localhost:3001/api/v1/users/Profile/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (res.data?.displayName) {
          setUserName(res.data.displayName);
        }
      } catch (err) {
        console.error('Error fetching username from backend:', err);
      }
    };

    fetchUserName();
  }, []);

  const showSuccessMessage = () => {
    setSuccessVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start(() => {
      // Hide modal after 2 seconds fade out
      setTimeout(() => {
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }).start(() => setSuccessVisible(false));
      }, 2000);
    });
  };

  const handleConfirm = async () => {
    if (!street || !city || !postalCode || !contact) {
      alert('Please complete all the required fields.');
      return;
    }

    const productDetails = items
      .map((item) => {
        const discountPart = item.discount ? ` - Discount: ${item.discount}%` : '';
        return `${item.name} - Price: ${item.price}${discountPart} - Qty: ${item.quantity}`;
      })
      .join(', ');

    const orderData = {
      Cname: userName,
      product: productDetails,
      Qty: items.reduce((sum, item) => sum + item.quantity, 0),
      total: total,
      StreetAddress: street,
      City: city,
      PostalCode: Number(postalCode),
      Contact: Number(contact),
      customer: userName,
      placedDate: new Date().toISOString(),
    };

    try {
      const response = await fetch('http://localhost:3001/api/v1/Orders/uploadOrder', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      });

      const result = await response.json();

      if (response.ok) {
        // Show success popup
        showSuccessMessage();

        // Clear inputs after success
        setStreet('');
        setCity('');
        setPostalCode('');
        setContact('');

        // Optional: navigate after delay if you want
        // setTimeout(() => navigation.navigate('OrderConfirmation' as never), 2300);
      } else {
        alert(result.message || 'Something went wrong while placing the order.');
      }
    } catch (error) {
      console.error('Order error:', error);
      alert('Failed to place the order. Please try again later.');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.userName}>Hello, {userName || 'Customer'}</Text>
      <Text style={styles.title}>Cash on Delivery</Text>

      <Text style={styles.sectionTitle}>Billing Address</Text>

      <TextInput
        placeholder="Street Address"
        style={styles.input}
        value={street}
        onChangeText={setStreet}
      />
      <TextInput placeholder="City" style={styles.input} value={city} onChangeText={setCity} />
      <TextInput
        placeholder="Postal Code"
        style={styles.input}
        keyboardType="numeric"
        value={postalCode}
        onChangeText={setPostalCode}
      />
      <TextInput
        placeholder="Contact Number"
        style={styles.input}
        keyboardType="phone-pad"
        value={contact}
        onChangeText={setContact}
      />

      <Text style={styles.sectionTitle}>Order Summary</Text>
      {items.map((item, index) => (
        <View key={index} style={styles.itemRow}>
          <Text style={styles.itemText}>{item.name}</Text>
          <Text style={styles.itemText}>Qty: {item.quantity}</Text>
        </View>
      ))}

      <View style={styles.totalRow}>
        <Text style={styles.totalLabel}>Total:</Text>
        <Text style={styles.totalAmount}>Rs. {total.toFixed(2)}</Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={handleConfirm}>
        <Text style={styles.buttonText}>Confirm Order</Text>
      </TouchableOpacity>

      {/* Success Modal */}
      <Modal transparent visible={successVisible} animationType="none">
        <Animated.View style={[styles.modalBackground, { opacity: fadeAnim }]}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>🎉 Order Placed Successfully!</Text>
          </View>
        </Animated.View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flexGrow: 1,
  },
  userName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#2E7D32',
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginTop: 20,
    marginBottom: 10,
    color: '#2E7D32',
  },
  input: {
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomColor: '#eee',
    borderBottomWidth: 1,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderTopColor: '#ccc',
    borderTopWidth: 1,
    marginTop: 10,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  totalAmount: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
  },
  button: {
    backgroundColor: '#2E7D32',
    padding: 14,
    borderRadius: 8,
    marginTop: 30,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(46,125,50,0.8)', // greenish translucent
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#a5d6a7',
    padding: 30,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#2e7d32',
    shadowColor: '#2e7d32',
    shadowOpacity: 0.8,
    shadowRadius: 10,
    elevation: 10,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1b5e20',
    textAlign: 'center',
  },
});
