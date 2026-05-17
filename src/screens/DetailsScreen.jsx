import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';
import { COLORS } from '../constants/theme';
import { CustomButton } from '../components/CustomButton';

export const DetailsScreen = ({ route }) => {
  const course = route.params?.course || {};

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: course.imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title}>{course.title || 'Невідомий курс'}</Text>
        <Text style={styles.price}>{course.price || 'Безкоштовно'}</Text>
        <Text style={styles.description}>{course.description || 'Опис відсутній.'}</Text>
        
        <View style={styles.buttonContainer}>
          <CustomButton 
            title="Купити зараз" 
            onPress={() => alert('Перехід до оплати')} 
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  image: { width: '100%', height: 250 },
  content: { padding: 20 },
  title: { fontSize: 24, fontWeight: 'bold', color: COLORS.textMain, marginBottom: 8 },
  price: { fontSize: 20, fontWeight: '700', color: COLORS.primary, marginBottom: 16 },
  description: { fontSize: 16, color: COLORS.textSecondary, lineHeight: 24 },
  buttonContainer: { marginTop: 30 }
});