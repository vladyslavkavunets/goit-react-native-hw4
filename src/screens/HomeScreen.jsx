import React from 'react';
import { ScrollView, StyleSheet, View, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';
import { SCREENS } from '../constants/screens';
import { Header } from '../components/Header';
import { SearchBar } from '../components/SearchBar';
import { CategoryList } from '../components/CategoryList';
import { CourseCard } from '../components/CourseCard';

const courseData = {
  id: '1',
  title: "Англійська для IT",
  price: "$9.99 / міс",
  description: "21-денний челендж допоможе опанувати базову технічну термінологію всього за 10 хвилин на день.",
  imageUrl: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
};

export const HomeScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Header userName="Влад Кавунець" />
      <SearchBar placeholder="Яку навичку опануємо сьогодні?" />
      
      <ScrollView contentContainerStyle={styles.scrollContainer} showsVerticalScrollIndicator={false}>
        <CategoryList />
        <View style={styles.cardContainer}>
          <TouchableOpacity 
            activeOpacity={0.9}
            onPress={() => navigation.navigate(SCREENS.DETAILS, { course: courseData })}
          >
            <CourseCard {...courseData} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background },
  scrollContainer: { paddingBottom: 20 },
  cardContainer: { paddingHorizontal: 16, marginTop: 10 }
});