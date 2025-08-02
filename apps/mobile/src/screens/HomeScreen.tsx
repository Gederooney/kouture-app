import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { Product } from '@kouture/shared';
import { HomeStackParamList } from '../navigation/MainNavigator';
import { useAuthStore } from '../store/authStore';
import { useCartStore } from '../store/cartStore';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'HomeScreen'>;

export function HomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const user = useAuthStore((state) => state.user);
  const cartItemsCount = useCartStore((state) => state.getTotalItems());
  
  const [activeTab, setActiveTab] = React.useState<'home' | 'category'>('home');

  const { data: products, isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => api.get<Product[]>('/products'),
  });

  const renderProductCard = ({ item }: { item: Product }) => (
    <TouchableOpacity
      className="w-44 mr-4"
      onPress={() => navigation.navigate('ProductDetail', { productId: item.id })}
    >
      <View className="relative">
        <View className="w-44 h-44 bg-neutral-200 rounded-lg overflow-hidden">
          <Image
            source={{ uri: item.images[0]?.url || 'https://via.placeholder.com/176' }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>
        <TouchableOpacity className="absolute top-2 right-2 w-8 h-8 bg-white rounded-full items-center justify-center">
          <Text>♡</Text>
        </TouchableOpacity>
      </View>
      <Text className="mt-2 text-sm font-medium text-neutral-800" numberOfLines={1}>
        {item.title}
      </Text>
      <Text className="text-xs text-neutral-600" numberOfLines={1}>
        {item.categories[0]?.name || 'Catégorie'}
      </Text>
      <Text className="mt-1 text-base font-semibold text-neutral-800">
        {item.variants[0]?.prices[0]?.amount || 0} FCFA
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="px-4 py-3 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <View className="w-10 h-10 bg-neutral-300 rounded-full mr-3" />
          <View>
            <Text className="text-sm text-neutral-600">
              Bonjour, {user?.first_name || 'Invité'}
            </Text>
            <Text className="text-xs text-neutral-500">Faisons du shopping</Text>
          </View>
        </View>
        <View className="flex-row items-center">
          <TouchableOpacity
            className="mr-4"
            onPress={() => navigation.navigate('Search')}
          >
            <View className="w-6 h-6 bg-neutral-300 rounded" />
          </TouchableOpacity>
          <TouchableOpacity
            className="relative"
            onPress={() => navigation.navigate('Cart')}
          >
            <View className="w-6 h-6 bg-neutral-300 rounded" />
            {cartItemsCount > 0 && (
              <View className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full items-center justify-center">
                <Text className="text-xs text-white">{cartItemsCount}</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>
      </View>

      <View className="flex-row px-4 mb-4">
        <TouchableOpacity
          className="mr-8"
          onPress={() => setActiveTab('home')}
        >
          <Text
            className={`text-base font-medium ${
              activeTab === 'home' ? 'text-neutral-800' : 'text-neutral-400'
            }`}
          >
            Accueil
          </Text>
          {activeTab === 'home' && (
            <View className="h-0.5 bg-neutral-800 mt-2" />
          )}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => setActiveTab('category')}
        >
          <Text
            className={`text-base font-medium ${
              activeTab === 'category' ? 'text-neutral-800' : 'text-neutral-400'
            }`}
          >
            Catégorie
          </Text>
          {activeTab === 'category' && (
            <View className="h-0.5 bg-neutral-800 mt-2" />
          )}
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="px-4 mb-6">
          <View className="bg-neutral-100 rounded-2xl p-6 flex-row">
            <View className="flex-1">
              <Text className="text-xl font-bold text-neutral-800 mb-2">
                24% de réduction aujourd'hui
                {'\n'}sur les grosses commandes
              </Text>
              <Text className="text-sm text-neutral-600">Par Kouture Store</Text>
            </View>
            <View className="w-24 h-24 bg-neutral-300 rounded-lg" />
          </View>
          <View className="flex-row justify-center mt-4">
            <View className="w-2 h-2 bg-neutral-800 rounded-full mx-1" />
            <View className="w-2 h-2 bg-neutral-300 rounded-full mx-1" />
            <View className="w-2 h-2 bg-neutral-300 rounded-full mx-1" />
          </View>
        </View>

        <View className="mb-6">
          <View className="flex-row justify-between items-center px-4 mb-4">
            <Text className="text-lg font-semibold text-neutral-800">
              Nouveautés 🔥
            </Text>
            <TouchableOpacity>
              <Text className="text-sm text-neutral-600">Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={products || []}
            renderItem={renderProductCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            showsHorizontalScrollIndicator={false}
          />
        </View>

        <View className="mb-6">
          <View className="flex-row justify-between items-center px-4 mb-4">
            <Text className="text-lg font-semibold text-neutral-800">
              Populaires
            </Text>
            <TouchableOpacity>
              <Text className="text-sm text-neutral-600">Voir tout</Text>
            </TouchableOpacity>
          </View>
          <FlatList
            horizontal
            data={products || []}
            renderItem={renderProductCard}
            keyExtractor={(item) => item.id}
            contentContainerStyle={{ paddingHorizontal: 16 }}
            showsHorizontalScrollIndicator={false}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}