import React, { useState } from 'react';
import { View, StyleSheet, Image, Alert, Text, ScrollView, Keyboard, TouchableOpacity } from 'react-native';
import { Button, TextInput, RadioButton } from 'react-native-paper';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface Product {
  name: string;
  category: string;
  description: string;
  displayPrice: string;
  actualPrice: string;
  qty: string;
  images: string[];
  isTop?: boolean;
}

export default function ProductUploadScreen() {
  const [product, setProduct] = useState<Product>({
    name: '',
    category: '',
    description: '',
    displayPrice: '',
    actualPrice: '',
    qty: '',
    images: [],
  });
  const [currentImageUrl, setCurrentImageUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('fruits');

  const handleInputChange = (name: keyof Product, value: string) => {
    setProduct(prev => ({ ...prev, [name]: value }));
  };

  const addImageUrl = () => {
    Keyboard.dismiss();
    const url = currentImageUrl.trim();
    
    if (!url) {
      Alert.alert('Error', 'Please enter an image URL');
      return;
    }

    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      Alert.alert('Error', 'Image URL must start with http:// or https://');
      return;
    }

    setProduct(prev => ({
      ...prev,
      images: [...prev.images, url]
    }));
    setCurrentImageUrl('');
  };

  const removeImage = (index: number) => {
    setProduct(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = async () => {
    Keyboard.dismiss();
    
    if (!product.name || !product.description || !product.qty) {
      Alert.alert('Error', 'Please fill all required fields');
      return;
    }

    if (product.images.length === 0) {
      Alert.alert('Error', 'Please add at least one image URL');
      return;
    }

    try {
      setIsSubmitting(true);
      const token = await AsyncStorage.getItem('token');

      if (!token) {
        Alert.alert('Error', 'Please login first');
        return;
      }

      const productData = {
        name: product.name,
        category: product.category,
        description: product.description,
        displayPrice: Number(product.displayPrice),
        actualPrice: Number(product.actualPrice),
        images: product.images,
        qty: Number(product.qty.trim()),
        isTop: product.isTop // Will be undefined if not set
      };

      const response = await axios.post(
        'http://localhost:3001/api/v1/Products/upload',
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json',
          },
          timeout: 10000,
        }
      );

      if (response.status === 200 || response.status === 201) {
        Alert.alert('Success', 'Product uploaded successfully!');
        setProduct({
          name: '',
          category: '',
          description: '',
          displayPrice: '',
          actualPrice: '',
          qty: '',
          images: [],
        });
        setCurrentImageUrl('');
      } else {
        throw new Error(response.data.message || 'Upload failed');
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      Alert.alert(
        'Error',
        error.response?.data?.message || error.message || 'Failed to upload product'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  React.useEffect(() => {
    setProduct(prev => ({ ...prev, category: selectedCategory }));
  }, [selectedCategory]); 

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={[styles.container, { flexGrow: 1 }]} keyboardShouldPersistTaps="handled">
        <Text style={styles.header}>Upload New Product</Text>
        
        <TextInput
          label="Product Name *"
          mode="outlined"
          value={product.name}
          onChangeText={text => handleInputChange('name', text)}
          style={styles.input}
        />
        
        <Text style={{ marginBottom: 4, fontWeight: 'bold' }}>Product Category *</Text>
        <RadioButton.Group
          onValueChange={value => setSelectedCategory(value)}
          value={selectedCategory}
        >
          <View style={styles.radioRow}>
            <RadioButton.Item label="Fruits" value="fruits" style={styles.radioItem} labelStyle={styles.radioLabel} />
            <RadioButton.Item label="Vegetable" value="vegetable" style={styles.radioItem} labelStyle={styles.radioLabel} />
            <RadioButton.Item label="Sri Lankan Tea" value="sri lankan tea" style={styles.radioItem} labelStyle={styles.radioLabel} />
          </View>
        </RadioButton.Group>

        <TextInput
          label="Description *"
          mode="outlined"
          value={product.description}
          onChangeText={text => handleInputChange('description', text)}
          multiline
          numberOfLines={4}
          style={styles.input}
        />

        <View style={styles.priceRow}>
          <TextInput
            label="Display Price *"
            mode="outlined"
            value={product.displayPrice}
            onChangeText={text => handleInputChange('displayPrice', text)}
            style={[styles.input, styles.priceInput]}
            keyboardType="decimal-pad"
          />
          <TextInput
            label="Actual Price *"
            mode="outlined"
            value={product.actualPrice}
            onChangeText={text => handleInputChange('actualPrice', text)}
            style={[styles.input, styles.priceInput]}
            keyboardType="decimal-pad"
          />
        </View>

        <TextInput
          label="Quantity *"
          mode="outlined"
          value={product.qty}
          onChangeText={text => handleInputChange('qty', text)}
          style={styles.input}
          keyboardType="numeric"
        />

        <View style={styles.imagesSection}>
          <Text style={styles.sectionTitle}>Product Images (Enter Web URLs)</Text>
          
          <TextInput
            label="Image URL"
            mode="outlined"
            value={currentImageUrl}
            onChangeText={setCurrentImageUrl}
            style={styles.input}
            placeholder="https://example.com/image.jpg"
            keyboardType="url"
            autoCapitalize="none"
            onSubmitEditing={addImageUrl}
            right={
              <TextInput.Icon 
                icon="plus" 
                onPress={addImageUrl}
                disabled={!currentImageUrl.trim()}
              />
            }
          />

          {product.images.map((image, index) => (
            <View key={index} style={styles.imageContainer}>
              <Image 
                source={{ uri: image }} 
                style={styles.imagePreview}
                onError={() => {
                  Alert.alert('Error', `Couldn't load image from URL:\n${image}`);
                  removeImage(index);
                }}
              />
              <View style={styles.imageDetails}>
                <Text style={styles.imageUrl} numberOfLines={1} ellipsizeMode="tail">
                  {image}
                </Text>
                <Button 
                  mode="text"
                  onPress={() => removeImage(index)}
                  style={styles.removeButton}
                  textColor="#ff4444"
                  icon="delete"
                >
                  Remove
                </Button>
              </View>
            </View>
          ))}
        </View>

        {/* Top Deal Toggle Buttons */}
  <View style={styles.toggleContainer}>
  <Text style={styles.toggleLabel}>Top Deal Product</Text>
  <View style={styles.toggleButtonContainer}>
    <TouchableOpacity
      style={[
        styles.toggleButton,
        product.isTop === false && styles.toggleButtonActive,
        { borderTopRightRadius: 0, borderBottomRightRadius: 0 }
      ]}
      onPress={() => setProduct(prev => ({ ...prev, isTop: false }))}
    >
      <Text style={product.isTop === false ? styles.toggleButtonTextActive : styles.toggleButtonText}>No</Text>
    </TouchableOpacity>
    <TouchableOpacity
      style={[
        styles.toggleButton,
        product.isTop === true && styles.toggleButtonActive,
        { borderTopLeftRadius: 0, borderBottomLeftRadius: 0 }
      ]}
      onPress={() => setProduct(prev => ({ ...prev, isTop: true }))}
    >
      <Text style={product.isTop === true ? styles.toggleButtonTextActive : styles.toggleButtonText}>Yes</Text>
    </TouchableOpacity>
  </View>
</View>

        <Button 
          mode="contained"
          onPress={handleSubmit}
          style={styles.submitButton}
          loading={isSubmitting}
          disabled={isSubmitting || product.images.length === 0}
        >
          {isSubmitting ? 'Uploading...' : 'Upload Product'}
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  input: {
    marginBottom: 16,
    backgroundColor: 'white',
  },
  priceRow: {
    flexDirection: 'row',
    gap: 16,
  },
  priceInput: {
    flex: 1,
  },
  imagesSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  imageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 8,
  },
  imagePreview: {
    width: 80,
    height: 80,
    borderRadius: 4,
  },
  imageDetails: {
    flex: 1,
    marginLeft: 8,
  },
  imageUrl: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  removeButton: {
    alignSelf: 'flex-start',
  },
  submitButton: {
    marginTop: 16,
    paddingVertical: 8,
  },
  radioRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
    alignItems: 'center',
  },
  radioItem: {
    flex: 1,
    marginRight: 4,
    marginLeft: 0,
    paddingVertical: 0,
    paddingHorizontal: 0,
  },
  radioLabel: {
    fontSize: 14,
    flexWrap: 'wrap',
  },
  toggleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  toggleLabel: {
    fontSize: 16,
    marginRight: 8,
  },
  toggleButtonContainer: {
    flexDirection: 'row',
    borderRadius: 8,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#6200ee',
  },
  toggleButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    backgroundColor: 'white',
  },
  toggleButtonActive: {
    backgroundColor: '#6200ee',
  },
  toggleButtonText: {
    color: '#6200ee',
  },
  toggleButtonTextActive: {
    color: 'white',
  },
});