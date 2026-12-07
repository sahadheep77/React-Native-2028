import { useState } from 'react';
import {
  Alert,
  Keyboard,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import CategoryCard from '@/components/CategoryCard';
import { categories, type Category } from '@/data/categories';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleCategoryPress = (category: Category) => {
    const message = `${category.name} browsing opens in Assignment 3.`;
    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      window.alert(`${category.name}\n\n${message}`);
      return;
    }
    Alert.alert(category.name, message);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.topRow}>
          <View style={styles.brandContainer}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.badge}>
            <Text style={styles.badgeText}>🎓</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationTitle}>Main Campus • North Quad</Text>
            <Text style={styles.locationSubtitle}>
              Student Commons & Hostel Pickup
            </Text>
          </View>
        </View>
      </View>

      {/* Controlled Search Area */}
      <View style={styles.searchSection}>
        <View style={styles.searchContainer}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="Search notebooks, snacks, study gear, bottles..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            accessibilityLabel="Search campus essentials"
            onSubmitEditing={() => Keyboard.dismiss()}
          />
          {searchQuery.length > 0 && (
            <Pressable
              onPress={clearSearch}
              style={styles.clearButton}
              accessibilityRole="button"
              accessibilityLabel="Clear search">
              <Text style={styles.clearText}>✕</Text>
            </Pressable>
          )}
        </View>

        {searchQuery.trim().length > 0 && (
          <Text style={styles.searchPreview}>Searching for: {searchQuery}</Text>
        )}
      </View>

      {/* Scrollable Categories */}
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled">
        <View style={styles.categorySection}>
          <Text style={styles.sectionTitle}>Shop by Category</Text>
          <Text style={styles.sectionIntro}>
            Browse campus essentials picked for student life — from stationery
            and study gear to snacks, insulated bottles, and room basics.
          </Text>

          <View style={styles.categoryGrid}>
            {categories.map((category) => (
              <View key={category.id} style={styles.categoryWrapper}>
                <CategoryCard
                  category={category}
                  onPress={handleCategoryPress}
                />
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },

  header: {
    backgroundColor: '#0F3D3E',
    marginHorizontal: 16,
    marginTop: 8,
    paddingHorizontal: 18,
    paddingVertical: 18,
    borderRadius: 18,
  },

  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  brandContainer: {
    flex: 1,
    paddingRight: 12,
  },

  appName: {
    fontSize: 24,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  tagline: {
    fontSize: 14,
    fontWeight: '500',
    color: '#CCFBF1',
    marginTop: 4,
  },

  badge: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#134E4A',
    justifyContent: 'center',
    alignItems: 'center',
  },

  badgeText: {
    fontSize: 22,
  },

  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 16,
  },

  locationIcon: {
    fontSize: 18,
    marginRight: 10,
  },

  locationDetails: {
    flex: 1,
  },

  locationTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
  },

  locationSubtitle: {
    fontSize: 12,
    color: '#CCFBF1',
    marginTop: 2,
  },

  searchSection: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 6,
  },

  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 14,
    height: 48,
  },

  searchIcon: {
    fontSize: 16,
    marginRight: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
    paddingVertical: 0,
  },

  clearButton: {
    padding: 6,
    marginLeft: 6,
  },

  clearText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#64748B',
  },

  searchPreview: {
    fontSize: 13,
    color: '#0F3D3E',
    fontWeight: '500',
    marginTop: 8,
    marginLeft: 4,
  },

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 90,
  },

  categorySection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 16,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },

  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: '#475569',
    marginTop: 8,
    marginBottom: 16,
  },

  categoryGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
    rowGap: 12,
  },

  categoryWrapper: {
    width: '50%',
    paddingHorizontal: 6,
  },
});
