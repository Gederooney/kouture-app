import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import { Product } from '@kouture/shared';
import { HomeStackParamList } from '../navigation/MainNavigator';
import { useCartStore } from '../store/cartStore';

type RouteProps = RouteProp<HomeStackParamList, 'ProductDetail'>;
type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'ProductDetail'>;

export function ProductDetailScreen() {
  const route = useRoute<RouteProps>();
  const navigation = useNavigation<NavigationProp>();
  const { productId } = route.params;
  
  const addItem = useCartStore((state) => state.addItem);
  const [selectedColor, setSelectedColor] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => api.get<Product>(`/products/${productId}`),
  });

  const handleAddToCart = () => {
    if (!product) return;
    
    const variant = product.variants[0];
    const price = variant.prices[0];
    
    addItem({
      id: `${product.id}-${Date.now()}`,
      variant_id: variant.id,
      product_id: product.id,
      title: product.title,
      description: product.description,
      thumbnail: product.images[0]?.url,
      quantity,
      unit_price: price.amount,
      total: price.amount * quantity,
    });
    
    Alert.alert('Succès', 'Produit ajouté au panier', [
      { text: 'Continuer', style: 'cancel' },
      { text: 'Voir le panier', onPress: () => navigation.navigate('Cart') },
    ]);
  };

  if (isLoading || !product) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text>Chargement...</Text>
      </SafeAreaView>
    );
  }

  const colors = ['#8B4513', '#000000', '#4682B4', '#00FF00'];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-3">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-lg">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold">Détail Produit</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <View className="w-6 h-6 bg-neutral-300 rounded" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        <View className="h-96 bg-neutral-100">
          <Image
            source={{ uri: product.images[0]?.url || 'https://via.placeholder.com/400' }}
            className="w-full h-full"
            resizeMode="cover"
          />
        </View>

        <View className="px-4 py-6">
          <View className="flex-row items-center justify-between mb-4">
            <View>
              <Text className="text-2xl font-bold text-neutral-800">
                {product.title}
              </Text>
              <View className="flex-row items-center mt-1">
                <Text className="text-yellow-500">★</Text>
                <Text className="text-sm text-neutral-600 ml-1">
                  4.8 (320 Avis)
                </Text>
              </View>
            </View>
            <View className="flex-row items-center">
              <TouchableOpacity
                className="w-8 h-8 bg-neutral-200 rounded items-center justify-center"
                onPress={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Text className="text-lg">-</Text>
              </TouchableOpacity>
              <Text className="mx-4 text-lg font-semibold">{quantity}</Text>
              <TouchableOpacity
                className="w-8 h-8 bg-neutral-200 rounded items-center justify-center"
                onPress={() => setQuantity(quantity + 1)}
              >
                <Text className="text-lg">+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text className="text-sm text-green-600 mb-4">
            Disponible en stock
          </Text>

          <View className="mb-6">
            <Text className="text-base font-semibold text-neutral-800 mb-3">
              Couleur
            </Text>
            <View className="flex-row">
              {colors.map((color, index) => (
                <TouchableOpacity
                  key={index}
                  onPress={() => setSelectedColor(index)}
                  className="mr-3"
                >
                  <View
                    className={`w-10 h-10 rounded-full ${
                      selectedColor === index ? 'border-2 border-neutral-800' : ''
                    }`}
                    style={{ backgroundColor: color }}
                  />
                </TouchableOpacity>
              ))}
            </View>
          </View>

          <View className="mb-6">
            <Text className="text-base font-semibold text-neutral-800 mb-3">
              Description
            </Text>
            <Text className="text-sm text-neutral-600 leading-5">
              {product.description || 
                "Lorem ipsum is simply dummy text of the printing and typesetting industry. Lorem ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a Read More"}
            </Text>
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-neutral-800">
              {product.variants[0]?.prices[0]?.amount || 0} FCFA
            </Text>
            <TouchableOpacity
              className="bg-neutral-800 rounded-full px-8 py-3"
              onPress={handleAddToCart}
            >
              <Text className="text-white font-semibold">
                Ajouter au panier
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}