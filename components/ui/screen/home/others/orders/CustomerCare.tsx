import { View, Text, StyleSheet, TouchableOpacity, Linking, Image } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { COLORS } from '@/constants/colorpallets'; // Make sure you have a palette file

export default function CustomerCare() {
  const handleCall = () => Linking.openURL('tel:+94112223344');
  const handleEmail = () => Linking.openURL('mailto:support@organicshop.com');
  const handleChat = () => alert('Live chat coming soon!');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>We’re Here to Help!</Text>
      <Text style={styles.subtitle}>
        Our support team is always ready to assist you with any questions or issues.
      </Text>

      <Image
        source={{
          uri: 'https://cdn.pixabay.com/photo/2022/01/27/08/03/customer-support-6971287_1280.png',
        }}
        style={styles.image}
        resizeMode="contain"
      />

      <View style={styles.options}>
        <TouchableOpacity style={styles.button} onPress={handleCall}>
          <MaterialCommunityIcons name="phone" size={24} color="#fff" />
          <Text style={styles.buttonText}>Call Us</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleEmail}>
          <MaterialCommunityIcons name="email" size={24} color="#fff" />
          <Text style={styles.buttonText}>Email Support</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={handleChat}>
          <MaterialCommunityIcons name="chat" size={24} color="#fff" />
          <Text style={styles.buttonText}>Live Chat</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor:  '#F0F9F1',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 26,
    color:  '#2E7D32',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#4B4B4B',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 10,
  },
  image: {
    width: 250,
    height: 180,
    marginBottom: 30,
    borderRadius: 20,
  },
  options: {
    width: '100%',
    alignItems: 'center',
  },
  button: {
    flexDirection: 'row',
    backgroundColor: COLORS.green || '#66BB6A',
    padding: 12,
    borderRadius: 15,
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 8,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '600',
  },
});
