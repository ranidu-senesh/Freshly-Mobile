import { View, StyleSheet } from 'react-native';
import { Menu } from 'react-native-paper';
import { COLORS } from '@/constants/colorpallets';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeMenuScreen({ navigation }: any) {
  const logout = async () => {
    await AsyncStorage.removeItem('token');
    await AsyncStorage.removeItem('user');
    navigation.navigate('Login');
  };
 const Ccare = async () => {
    
    navigation.navigate('Ccare');
  };

    const profile = async () => {
        navigation.navigate('Profile');
    };

  return (
    <View style={styles.container}>
      <Menu.Item leadingIcon="shopping" onPress={() => navigation.navigate('MyOrder')} title="My Orders" />
      <Menu.Item leadingIcon="cog" onPress={() => {}} title="Settings" />
      <Menu.Item leadingIcon="ticket-percent" onPress={() => {}} title="Vouchers" />
      <Menu.Item leadingIcon="bell" onPress={() => {}} title="Notifications" />
      <Menu.Item leadingIcon="account" onPress={profile} title="Profile" />
      <Menu.Item leadingIcon="headset" onPress={Ccare} title="Customer Care" />
      <Menu.Item leadingIcon="logout" onPress={logout} title="Logout" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.darkGray,
    padding: 16,
  },
});
