import React, {useState} from 'react';
import { StyleSheet, Text, View, TextInput, Button } from 'react-native';

export default function AddTask({ addTask }) {
const [text, setText] = useState('');
const changeHandler = (val) => {
    setText(val);
}
    return (
        <View style={styles.AddTask}>
            <TextInput placeholder='Enter Task...' onChangeText={changeHandler} style={styles.input}/>
            <Button title="Add Task" onPress={() => addTask(text)}/>
        </View>
    );
}

const styles = StyleSheet.create({
    AddTask: {
        padding: 25
    },
    input: {
        paddingHorizontal: 8,
        borderBottomWidth: 1,
        borderBottomColor: '#000'
    }
});