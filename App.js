import React, {useState} from 'react';
import {View, Text, Image, TextInput, Button, Alert} from 'react-native';
import {Picker} from '@react-native-picker/picker';


const MyApp = ()=> {
const [pw, setPw] = useState('');
//Add useStates for name and type
const [name, setName] = useState('');
const [type, setType] = useState('');
  return (
      <View>
        <Image source={require("./img/kingfisher.jpg")} style={{width:500, height:400}}/>
        <Text>User Type:</Text>
        <Picker onValueChange={(value) => setType(value)}>
          <Picker.Item label='Admin' value='Admin'/>
          <Picker.Item label='Guest' value='Guest'/>
        </Picker>
	<Text>User Name:</Text>
        <TextInput style={{borderWidth: 1}} onChangeText={(text) => setName(text)} />
        <Text>Password:</Text>
        <TextInput style={{borderWidth: 1}} onChangeText={(text) => setPw(text)}/>
	  <Button title='LOG IN' onPress={()=> {
            const correctPassword = '123';
            let mymessage = 'Error! Wrong Password!';
            if (pw == correctPassword) {
              mymessage = 'Welcome ' + type + ' ' + name;
            }
            Alert.alert(mymessage);
          }
       }/>
       <Text>NAME: DEREK LEE</Text>
      </View>
  );
};

export default MyApp;