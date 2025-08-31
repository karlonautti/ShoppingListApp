import { useState } from 'react';
import { Button, FlatList, StyleSheet, Text, TextInput, View } from 'react-native';

export default function App() {
  const [item, setItem] = useState('');
  const [list, setList] = useState([]);

  const handleAdd = () => {
    if (item.trim() === '') return; // ei lisätä tyhjiä
    setList([...list, { key: `${list.length}`, value: item }]);
    setItem('');
  };

  const handleClear = () => {
    setList([]);
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Enter item"
        value={item}
        onChangeText={setItem}
      />

      <View style={styles.buttonContainer}>
        <Button title="Add" onPress={handleAdd} color="green" />
        <Button title="Clear" onPress={handleClear} color="red" />
      </View>

      <FlatList
        data={list}
        renderItem={({ item }) => <Text style={styles.listItem}>{item.value}</Text>}
        keyExtractor={(item) => item.key}
        ListHeaderComponent={<Text style={styles.listHeader}>Shopping List</Text>}
        ListEmptyComponent={<Text style={styles.emptyComponent}>No Data</Text>}
        ItemSeparatorComponent={() => <View style={styles.itemSeparator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 50,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  input: {
    borderColor: 'gray',
    borderWidth: 1,
    height: 40,
    width: 200,
    textAlign: 'center',
    marginBottom: 10,
    fontSize: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    gap: 10,
  },
  listHeader: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
  },
  listItem: {
    textAlign: 'center',
    fontSize: 20,
  },
  emptyComponent: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
  itemSeparator: {
    height: 1,
    backgroundColor: 'black',
    marginVertical: 5,
  },
});

