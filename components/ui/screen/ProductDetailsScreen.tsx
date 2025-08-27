import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import { Icon } from 'react-native-paper';
import { COLORS } from '@/constants/colorpallets';
import ReviewWidget from './home/widget/ReviewWidget';

import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProductDetailsScreen({ navigation, route }: any) {

  const product = route?.params?.product;
  if (!product) {
    return (
      <View style={styles.container}>
        <Text>No product data found.</Text>
        
      </View>
    );
  }

  // Support both string[] and object[] for images
  let images: string[] = [];
  if (Array.isArray(product.images)) {
    if (typeof product.images[0] === 'string') {
      images = product.images as string[];
    } else if (typeof product.images[0] === 'object' && product.images[0] !== null) {
      images = (product.images as any[]).map(img => img.url || img.uri || '');
    }
  }

  const [primaryImage, setPrimaryImage] = useState(images[0] || '');
  const [role, setRole] = useState<string | null>(null);
  const [showSellerMsg, setShowSellerMsg] = useState(false);
  const [showLoginMsg, setShowLoginMsg] = useState(false);

  // Load user role on mount
  useEffect(() => {
    const loadRole = async () => {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        try {
          const userObj = JSON.parse(userStr);
          setRole(userObj.primaryRole || null);
        } catch {}
      }
    };
    loadRole();
  }, []);

  // Add to Cart handler (calls backend, supports feedback)
  const handleAddToCart = async () => {
    if (role === 'seller') {
      setShowSellerMsg(true);
      return;
    }
    try {
      // Debug: print all AsyncStorage keys/values and userId
      const keys = await AsyncStorage.getAllKeys();
      const all = await AsyncStorage.multiGet(keys);
      console.log('All AsyncStorage keys/values:', all);
      let userId = await AsyncStorage.getItem('userId');
      if (!userId) {
        // Try to extract userId from user object if present
        const userStr = await AsyncStorage.getItem('user');
        if (userStr) {
          try {
            const userObj = JSON.parse(userStr);
            userId = userObj._id || userObj.id || userObj.userId || null;
            if (userId) {
              console.log('Recovered userId from user object:', userId);
            }
          } catch (e) {
            console.log('Failed to parse user object:', e);
          }
        }
      }
      if (!userId) {
        console.log('Error: You must be logged in to add to cart.');
        return;
      }
      await axios.post('http://localhost:3001/api/v1/addcart/addtocart', {
        userId,
        productId: product._id,
        quantity: 1,
      });
      console.log('Success: Product added to cart!');
    } catch (error: any) {
      console.log('Error:', error?.response?.data?.message || 'Failed to add to cart');
    }
  };

  // Buy Now handler
  const handleBuyNow = async () => {
    if (role === 'seller') {
      setShowSellerMsg(true);
      return;
    }
    let userId = await AsyncStorage.getItem('userId');
    if (!userId) {
      setShowLoginMsg(true);
      return;
    }
    navigation.navigate('CheckoutScreen', {
      selectedItems: [{ ...product, image: primaryImage, quantity: 1 }],
      total: product.displayPrice || product.price || 0,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {/* Product Images */}
        <View style={styles.top}>
          <View style={styles.imagebg}>
            <Image source={{ uri: primaryImage }} style={styles.image} resizeMode={'contain'} />
          </View>
          <View style={styles.productImageList}>
            {images.map((img, index) => (
              <TouchableOpacity
                onPress={() => setPrimaryImage(img)}
                key={index}
                style={{ width: 80, height: 60, borderWidth: 1, borderRadius: 5, marginHorizontal: 4 }}
              >
                <Image source={{ uri: img }} style={styles.displayimage} resizeMode={'contain'} />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Product Details */}
        <View style={styles.details}>
          <Text style={{ fontWeight: 'bold', fontSize: 20, marginTop: 5 }}>
            🌿 {product.name}
          </Text>
          <Text style={{ marginTop: 10 }}>Description: {product.description}</Text>
          <Text style={{ color: COLORS.orange, fontWeight: 'bold', fontSize: 15, marginTop: 10 }}>
            LKR. {(product.displayPrice || product.price || 0).toFixed(2)}
          </Text>
          <Text style={{ marginTop: 5 }}>Category: {product.category}</Text>
          <Text style={{ marginTop: 5 }}>Qty: {product.qty}</Text>
        </View>

        {/* Seller restriction message */}
        {role === 'seller' && showSellerMsg && (
          <View style={styles.sellerMsg}>
            <Text style={styles.sellerMsgText}>
              🚫 Sellers cannot buy products. Switch to a buyer account to purchase!
            </Text>
          </View>
        )}

        {/* Login required message */}
        {showLoginMsg && (
          <View style={styles.loginMsg}>
            <Text style={styles.loginMsgText}>
              🔒 You must be logged in to buy products.
            </Text>
          </View>
        )}

        {/* Action Buttons */}
        <View style={{ marginTop: 20, flexDirection: 'row', justifyContent: 'flex-end' }}>
         <TouchableOpacity
  style={{ ...styles.btn, backgroundColor: COLORS.orange, marginRight: 5 }}
  onPress={handleAddToCart}
>
  <Icon size={20} source={'cart'} color={COLORS.black} />
</TouchableOpacity>

          <TouchableOpacity
            style={{ ...styles.btn, backgroundColor: COLORS.green }}
            onPress={handleBuyNow}
          >
            <Text style={{ color: COLORS.light }}>Buy Now</Text>
          </TouchableOpacity>
        </View>

        {/* Reviews Tab */}
        <View style={styles.tab}>
          <TouchableOpacity style={{ width: 100 }}>
            <Text style={{ marginTop: 20 }}>Reviews</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.review}>
          <ReviewWidget />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: COLORS.light,
  },
  review: {
    marginTop: 10,
  },
  tab: {
    width: '100%',
    marginTop: 10,
  },
  details: {},
  btn: {
    width: 120,
    height: 35,
    borderRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
  },
  displayimage: {
    width: '100%',
    height: '100%',
  },
  image: {
    height: 200,
  },
  imagebg: {
    backgroundColor: COLORS.darkGray,
  },
  productImageList: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    borderBottomWidth: 1,
    marginTop: 10,
    height: 80,
  },
  top: {
    width: '100%',
  },
  sellerMsg: {
    backgroundColor: '#ffe5e5',
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff6f61',
  },
  sellerMsgText: {
    color: '#d32f2f',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
  loginMsg: {
    backgroundColor: '#e3f2fd',
    borderRadius: 10,
    padding: 12,
    marginVertical: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#1976d2',
  },
  loginMsgText: {
    color: '#1976d2',
    fontWeight: 'bold',
    fontSize: 15,
    textAlign: 'center',
  },
});
