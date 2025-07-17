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
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch userId and cart on mount
  useEffect(() => {
    const fetchUserIdAndCart = async () => {
      setLoading(true);
      setError(null);

      try {
        let _id = await AsyncStorage.getItem('userId');
        if (!_id) {
          const userStr = await AsyncStorage.getItem('user');
          if (userStr) {
            const userObj = JSON.parse(userStr);
            _id = userObj._id || userObj.id || userObj.userId || null;
          }
        }

        if (!_id) {
          setError('User not logged in.');
          setLoading(false);
          return;
        }

        setUserId(_id);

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

  // Update cart quantity in backend and refresh
  const updateCartItem = async (productId: string, newQuantity: number) => {
    if (!userId) return;
    if (newQuantity < 1) return; // prevent invalid quantity

    setError(null);
    setLoading(true);

    try {
      await axios.post('http://localhost:3001/api/v1/addcart/addtocart', {
        userId,
        productId,
        quantity: newQuantity,
      });
      // Refresh cart
      const res = await axios.get(`http://localhost:3001/api/v1/addcart/getcart/${userId}`);
      setCartItems(Array.isArray(res.data.cart) ? res.data.cart : []);
    } catch {
      setError('Failed to update cart');
    } finally {
      setLoading(false);
    }
  };

  // Delete item from cart
  const deleteCartItem = async (productId: string) => {
    if (!userId) return;

    setError(null);
    setLoading(true);

    try {
      await axios.post('http://localhost:3001/api/v1/addcart/addtocart', {
        userId,
        productId,
        quantity: 0,
      });
      // Refresh cart
      const res = await axios.get(`http://localhost:3001/api/v1/addcart/getcart/${userId}`);
      setCartItems(Array.isArray(res.data.cart) ? res.data.cart : []);
    } catch {
      setError('Failed to delete item');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2e7d32" />
        <Text>Loading...</Text>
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

        // Image URL safety check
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
                    updateCartItem(product._id, item.quantity - 1);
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
                    updateCartItem(product._id, item.quantity + 1);
                  }}
                >
                  <Text style={styles.qtyBtnText}>+</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteBtn}
                  onPress={e => {
                    e.stopPropagation();
                    deleteCartItem(product._id);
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
