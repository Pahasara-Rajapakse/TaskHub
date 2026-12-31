import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ImageBackground, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function AddTaskScreen() {
  const [moduleCode, setModuleCode] = useState('');
  const [taskName, setTaskName] = useState('');

  const saveTask = async () => {
    if (!moduleCode || !taskName) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      // 1. Fetch existing tasks
      const existingTasks = await AsyncStorage.getItem('tasks');
      let tasksArray = existingTasks ? JSON.parse(existingTasks) : [];

      // 2. Add the new task
      const newTask = { id: Date.now().toString(), moduleCode, taskName };
      tasksArray.push(newTask);

      // 3. Save back to storage using JSON.stringify
      await AsyncStorage.setItem('tasks', JSON.stringify(tasksArray));

      // 4. Trigger a local notification
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "Task Saved Successfully! 📚",
          body: `Don't forget to complete your ${moduleCode}.`,
        },
        trigger: null, // trigger immediately
      });

      // 5. Navigate back to dashboard
      router.back();

    } catch (error) {
      console.error('Failed to save task', error);
    }
  };

  return (
    // Used ImageBackground instead of CSS background properties
    <ImageBackground 
      source={{ uri: 'https://img.magnific.com/free-vector/isometric-time-management-concept-illustrated_52683-55534.jpg?semt=ais_hybrid&w=740&q=80' }} 
      style={styles.background}
    >
      <View style={styles.container}>
        <Image 
                source={{ uri: 'https://static.vecteezy.com/system/resources/previews/016/921/110/non_2x/business-task-management-illustration-concept-on-white-background-vector.jpg' }} 
                style={styles.imgBanner} />
        {/* Fixed Labels to match the state variables properly */}
        <Text style={styles.label}>Task Name</Text>
        <TextInput style={styles.input} onChangeText={setModuleCode} value={moduleCode} />

        <Text style={styles.label}>Task Descripton</Text>
        <TextInput style={styles.inputDescription} onChangeText={setTaskName} value={taskName} multiline={true}
  numberOfLines={4}/>

        <TouchableOpacity style={styles.saveBtn} onPress={saveTask}>
          <Text style={styles.btnText}>Save Task</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { 
    flex: 1, 
    resizeMode: 'cover' 
  },
  container: { 
    flex: 1, 
    padding: 10, 
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.8)' 
  },
  label: { 
    fontSize: 16, 
    marginBottom: 5, 
    fontWeight: 'bold' 
  },
    input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 20, 
    borderRadius: 5,
    backgroundColor: 'white', // Ensure the input is easily visible
  },
  inputDescription: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 20, 
    borderRadius: 5,
    backgroundColor: 'white', // Ensure the input is easily visible
    height: 100, // Make the box taller
    textAlignVertical: 'top', // Critical for Android: forces text to start at the top instead of the middle
  },
  saveBtn: { 
    backgroundColor: 'green', 
    padding: 15, 
    borderRadius: 5, 
    alignItems: 'center', 
    marginTop: '20%' 
  },
  btnText: { 
    color: 'white', 
    fontWeight: 'bold', 
    fontSize: 16 
  },
imgBanner: { 
  width: '100%',
  height: 200, 
  resizeMode: 'contain',
  alignSelf: 'center',
  borderColor: '#abb8f5',
  borderWidth: 2,
  borderRadius: 10,
  marginBottom: 50,
  marginTop: -100
}
});