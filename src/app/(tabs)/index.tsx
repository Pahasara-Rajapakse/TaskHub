import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { ImageBackground, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function DashboardScreen() {
  const [tasks, setTasks] = useState([]);

  // useFocusEffect runs every time the screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadTasks();
    }, [])
  );

  const loadTasks = async () => {
    try {
      const storedTasks = await AsyncStorage.getItem('tasks');
      if (storedTasks !== null) {
        setTasks(JSON.parse(storedTasks));
      } else {
        setTasks([]);
      }
    } catch (error) {
      console.error('Failed to load tasks', error);
    }
  };

  return (
    <ImageBackground 
      source={{ uri: 'https://img.magnific.com/premium-vector/graphic-1545_680433-1013.jpg?semt=ais_hybrid&w=740&q=80' }} 
      style={styles.background}
    >
    <View style={styles.container}>
      
      <Text style={styles.header}>Your Tasks</Text>
      
      <ScrollView style={styles.list}>
        {tasks.length === 0 ? (
          <Text style={styles.empty}>No tasks saved yet. Add one!</Text>
        ) : (
          tasks.map((task: any) => (
            <View key={task.id} style={styles.taskCard}>
              <Text style={styles.moduleText}>{task.moduleCode}</Text>
              <Text>{task.taskName}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <TouchableOpacity style={styles.addBtn} onPress={() => router.push('/add-task')}>
        <Text style={styles.btnText}>+ Add New Task</Text>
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
  container: { flex: 1, padding: 20, backgroundColor: 'rgba(255, 255, 255, 0.5)' },
  header: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  list: { flex: 1 },
  empty: { fontStyle: 'italic', color: 'gray', marginTop: 20 },
  taskCard: { backgroundColor: '#f9f9f9', padding: 15, marginBottom: 10, borderRadius: 8, borderWidth: 1, borderColor: '#eee' },
  moduleText: { fontWeight: 'bold', color: 'blue', marginBottom: 5 },
  addBtn: { backgroundColor: 'green', padding: 15, borderRadius: 5, alignItems: 'center', marginTop: 10 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16 }
});