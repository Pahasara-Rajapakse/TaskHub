import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function ProfileScreen() {
  const [studentName, setStudentName] = useState('');
  const [studentId, setStudentId] = useState('');
  const [profileImage, setProfileImage] = useState<string | null>(null);

  useEffect(() => {
    loadProfileData();
  }, []);

  const loadProfileData = async () => {
    try {
      const storedProfile = await AsyncStorage.getItem('studentProfile');
      if (storedProfile) {
        const parsedData = JSON.parse(storedProfile);
        setStudentName(parsedData.name || '');
        setStudentId(parsedData.id || '');
        setProfileImage(parsedData.imageUri || null); // Load saved image
      }
    } catch (error) {
      console.error('Failed to load profile data', error);
    }
  };

  // <-- 3. Function to pick an image from the gallery
  const pickImage = async () => {
    // Request permission (optional but good practice)
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (permissionResult.granted === false) {
      Alert.alert("Permission Required", "You've refused to allow this app to access your photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true, // Allows cropping
      aspect: [1, 1], // Forces a square crop perfect for avatars
      quality: 0.8,
    });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const saveProfileData = async () => {
    if (!studentName || !studentId) {
      Alert.alert('Error', 'Please enter both Name and Student ID.');
      return;
    }

    try {
      const profileData = {
        name: studentName,
        id: studentId,
        imageUri: profileImage // <-- Save the image URI
      };
      await AsyncStorage.setItem('studentProfile', JSON.stringify(profileData));
      Alert.alert('Success', 'Profile details saved successfully!');
    } catch (error) {
      console.error('Failed to save profile', error);
    }
  };

  const clearAllData = async () => {
    try {
      await AsyncStorage.clear();
      setStudentName('');
      setStudentId('');
      setProfileImage(null); // Clear image state
      Alert.alert('Success', 'All local data has been wiped.');
    } catch (error) {
      console.error('Failed to clear storage', error);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* <-- 4. Wrap image in a TouchableOpacity to trigger the picker */}
      <TouchableOpacity onPress={pickImage} style={styles.imageContainer}>
        <Image 
          source={{ uri: profileImage ? profileImage : 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png' }} 
          style={styles.avatar} 
        />
        <View style={styles.editBadge}>
          <Text style={styles.editBadgeText}>✎</Text>
        </View>
      </TouchableOpacity>
      
      <Text style={styles.header}>Student Profile</Text>
      
      <Text style={styles.label}>Name</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Pahasara Rajapakse"
        value={studentName}
        onChangeText={setStudentName}
      />

      <Text style={styles.label}>Student ID</Text>
      <TextInput 
        style={styles.input} 
        placeholder="CS/2020/001"
        value={studentId}
        onChangeText={setStudentId}
      />
      
      <TouchableOpacity style={styles.saveBtn} onPress={saveProfileData}>
        <Text style={styles.btnText}>Save Details</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.dangerBtn} onPress={clearAllData}>
        <Text style={styles.btnText}>Clear All Tasks</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1, 
    padding: 20, 
    alignItems: 'center', 
    justifyContent: 'center',
    backgroundColor: '#fff'
  },
  imageContainer: {
    position: 'relative',
    marginBottom: 20,
  },
  avatar: { 
    width: 120, 
    height: 120, 
    borderRadius: 60, 
    backgroundColor: '#eee' // Shows while image is loading
  },
  editBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#007BFF',
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff'
  },
  editBadgeText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },
  header: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 30 
  },
  label: {
    alignSelf: 'flex-start',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
    marginLeft: '5%',
    color: '#333'
  },
  input: {
    width: '90%',
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    backgroundColor: '#f9f9f9'
  },
  saveBtn: { 
    backgroundColor: '#007BFF', 
    padding: 15, 
    borderRadius: 8, 
    width: '90%', 
    alignItems: 'center',
    marginBottom: 15
  },
  dangerBtn: { 
    backgroundColor: 'red', 
    padding: 15, 
    borderRadius: 8, 
    width: '90%', 
    alignItems: 'center' 
  },
  btnText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16 
  }
});