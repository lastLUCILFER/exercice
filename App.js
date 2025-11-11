import React, { useState } from 'react';
import { View, Text, FlatList, Button, TextInput, StyleSheet } from 'react-native';

export default function App() {
  const [names, setNames] = useState(['Alice', 'Bob', 'Charlie']);
  const [newName, setNewName] = useState(''); 

  const addName = () => {
    if (newName.trim() === '') return;
    setNames([...names, newName]); 
    setNewName('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des noms :</Text>
      <FlatList
        data={names}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <Text style={styles.name}>{item}</Text>}
      />
      <TextInput
        style={styles.input}
        placeholder="Entrez un nom"
        value={newName}
        onChangeText={setNewName}
      />
      <Button title="Ajouter un nom" onPress={addName} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    marginVertical: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
  },
});
