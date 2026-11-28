// Line 1-4: Brings in React, phone UI pieces (Buttons, Text, Pictures), icons, and our card box
import React from 'react';
import {StatusBar, Button, SectionList, StyleSheet, Text, TouchableOpacity, View, Image} from 'react-native';
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import {datasource} from './Data.js';

// Line 6-36: Paints and arranges things on the Home page
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
        marginTop: 20,
        marginBottom: 20,
        // alignItems: 'center',
        // justifyContent: 'center',
    },
    opacityStyle: {
        borderWidth: 1, // Draws a black outline around each Pokemon row
        flexDirection: 'row', // Puts Name on the LEFT and Picture on the RIGHT
        justifyContent: 'space-around', // Spaces them out evenly
        alignItems: 'center', // Lines them up nicely in the middle
        backgroundColor: 'lavender', // Colors the background light purple
    },
    textStyle: {
        fontSize: 15,
        margin: 10,
        textAlign: 'left',
    },
    headerContainer: {
        flexDirection: 'row', // Puts the lightning/fire icon next to the title
        alignItems: 'center',
        justifyContent: 'center', // Centers them in the middle of the banner
        padding: 10,
    },

    headerText: {
        fontSize: 20,
        margin: 10,
        textAlign: 'center',
        fontWeight: 'bold', // Big bold section title
    }
});

// Line 38: Starts the Home screen; "{navigation}" is a remote control to switch pages
const Home = ({navigation}) => {
    // Line 39: Instructions for how to draw ONE single Pokemon row
    const renderItem = ({item, index, section}) => {
        return (
            // Line 41: Makes the whole row clickable like a button
            <TouchableOpacity style={styles.opacityStyle}
                              onPress={() =>
                              {
                                  // Line 44: Flips to the Edit page and hands it a sticky note with:
                                  // When clicked on the Pokemon card itself, it will bring you to the Edit page displaying the name, card & type (electric/fire)
                                  navigation.navigate('Edit', {index:index, type:section.title, name:item.name, card:item.card});
                              }}>
                {/* Line 46: Writes the Pokemon's name (e.g., "Pikachu") */}
                <Text style={styles.textStyle}>{item.name}</Text>
                {/* Line 47-49: Downloads and shows the Pokemon card picture using item.card */}
                <Image
                    source={{uri: 'https://dz3we2x72f7ol.cloudfront.net/expansions/151/en-us/SV3pt5_EN_' +item.card + '-2x.png'}}
                    style={{width: 200, height: 300}}/>
            </TouchableOpacity>
        );
    };

    // Line 53: Draws the whole Home screen
    return (
        // flex: 1 makes the screen stretch to fill the whole phone
        <View style={{flex: 1}}>
            <StatusBar/>
            <Text></Text>
            {/* Line 57: Blue button at the top; tapping it flips to the Add page */}
            <Button title='Add Pokemon' onPress={() => navigation.navigate('Add')}/>
            {/* Line 58-65: The smart list that reads datasource and draws every section and card */}
            <SectionList sections={datasource}
                         contentContainerStyle={{padding: 10}}
                         renderItem={renderItem}
                         // Displays the yellow "Electric" and red "Fire" banners
                         renderSectionHeader={({section: {title, bgcolor, icon_name, icon_color}}) => (
                             <View style={[styles.headerContainer, {backgroundColor: bgcolor}]}>
                                 <FontAwesome6 name={icon_name} size={24} color={icon_color}/>
                                 <Text style={styles.headerText}>{title}</Text>
                             </View>
                         )}/>

            <StatusBar style="auto"/>
        </View>
    );
};

export default Home;