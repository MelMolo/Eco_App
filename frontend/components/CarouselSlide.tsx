import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

// Mapping des noms d’images vers leurs fichiers locaux
const imageMap: { [key: string]: any } = {
  'slide1.jpeg': require('../assets/images/slide1.jpeg'),
  'reuse.jpeg': require('../assets/images/reuse.jpeg'),
  'ewaste.jpeg': require('../assets/images/ewaste.jpeg'),
};

type Props = {
  subtitle: string;
  images: string[];
};

export default function CarouselSlide({ subtitle, images }: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        {images.map((img, index) => (
          <Image
            key={index}
            source={imageMap[img]}
            style={styles.image}
            resizeMode="cover"
          />
        ))}
      </View>

      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 70,
  },
  imageContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 80,
  },
  image: {
    width: 200,
    height: 200,
    margin: 0,
    borderRadius: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#000',
    fontFamily: 'Nunito-Italic-VariableFont_wght'
  },
});