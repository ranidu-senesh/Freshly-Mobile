import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Image, Text, TouchableOpacity, ActivityIndicator } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';

interface Product {
  _id: string;
  name: string;
  category: string;
  description: string;
  displayPrice: number;
  actualPrice: number;
  qty: number;
  images: string[];
  isTop: boolean;
}

export default function TopDealsScreen() {
  const navigation = useNavigation();
  const [topProducts, setTopProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTopProducts = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/v1/Products/display', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 10000,
      });
      // Filter only products where isTop is true
      const filteredProducts = response.data.products.filter((product: Product) => product.isTop === true);
      setTopProducts(filteredProducts);
    } catch (error) {
      console.error('Error fetching top products:', error);
      setTopProducts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopProducts();
  }, []);

  const renderItem = ({ item }: { item: Product }) => {
    let images: string[] = [];
    if (Array.isArray(item.images)) {
      if (typeof item.images[0] === 'string') {
        images = item.images as string[];
      } else if (typeof item.images[0] === 'object' && item.images[0] !== null) {
        images = (item.images as any[]).map(img => img.url || img.uri || '');
      }
    }
    
    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => {
          (navigation as any).navigate('ProductDetails', { product: item });
        }}
      >
        <Image
          source={{ uri: images[0] || 'https://via.placeholder.com/150' }}
          style={styles.image}
          resizeMode="cover"
        />
        <View style={styles.productInfo}>
          <Text style={styles.name}>{item.name}</Text>
          <View style={styles.priceContainer}>
            <Text style={styles.currentPrice}>LKR {item.displayPrice?.toFixed(2)}</Text>
            {item.actualPrice && (
              <Text style={styles.originalPrice}>LKR {item.actualPrice.toFixed(2)}</Text>
            )}
          </View>
          <Text style={styles.qty}>Available: {item.qty}</Text>
          <Text style={styles.category}>Category: {item.category}</Text>
          <View style={styles.topBadge}>
            <Text style={styles.topBadgeText}>TOP DEAL</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <FlatList
        data={topProducts}
        keyExtractor={(item) => item._id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No top deals available</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 12,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginBottom: 12,
    borderRadius: 10,
    overflow: 'hidden',
    elevation: 2,
  },
  image: {
    width: 120,
    height: 120,
  },
  productInfo: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  currentPrice: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 14,
    color: '#888',
    textDecorationLine: 'line-through',
  },
  qty: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  topBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#ff5722',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  topBadgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 40,
  },
  emptyText: {
    color: '#888',
    fontSize: 16,
  },
});