import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Image,
  TouchableOpacity,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { useNavigation } from '@react-navigation/native';
import type { StackNavigationProp } from '@react-navigation/stack';
import type { RootStackParamList } from '@/app/(tabs)/navigashion/stack-navigation/RootStackParamList';

const HomeCartScreen = () => {
  const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [userId, setUserId] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null); // Add role state
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserIdAndCart = async () => {
      setLoading(true);
      setError(null);

      try {
        let _id = await AsyncStorage.getItem('userId');
        let _role = null;
        if (!_id) {
          const userStr = await AsyncStorage.getItem('user');
          if (userStr) {
            const userObj = JSON.parse(userStr);
            _id = userObj._id || userObj.id || userObj.userId || null;
            _role = userObj.primaryRole || null;
          }
        } else {
          const userStr = await AsyncStorage.getItem('user');
          if (userStr) {
            const userObj = JSON.parse(userStr);
            _role = userObj.primaryRole || null;
          }
        }

        setUserId(_id);
        setRole(_role);

        if (_role === 'seller') {
          setLoading(false);
          return;
        }

        const res = await axios.get(`http://localhost:3001/api/v1/addcart/getcart/${_id}`);
        setCartItems(Array.isArray(res.data.cart) ? res.data.cart : []);
      } catch (err: any) {
        setError(err?.response?.data?.message || 'Failed to fetch cart');
        setCartItems([]);
      } finally {
        setLoading(false);
      }
    };

    fetchUserIdAndCart();
  }, []);

  // UI-only handlers for +, -, and delete
  const handleIncrease = (productId: string) => {
    setCartItems(items =>
      items.map(item =>
        item.productId._id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const handleDecrease = (productId: string) => {
    setCartItems(items =>
      items.map(item =>
        item.productId._id === productId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const handleDelete = (productId: string) => {
    setCartItems(items => items.filter(item => item.productId._id !== productId));
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text>Loading...</Text>
      </View>
    );
  }

  // Prevent sellers from accessing the cart
  if (role === 'seller') {
    return (
      <View style={styles.center}>
        <Text style={{ color: '#e91e63', fontWeight: 'bold', fontSize: 16 }}>
          Sellers cannot access the cart section.
        </Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'red' }}>{error}</Text>
      </View>
    );
  }

  if (cartItems.length === 0) {
    return (
      <View style={styles.center}>
        <Text>Your cart is empty.</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {cartItems.map(item => {
        const product = item.productId;
        if (!product) return null;

        let imageUri = '';
        if (product.images && product.images.length > 0) {
          const firstImage = product.images[0];
          imageUri =
            typeof firstImage === 'string'
              ? firstImage
              : firstImage?.url || firstImage?.uri || '';
        }

        return (
          <TouchableOpacity
            key={item._id}
            style={styles.itemBox}
            activeOpacity={0.8}
            onPress={() => navigation.navigate('ProductDetails', { product })}
          >
            {imageUri ? (
              <View style={styles.imageBox}>
                <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
              </View>
            ) : null}
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{product.name || 'Unnamed Product'}</Text>
              <Text>Price: LKR. {product.displayPrice?.toFixed(2) || '0.00'}</Text>
              <View style={styles.qtyRow}>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={e => {
                    e.stopPropagation();
                    handleDecrease(product._id);
                  }}
                  disabled={item.quantity <= 1}
                >
                  <Text style={styles.qtyBtnText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity
                  style={styles.qtyBtn}
                  onPress={e => {
                    e.stopPropagation();
                    handleIncrease(product._id);
                  }}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={e => {
                    e.stopPropagation();
                    handleDelete(product._id);
                  }}
                >
                  <Text style={styles.deleteBtnText}>Delete</Text>
                </TouchableOpacity>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 16 },
  itemBox: {
    flexDirection: 'row',
    marginBottom: 16,
    backgroundColor: '#f7f7f7',
    borderRadius: 8,
    padding: 12,
    alignItems: 'center',
  },
  imageBox: { marginRight: 12 },
  image: { width: 60, height: 60, borderRadius: 8, backgroundColor: '#eee' },
  name: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  qtyRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  qtyBtn: {
    backgroundColor: '#ddd',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginHorizontal: 4,
  },
  qtyBtnText: { fontSize: 18, fontWeight: 'bold' },
  qtyText: { fontSize: 16, marginHorizontal: 8 },
  deleteBtn: {
    marginLeft: 12,
    backgroundColor: '#ffdddd',
    borderRadius: 4,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  deleteBtnText: { color: '#c00', fontWeight: 'bold' },
});

export default HomeCartScreen;
