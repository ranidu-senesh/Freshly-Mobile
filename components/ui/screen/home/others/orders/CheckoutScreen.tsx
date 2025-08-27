import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const paymentMethods = [
  { id: 'cod', name: 'Cash on Delivery', icon: 'local-atm' },
  { id: 'card', name: 'Credit/Debit Card', icon: 'credit-card' },
  { id: 'bank', name: 'Bank Transfer', icon: 'account-balance' },
];

const CheckoutScreen = ({ navigation, route }: any) => {
  const { selectedItems = [] } = route.params || {};
  const [items, setItems] = useState(selectedItems);
  const [selectedPayment, setSelectedPayment] = useState('cod');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    const newTotal = items.reduce(
      (sum: number, item: any) => sum + item.quantity * item.displayPrice,
      0
    );
    setTotal(newTotal);
  }, [items]);

  const formatLKR = (amount: number) =>
    new Intl.NumberFormat('en-LK', {
      style: 'currency',
      currency: 'LKR',
      minimumFractionDigits: 2,
    }).format(amount);

  const updateQuantity = (index: number, delta: number) => {
    setItems((prevItems: any[]) => {
      const updated = [...prevItems];
      const newQty = updated[index].quantity + delta;
      if (newQty > 0) {
        updated[index].quantity = newQty;
      }
      return updated;
    });
  };

  const handlePlaceOrder = () => {
    if (selectedPayment === 'cod') {
      // ✅ Navigate with both items and total
      navigation.navigate('CashOnDelivery', {
        items,
        total,
      });
    } else {
      Alert.alert(
        'Payment Method Unavailable',
        'This payment option is coming soon. Please select Cash on Delivery.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <MaterialIcons name="arrow-back" size={24} color="#2E7D32" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Checkout</Text>
      </View>

      {/* Order Items */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Order Items</Text>
        {items.length === 0 ? (
          <Text style={{ color: '#888' }}>No items selected.</Text>
        ) : (
          items.map((item: any, idx: number) => (
            <View key={idx} style={styles.itemRow}>
              <View style={{ flex: 1 }}>
                <Text style={styles.itemName}>{item.name}</Text>
                <Text style={styles.itemPrice}>
                  {formatLKR(item.displayPrice)} × {item.quantity}
                </Text>
              </View>
              <View style={styles.qtySelector}>
                <TouchableOpacity onPress={() => updateQuantity(idx, -1)}>
                  <MaterialIcons name="remove-circle" size={24} color="#2E7D32" />
                </TouchableOpacity>
                <Text style={styles.qtyText}>{item.quantity}</Text>
                <TouchableOpacity onPress={() => updateQuantity(idx, 1)}>
                  <MaterialIcons name="add-circle" size={24} color="#2E7D32" />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
        <View style={styles.divider} />
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{formatLKR(total)}</Text>
        </View>
      </View>

      {/* Payment Methods */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Payment Method</Text>
        {paymentMethods.map((method) => {
          const isPending = method.id !== 'cod';
          return (
            <TouchableOpacity
              key={method.id}
              style={[
                styles.paymentMethod,
                selectedPayment === method.id && !isPending && styles.selectedPayment,
                isPending && { opacity: 0.5 } // visually fade if pending
              ]}
              disabled={isPending}
              onPress={() => !isPending && setSelectedPayment(method.id)}
            >
              <MaterialIcons
                name={method.icon as any}
                size={24}
                color={
                  selectedPayment === method.id && !isPending
                    ? '#2E7D32'
                    : isPending
                    ? '#aaa'
                    : '#888'
                }
              />
              <Text
                style={[
                  styles.paymentText,
                  selectedPayment === method.id && !isPending && {
                    color: '#2E7D32',
                    fontWeight: 'bold',
                  },
                  isPending && { color: '#aaa' }
                ]}
              >
                {method.name} {isPending && '(Coming Soon)'}
              </Text>
              {selectedPayment === method.id && !isPending && (
                <MaterialIcons name="check-circle" size={20} color="#2E7D32" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Place Order Button */}
      <TouchableOpacity
        style={[
          styles.placeOrderButton,
          items.length === 0 && styles.disabledButton,
        ]}
        disabled={items.length === 0}
        onPress={handlePlaceOrder}
      >
        <Text style={styles.placeOrderButtonText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 15,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginLeft: 15,
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#2E7D32',
    marginBottom: 15,
  },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  itemName: {
    fontSize: 16,
    color: '#555',
    marginBottom: 4,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '600',
    color: '#777',
  },
  qtySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  qtyText: {
    fontSize: 16,
    marginHorizontal: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 10,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  totalLabel: {
    fontSize: 16,
    color: '#666',
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#2E7D32',
  },
  paymentMethod: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  selectedPayment: {
    backgroundColor: '#E8F5E9',
    borderRadius: 8,
  },
  paymentText: {
    fontSize: 16,
    marginLeft: 10,
    flex: 1,
  },
  placeOrderButton: {
    backgroundColor: '#2E7D32',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 10,
  },
  disabledButton: {
    backgroundColor: '#BDBDBD',
  },
  placeOrderButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CheckoutScreen;
