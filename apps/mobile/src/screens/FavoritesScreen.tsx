import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/MainNavigator';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList>;

export function FavoritesScreen() {
  const navigation = useNavigation<NavigationProp>();

  // Mock data - replace with actual favorites from API/store
  const favorites = [
    {
      id: '1',
      title: 'Boubou Traditionnel',
      category: 'Homme',
      price: 25000,
      image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=200',
    },
    {
      id: '2',
      title: 'Robe Wax Moderne',
      category: 'Femme',
      price: 35000,
      image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=200',
    },
  ];

  const renderFavorite = ({ item }: { item: typeof favorites[0] }) => (
    <TouchableOpacity
      className="flex-row px-4 py-4 border-b border-neutral-100"
      onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
    >
      <View className="w-24 h-24 bg-neutral-200 rounded-lg mr-4 overflow-hidden">
        <Image
          source={{ uri: item.image }}
          className="w-full h-full"
          resizeMode="cover"
        />
      </View>
      <View className="flex-1">
        <Text className="text-base font-medium text-neutral-800" numberOfLines={2}>
          {item.title}
        </Text>
        <Text className="text-sm text-neutral-600 mt-1">
          {item.category}
        </Text>
        <Text className="text-lg font-semibold text-neutral-800 mt-2">
          {item.price} FCFA
        </Text>
      </View>
      <TouchableOpacity className="p-2">
        <Text className="text-xl">❤️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-3 border-b border-neutral-200">
        <Text className="text-xl font-semibold text-neutral-800">
          Mes favoris
        </Text>
      </View>

      {favorites.length === 0 ? (
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-xl font-semibold text-neutral-800 mb-2">
            Aucun favori
          </Text>
          <Text className="text-neutral-600 text-center mb-6">
            Ajoutez des articles à vos favoris pour les retrouver facilement
          </Text>
          <TouchableOpacity
            className="bg-neutral-800 rounded-full px-8 py-3"
            onPress={() => navigation.navigate('HomeScreen')}
          >
            <Text className="text-white font-semibold">
              Explorer la boutique
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={favorites}
          renderItem={renderFavorite}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      )}
    </SafeAreaView>
  );
}