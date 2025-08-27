import { COLORS } from '@/constants/colorpallets';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Image as RNImage } from 'react-native';
import * as React from 'react';
import { TextInput, RadioButton } from 'react-native-paper';
import axios from "axios";
import getBaseUrl from '@/constants/baseURL';
import * as ImagePicker from 'expo-image-picker';
const logo = require('@/assets/images/images/logo.png');


export default function signupScreen({ navigation }: any) {
  const [email, setEmail] = React.useState('');
  const [displayName, setDisplayName] = React.useState('');
  const [passwordDisplayState, setPasswordDisplayState] = React.useState(false);
  const [password, setPassword] = React.useState('');
  const [selectedRole, setSelectedRole] = React.useState('customer');
  const [sellerImage, setSellerImage] = React.useState<string | null>(null);

  const pickImage = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permissionResult.granted) {
      alert('Permission to access media library is required!');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 1,
    });

    if (!result.canceled && result.assets.length > 0) {
      setSellerImage(result.assets[0].uri);
    }
  };

  const handleRegistor = async () => {
    try {
      const userRole = selectedRole.toUpperCase().replace(' ', '_');
      const roles = ['ADMIN', userRole];
      //databadse                       
      const response = await axios.post(`${getBaseUrl()}users/create-user`, {
        username: email,
        displayName,
        password,
        roles,
        isActive: false,
      });

      if (response.status === 201) {
        navigation.navigate('signupverifyEmail', {
          email,
          role: userRole,
        });
      } else {
        console.log(response.data);
      }
    } catch (e) {
      console.log("cant registor");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.logoWrapper}>
        <Image source={logo} style={styles.logo} resizeMode={'contain'} />
      </View>

      <View style={styles.inputouter}>
        <View style={styles.forGroup}></View>

        <TextInput
          label="Root Email"
          mode='outlined'
          value={email}
          onChangeText={text => setEmail(text)}
        />

        <View style={styles.forGroup}></View>

        <TextInput
          label="Password"
          mode='outlined'
          secureTextEntry={!passwordDisplayState}
          value={password}
          onChangeText={text => setPassword(text)}
          right={<TextInput.Icon
            onPress={() => setPasswordDisplayState(!passwordDisplayState)}
            size={20}
            icon={passwordDisplayState ? 'eye' : 'eye-off'}
          />}
        />

        <View style={styles.forGroup}></View>

        <TextInput
          label="Display name"
          mode='outlined'
          value={displayName}
          onChangeText={text => setDisplayName(text)}
        />

        <View style={styles.roleSelectionContainer}>
          <Text style={styles.roleTitle}>Select Your Role:</Text>

          <RadioButton.Group
            onValueChange={value => setSelectedRole(value)}
            value={selectedRole}
          >
            <View style={styles.radioButtonContainer}>
              <RadioButton value="customer" color={COLORS.red} />
              <Text style={styles.radioLabel}>Customer</Text>
            </View>

            <View style={styles.radioButtonContainer}>
              <RadioButton value="seller" color={COLORS.red} />
              <Text style={styles.radioLabel}>Seller</Text>
            </View>

            <View style={styles.radioButtonContainer}>
              <RadioButton value="bulk buyer" color={COLORS.red} />
              <Text style={styles.radioLabel}>Bulk Buyer</Text>
            </View>
          </RadioButton.Group>
        </View>

        {/* Show image picker if seller is selected */}
        {selectedRole === 'seller' && (
          <View style={styles.imagePickerContainer}>
            <Text style={styles.imagePickerLabel}>Upload your farmer certificate here</Text>

            <TouchableOpacity onPress={pickImage} style={styles.imagePickerButton}>
              <Text style={styles.imagePickerButtonText}>Choose Image</Text>
            </TouchableOpacity>

            {sellerImage && (
              <RNImage
                source={{ uri: sellerImage }}
                style={styles.previewImage}
                resizeMode="cover"
              />
            )}
          </View>
        )}

        <TouchableOpacity
          onPress={handleRegistor}
          style={styles.loginButton}
        >
          <Text style={styles.loginText}>Register</Text>
        </TouchableOpacity>

        <Text style={styles.seperateText}>OR</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('Login')}
          style={styles.emailButton}
        >
          <Text style={styles.loginText}>Already have an account?</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
  },
  logoWrapper: {
    borderWidth: 1,
    alignItems: 'center',
    marginTop: 5,
    marginBottom: 1,
    backgroundColor: COLORS.red,
    borderRadius: 10,
    padding: 10,
  },
  logo: {
    width: 140,
    height: 110,
  },
  inputouter: {
    marginTop: 30,
  },
  forGroup: {
    marginBottom: 5,
  },
  roleSelectionContainer: {
    marginTop: 20,
    marginBottom: 10,
  },
  roleTitle: {
    fontSize: 16,
    marginBottom: 10,
    color: COLORS.darkGray,
  },
  radioButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 5,
  },
  radioLabel: {
    marginLeft: 8,
    fontSize: 16,
  },
  loginButton: {
    backgroundColor: COLORS.red,
    height: 40,
    justifyContent: 'center',
    marginHorizontal: 'auto',
    width: 150,
    marginBottom: 20,
    marginTop: 20,
    borderRadius: 50,
    alignItems: 'center',
  },
  loginText: {
    color: COLORS.darkGray,
    fontSize: 18,
    fontWeight: 'bold',
  },
  seperateText: {
    textAlign: 'center',
    marginTop: 5,
  },
  emailButton: {
    backgroundColor: COLORS.red,
    height: 43,
    width: 300,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    marginHorizontal: 'auto',
    marginTop: 30,
  },
  imagePickerContainer: {
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  imagePickerLabel: {
    fontSize: 16,
    marginBottom: 10,
    color: COLORS.darkGray,
  },
  imagePickerButton: {
    backgroundColor: COLORS.red,
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 10,
  },
  imagePickerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  previewImage: {
    marginTop: 15,
    width: 200,
    height: 200,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.darkGray,
  },
});
