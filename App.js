import React, { useState } from 'react';
import { View, Text, Button, Image, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';

import styles from './Styles'

export default function App() {
  const [image, setImage] = useState(null);
  const [prediction, setPrediction] = useState('');
  const [loading, setLoading] = useState(false);

  const pickImage = async () => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images, 
    quality: 1,
  });

  if (!result.canceled) {
    setImage(result.assets[0].uri);
    setPrediction('');
  }
};


  const uploadImage = async () => {
    if (!image) return;
    setLoading(true);
    setPrediction('');

    const formData = new FormData();
    formData.append('image', {
      uri: image,
      name: 'photo.jpeg',
      type: 'image/jpeg',
    });

    try {
      const res = await axios.post('http://127.0.0.1:5001//predict', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      setPrediction(res.data.prediction);
    } catch (error) {
      console.error(error.message);
      setPrediction('Error: Could not classify image.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cat vs Dog Classifier 🐱🐶</Text>
      <Button title="Pick an Image" onPress={pickImage} />
      {image && (
        <>
          <Image source={{ uri: image }} style={styles.image} />
          <Button title="Upload & Predict" onPress={uploadImage} />
        </>
      )}
      {loading && <ActivityIndicator size="large" color="#0000ff" />}
      {prediction && <Text style={styles.result}>{prediction}</Text>}
    </View>
  );
}


