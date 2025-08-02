import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { HomeStackParamList } from '../navigation/MainNavigator';
import { useCartStore } from '../store/cartStore';

type NavigationProp = NativeStackNavigationProp<HomeStackParamList, 'Cart'>;

export function CartScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { items, updateQuantity, removeItem, getTotalPrice } = useCartStore();

  const handleCheckout = () => {
    if (items.length === 0) {
      Alert.alert('Panier vide', 'Ajoutez des articles avant de continuer');
      return;
    }
    // Navigate to checkout
    Alert.alert('Checkout', 'Fonctionnalité à venir');
  };

  if (items.length === 0) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-200">
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text className="text-lg">←</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold">Mon panier</Text>
          <View className="w-6" />
        </View>
        <View className="flex-1 items-center justify-center px-8">
          <Text className="text-xl font-semibold text-neutral-800 mb-2">
            Votre panier est vide
          </Text>
          <Text className="text-neutral-600 text-center mb-6">
            Découvrez notre collection et ajoutez des articles à votre panier
          </Text>
          <TouchableOpacity
            className="bg-neutral-800 rounded-full px-8 py-3"
            onPress={() => navigation.navigate('HomeScreen')}
          >
            <Text className="text-white font-semibold">
              Continuer vos achats
            </Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-row items-center justify-between px-4 py-3 border-b border-neutral-200">
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text className="text-lg">←</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold">Mon panier</Text>
        <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
          <View className="w-6 h-6 bg-neutral-300 rounded" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {items.map((item) => (
          <View
            key={item.id}
            className="px-4 py-4 border-b border-neutral-100 flex-row"
          >
            <View className="flex-row items-center mr-3">
              <TouchableOpacity className="w-5 h-5 border border-neutral-400 rounded mr-3" />
            </View>
            
            <View className="w-20 h-20 bg-neutral-200 rounded-lg mr-3 overflow-hidden">
              <Image
                source={{ uri: item.thumbnail || 'https://via.placeholder.com/80' }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            <View className="flex-1">
              <Text className="text-base font-medium text-neutral-800" numberOfLines={2}>
                {item.title}
              </Text>
              <Text className="text-sm text-neutral-600 mt-1">
                Couleur: Marron
              </Text>
              <View className="flex-row items-center justify-between mt-2">
                <View className="flex-row items-center">
                  <TouchableOpacity
                    className="w-6 h-6 bg-neutral-200 rounded items-center justify-center"
                    onPress={() => updateQuantity(item.id, item.quantity - 1)}
                  >
                    <Text className="text-sm">-</Text>
                  </TouchableOpacity>
                  <Text className="mx-3 text-base">{item.quantity}</Text>
                  <TouchableOpacity
                    className="w-6 h-6 bg-neutral-200 rounded items-center justify-center"
                    onPress={() => updateQuantity(item.id, item.quantity + 1)}
                  >
                    <Text className="text-sm">+</Text>
                  </TouchableOpacity>
                </View>
                <Text className="text-base font-semibold text-neutral-800">
                  {item.unit_price} FCFA
                </Text>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      <View className="px-4 py-4 border-t border-neutral-200">
        <View className="flex-row justify-between mb-4">
          <Text className="text-lg font-semibold text-neutral-800">Total</Text>
          <Text className="text-lg font-bold text-neutral-800">
            {getTotalPrice()} FCFA
          </Text>
        </View>
        <TouchableOpacity
          className="bg-neutral-800 rounded-full py-4"
          onPress={handleCheckout}
        >
          <Text className="text-white text-center font-semibold text-base">
            Procéder au paiement
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}