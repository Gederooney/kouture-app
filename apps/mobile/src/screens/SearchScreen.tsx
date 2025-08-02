import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
import { api } from '../services/api';
import { Product } from '@kouture/shared';
import { HomeStackParamList } from '../navigation/MainNavigator';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Search'>;

export function SearchScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery] = useDebounce(searchQuery, 500);

  const { data: searchResults, isLoading } = useQuery({
    queryKey: ['search', debouncedQuery],
    queryFn: () => api.get<Product[]>(`/products?q=${debouncedQuery}`),
    enabled: debouncedQuery.length > 0,
  });

  const renderProduct = ({ item }: { item: Product }) => (
    <TouchableOpacity
      className="flex-row px-4 py-3 border-b border-neutral-100"
      onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
    >
      <View className="w-16 h-16 bg-neutral-200 rounded-lg mr-3 overflow-hidden">
        <Image
          source={{ uri: item.images[0]?.url || 'https://via.placeholder.com/64' }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-neutral-800" numberOfLines={1}>
          {item.title}
        </Text>
        <Text className="text-sm text-neutral-600" numberOfLines={1}>
          {item.categories[0]?.name || 'Catégorie'}
        </Text>
        <Text className="text-base font-semibold text-neutral-800 mt-1">
          {item.variants[0]?.prices[0]?.amount || 0} FCFA
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-3 border-b border-neutral-200">
        <View className="flex-row items-center">
          <TouchableOpacity onPress={() => navigation.goBack()} className="mr-3">
            <Text className="text-lg">←</Text>
          </TouchableOpacity>
          <View className="flex-1 bg-neutral-100 rounded-full flex-row items-center px-4 py-2">
            <View className="w-5 h-5 bg-neutral-300 rounded mr-3" />
            <TextInput
              className="flex-1 text-base"
              placeholder="Rechercher des vêtements..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              autoFocus
            />
          </View>
        </View>
      </View>

      {searchQuery.length === 0 ? (
        <View className="px-4 py-6">
          <Text className="text-lg font-semibold text-neutral-800 mb-4">
            Recherches populaires
          </Text>
          {['Boubou', 'Dashiki', 'Kaftan', 'Pagne', 'Wax'].map((term) => (
            <TouchableOpacity
              key={term}
              className="py-3"
              onPress={() => setSearchQuery(term)}
            >
              <Text className="text-base text-neutral-600">{term}</Text>
            </TouchableOpacity>
          ))}
        </View>
      ) : (
        <FlatList
          data={searchResults || []}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          ListEmptyComponent={
            <View className="px-4 py-8 items-center">
              <Text className="text-neutral-600">
                {isLoading ? 'Recherche en cours...' : 'Aucun résultat trouvé'}
              </Text>
            </View>
          }
        />
      )}
    </SafeAreaView>
  );
}