// Line 1-4: Same imports as Add.js, plus "Alert" for the "Are you sure?" popup
import React, {useState} from 'react';
import {View, Text, Button, TextInput, Alert, StyleSheet} from 'react-native';
import {Picker} from '@react-native-picker/picker';
import {datasource} from "./Data.js";

// Line 6-36: Same form styles, PLUS buttonRow & buttonBox to put Save and Delete side-by-side
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        marginTop: 30,
        backgroundColor: '#fff',
    },
    label: {
        fontSize: 16,
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 5,
    },
    input: {
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 5,
        padding: 8,
        marginBottom: 10,
    },
    pickerContainer: {
        borderWidth: 1,
        borderColor: 'grey',
        borderRadius: 5,
        marginBottom: 20,
    },
    // 5. Applied to the outer <View> holding BOTH buttons
    buttonRow: {
        flexDirection: 'row', // Lines up Save (left) and Delete (right) in one horizontal row
    },
    // 6. Applied to each inner <View> wrapping <Button title="Save"/> and <Button title="Delete"/>
    buttonBox: {
        margin: 10, // Adds gap around one another
        flex: 1, //Gives Save 50% width and Delete 50% width
}});

// Line 38: "route" is the sticky note sent from Home.js containing the clicked Pokemon's info
const Edit = ({navigation, route}) => {
    // Line 39-41: Fills the 3 memory boxes with the info from the sticky note right away
    const [letter, setLetter] = useState(route.params.name);
    const [number, setNumber] = useState(route.params.card);
    const [type, setType] = useState(route.params.type);

    return (
        <View style={styles.container}>
            {/* Line 45-52: Typing box pre-filled with value={letter} so you see the old name */}
            <Text style={styles.label}>Pokemon </Text>
            <TextInput
                value={letter}
                maxLength={100}
                style={styles.input}
                onChangeText={(text) => {
                    setLetter(text)
                }}
            />
            {/* Line 53-60: Typing box pre-filled with value={number} so you see the old card # */}
            <Text style={styles.label}>Card Number </Text>
            <TextInput
                value={number}
                maxLength={3}
                style={styles.input}
                onChangeText={(text) => {
                    setNumber(text)
                }}
            />
            {/* Line 61-70: Dropdown pre-selected to the Pokemon's current type */}
            <Text style={styles.label}>Type:</Text>
            <View style={styles.pickerContainer}>
                <Picker
                    selectedValue={type}
                    onValueChange={(value) => setType(value)}
                >
                    <Picker.Item label="Choose An Answer" value="Choose An Answer"/>
                    <Picker.Item label="Electric" value="Electric"/>
                    <Picker.Item label="Fire" value="Fire"/>
                </Picker>
            </View>
            {/* Line 71-106: Side-by-side Save and Delete buttons */}
            <View style={styles.buttonRow}>
                <View style={styles.buttonBox}>
                    <Button
                        title="Save"
                        onPress={() => {
                            let item = {name: letter, card: number};
                            let indexnum = 1;
                            if (type == "Electric") {
                                indexnum = 0;
                            }
                            if (type === route.params.type) {
                                datasource[indexnum].data[route.params.index] = item;
                            } else {
                                // If you did NOT change the type, replace the card in its exact same spot
                                let oldIndex = route.params.type === "Electric" ? 0 : 1;
                                datasource[oldIndex].data.splice(route.params.index, 1);
                                datasource[indexnum].data.push(item);
                            }
                            navigation.navigate('Home'); // Brings you right back to the Home page
                        }}
                    />
                </View>
                <View style={styles.buttonBox}>
                    <Button title='Delete' onPress={() => {
                        let indexnum = 1;
                        if (route.params.type === "Electric") {
                            indexnum = 0;
                        }
                        // Pops up an "Are you sure?" box before deleting
                        Alert.alert('Confirm Delete', 'Are you sure?', [
                            {
                                text: 'Yes', onPress: () => {
                                    // .splice(position, 1) cuts out 1 card at that exact spot
                                    datasource[indexnum].data.splice(route.params.index, 1);
                                    navigation.navigate('Home'); // Go back to Home
                                }
                            },
                            {text: 'No'}]); // Does nothing and closes the popup
                    }}/>
                </View>
            </View>
        </View>
    );
};

export default Edit;