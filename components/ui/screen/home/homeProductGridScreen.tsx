import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Image, Text, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation, useRoute } from '@react-navigation/native';
import { RadioButton } from 'react-native-paper';

interface Product {
  name: string;
  category: string;
  description: string;
  displayPrice: number;
  actualPrice: number;
  qty: number;
  images: string[];
}

export default function HomeProductGridScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('fruits');

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/v1/Products/display', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        timeout: 10000,
      });
      setProducts(response.data.products || []);
    } catch (error) {
      setProducts([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Set selectedCategory from navigation param on mount
  useEffect(() => {
    if (route && route.params && (route.params as any).selectedCategory) {
      setSelectedCategory((route.params as any).selectedCategory);
    }
  }, [route && route.params]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchProducts();
  };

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
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.price}>LKR {item.displayPrice?.toFixed(2) ?? '0.00'}</Text>
        <Text style={styles.qty}>Qty: {item.qty}</Text>
        <Text style={styles.desc} numberOfLines={2}>{item.description}</Text>
        <Text style={styles.desc} numberOfLines={1}>Category: {item.category}</Text>
      </TouchableOpacity>
    );
  };

  // Filter products by selected category
  const filteredProducts = products.filter(
    (product) => product.category?.toLowerCase() === selectedCategory
  );

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#6200ee" />
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      {/* Category Selector */}
      <View style={{ padding: 12, backgroundColor: '#fff' }}>
        <Text style={{ fontWeight: 'bold', marginBottom: 4 }}>Select Category</Text>
        <RadioButton.Group
          onValueChange={value => setSelectedCategory(value)}
          value={selectedCategory}
        >
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <RadioButton.Item label="Fruits" value="fruits" style={{ flex: 1 }} labelStyle={{ fontSize: 14 }} />
            <RadioButton.Item label="Vegetable" value="vegetable" style={{ flex: 1 }} labelStyle={{ fontSize: 14 }} />
            <RadioButton.Item label="Sri Lankan Tea" value="sri lankan tea" style={{ flex: 1 }} labelStyle={{ fontSize: 14 }} />
          </View>
        </RadioButton.Group>
      </View>
      <FlatList
        data={filteredProducts}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={renderItem}
        numColumns={2}
        contentContainerStyle={styles.list}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
        ListEmptyComponent={<Text style={styles.empty}>No products found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  list: {
    padding: 12,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    margin: 8,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    elevation: 2,
    minWidth: 160,
    maxWidth: '48%',
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 8,
    marginBottom: 8,
    backgroundColor: '#eee',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4,
    textAlign: 'center',
  },
  price: {
    color: '#6200ee',
    fontWeight: 'bold',
    marginBottom: 2,
  },
  qty: {
    fontSize: 12,
    color: '#888',
    marginBottom: 2,
  },
  desc: {
    fontSize: 12,
    color: '#444',
    textAlign: 'center',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
  },
});
