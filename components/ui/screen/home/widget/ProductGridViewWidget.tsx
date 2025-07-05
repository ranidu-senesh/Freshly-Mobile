import { COLORS } from '@/constants/colorpallets';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-paper';

interface ProductGridViewWidgetProps {
  product: {
    name: string;
    displayPrice: number;
    qty: number;
    images: string[];
  };
  navigation: any;
  onPress?: () => void;
}

export default function ProductGridViewWidget({ product, navigation, onPress }: ProductGridViewWidgetProps) {
  return (
    <TouchableOpacity
      onPress={onPress ? onPress : () => navigation.navigate('ProductDetails', { product })}
      style={styles.container}
    >
      <TouchableOpacity style={styles.bookmark}>
        <Icon size={20} source={'heart-outline'} color={COLORS.light} />
      </TouchableOpacity>
      <View style={styles.imageView}>
        <Image
          source={{ uri: product.images[0] || 'https://via.placeholder.com/150' }}
          style={styles.image}
          resizeMode={'contain'}
        />
      </View>
      <Text style={styles.txtproduct} numberOfLines={1}>{product.name}</Text>
      <Text style={styles.price}>LKR {product.displayPrice?.toFixed(2) ?? '0.00'}</Text>
      <Text style={styles.qty}>Qty: {product.qty}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    marginBottom: 7,
    padding: 10,
    backgroundColor: COLORS.light,
    borderRadius: 5,
    alignItems: 'center',
    elevation: 2,
  },
  bookmark: {
    width: 40,
    height: 40,
    backgroundColor: COLORS.Lgreen,
    borderRadius: 50,
    justifyContent: 'center',
    position: 'absolute',
    alignItems: 'center',
    right: 10,
    top: 10,
    zIndex: 1,
  },
  price: {
    color: COLORS.orange,
    fontWeight: 'bold',
    marginTop: 2,
  },
  image: {
    width: '100%',
    aspectRatio: 16 / 15,
    borderRadius: 8,
    backgroundColor: '#eee',
  },
  imageView: {
    backgroundColor: COLORS.light,
    padding: 3,
    width: '100%',
    alignItems: 'center',
    marginBottom: 4,
  },
  txtproduct: {
    fontWeight: 'bold',
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  
  qty: {
    textAlign: 'right',
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});