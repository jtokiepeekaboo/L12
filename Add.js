// Line 1-4: Brings in React, "useState" (memory boxes), UI pieces, dropdown Picker, and our card box
import React, {useState} from 'react';
import {View, Text, Button, TextInput, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data.js";

// Line 6-29: Styles to make the typing boxes and dropdown have neat borders and spacing
    const styles = StyleSheet.create({
        // 1. Applied to the outer <View> wrapping the whole screen
        container: {
            flex: 1,
            padding: 15,
            marginTop: 30,
            backgroundColor: 'white',
        },
        // 2. Applied to the <Text> labels ("Pokemon:", "Card Number:", "Type:")
        label: {
            fontSize: 16,
            fontWeight: 'bold',
            marginTop: 10,
            marginBottom: 5,
        },
        // 3. Applied to both <TextInput> typing boxes
        input: {
            borderWidth: 1,
            borderColor: 'grey',
            padding: 8,
            marginBottom: 10,
        },
        // 4. For the Type container
        pickerContainer: {
            borderWidth: 1,
            borderColor: 'grey',
            borderRadius: 5,
            marginBottom: 20,
        }
    });

// Line 31: Starts the Add screen
const Add = ({navigation}) => {
    // Line 32-34: Three "memory boxes" (states) that remember what you type or pick
    const [letter, setLetter] = useState(''); // Remembers Pokemon name (starts blank)
    const [number, setNumber] = useState(''); // Remembers Pokemon number (starts blank)
    const [type, setType] = useState(''); // Remembers Pokemon type (starts blank)

    return (
        <View style={styles.container}>
            {/* Line 38-45: Label + Typing box for Pokemon Name */}
            <Text style={styles.label}>Pokemon: </Text>
            <TextInput
                maxLength={100}
                style={styles.input}
                onChangeText={(text) => {
                    setLetter(text) // Every time you type a letter, save it in "letter"
                }}
            />
            {/* Line 46-53: Label + Typing box for Card Number */}
            <Text style={styles.label}>Card Number: </Text>
            <TextInput
                maxLength={3}
                style={styles.input}
                onChangeText={(text) => {
                    setNumber(text) // Every time you type a number, save it in "number"
                }}
            />
            {/* Line 54-63: Label + Dropdown menu for Electric or Fire */}
            <Text style={styles.label}>Type:</Text>
            <View style={styles.pickerContainer}>
            {/*Dropdown menu*/}
            <Picker
                selectedValue={type}
                onValueChange={(value) =>
                    setType(value)} // When you pick an option, save it in "type"
            >
                {/*With 3 options under dropdown menu*/}
                <Picker.Item label="Choose An Answer" value="Choose An Answer"/>
                <Picker.Item label="Electric" value="Electric"/>
                <Picker.Item label="Fire" value="Fire"/>
            </Picker>
            </View>
            {/*Submit button after adding the Pokemon name, number & choosing the type*/}
            <Button
                title="Submit"
                onPress={() => {
                    // 1. Packs your typed name and number into a new card object
                    let item = {name: letter, card:number};
                    // 2. Assumes Fire (box #1), unless you picked Electric (box #0)
                    let indexnum = 1;
                    if (type == "Electric") {
                        indexnum = 0;
                    }
                    // 3. Drops the new card into datasource and flips back to Home!
                    // (brings you back to the home page)
                    datasource[indexnum].data.push(item);
                    navigation.navigate('Home');
                }}
            />
        </View>
    );
};

export default Add;