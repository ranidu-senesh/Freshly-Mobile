import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import UserProfile from './others/UserProfile';

export interface Product {
  name: string;
  category: string;
  description: string;
  displayPrice: number;
  actualPrice: number;
  qty: number;
  images: string[];
}

export default function homeBookmarkScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarks, setBookmarks] = useState<Product[]>([]);
  const [role, setRole] = useState<string | null>(null);
  const navigation = useNavigation();

  useEffect(() => {
    const loadBookmarksAndRole = async () => {
      const userStr = await AsyncStorage.getItem('user');
      if (userStr) {
        const userObj = JSON.parse(userStr);
        setRole(userObj.primaryRole || null);
      }
      const stored = await AsyncStorage.getItem('bookmarkedProducts');
      if (stored) setBookmarks(JSON.parse(stored));
    };
    loadBookmarksAndRole();
  }, []);

  const handleDelete = async (name: string) => {
    const updated = bookmarks.filter(product => product.name !== name);
    setBookmarks(updated);
    await AsyncStorage.setItem('bookmarkedProducts', JSON.stringify(updated));
  };

  const filteredBookmarks = bookmarks.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderListItem = ({ item }: { item: Product }) => (
    <TouchableOpacity
      style={styles.listItem}
      activeOpacity={0.85}
      onPress={() => {
        (navigation as any).navigate('ProductDetails', { product: item });
      }}
    >
      <Image
        source={{ uri: item.images[0] || 'https://via.placeholder.com/150' }}
        style={styles.listImage}
        resizeMode="cover"
      />
      <View style={styles.infoBox}>
        <Text style={styles.name} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.price}>LKR {item.displayPrice?.toFixed(2) ?? '0.00'}</Text>
        <Text style={styles.desc} numberOfLines={1}>{item.description}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>
      <TouchableOpacity
        style={styles.deleteBtn}
        onPress={() => handleDelete(item.name)}
      >
        <Text style={styles.deleteBtnText}>Delete</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  // If user is seller, show UserProfile instead of bookmarks
  if (role === 'seller') {
    return <UserProfile />;
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredBookmarks}
        keyExtractor={(_, idx) => idx.toString()}
        renderItem={renderListItem}
        contentContainerStyle={styles.listList}
        ListEmptyComponent={<Text style={styles.empty}>No bookmarks found.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f6f6f6',
    padding: 0,
  },
  listList: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  listItem: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginVertical: 6,
    borderRadius: 10,
    padding: 8,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#4caf50',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.10,
    shadowRadius: 2,
    minHeight: 70,
  },
  listImage: {
    width: 54,
    height: 54,
    borderRadius: 6,
    backgroundColor: '#e0e0e0',
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#66bb6a',
  },
  infoBox: {
    flex: 1,
    justifyContent: 'center',
  },
  name: {
    fontWeight: 'bold',
    fontSize: 14,
    color: '#2e7d32',
    marginBottom: 2,
  },
  price: {
    color: '#e91e63',
    fontWeight: 'bold',
    fontSize: 13,
    marginBottom: 1,
  },
  desc: {
    fontSize: 12,
    color: '#444',
    marginBottom: 1,
  },
  category: {
    fontSize: 11,
    color: '#388e3c',
    fontStyle: 'italic',
    marginTop: 1,
  },
  deleteBtn: {
    backgroundColor: '#ffdddd',
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginLeft: 8,
  },
  deleteBtnText: {
    color: '#c00',
    fontWeight: 'bold',
    fontSize: 13,
  },
  empty: {
    textAlign: 'center',
    color: '#888',
    marginTop: 40,
    fontSize: 15,
  },
});