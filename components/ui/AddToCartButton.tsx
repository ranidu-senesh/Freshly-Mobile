import React, { useState } from 'react';
import { TouchableOpacity, Text, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import axios from 'axios';

interface AddToCartButtonProps {
  userId: string;
  productId: string;
  quantity?: number;
}

const API_URL = 'http://localhost:3001/api/v1/addcart/addtocart';

const AddToCartButton: React.FC<AddToCartButtonProps> = ({ userId, productId, quantity = 1 }) => {
  const [loading, setLoading] = useState(false);

  const handleAddToCart = async () => {
    setLoading(true);
    try {
      await axios.post(API_URL, { userId, productId, quantity });
      Alert.alert('Success', 'Product added to cart!');
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Failed to add to cart');
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableOpacity style={styles.button} onPress={handleAddToCart} disabled={loading}>
      {loading ? (
        <ActivityIndicator color="#fff" />
      ) : (
        <Text style={styles.buttonText}>Add to Cart</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2e7d32',
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});

export default AddToCartButton;
