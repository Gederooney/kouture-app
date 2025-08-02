import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/authStore';

export function ProfileScreen() {
  const navigation = useNavigation();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    Alert.alert(
      'Déconnexion',
      'Êtes-vous sûr de vouloir vous déconnecter?',
      [
        { text: 'Annuler', style: 'cancel' },
        { text: 'Déconnexion', style: 'destructive', onPress: logout },
      ]
    );
  };

  const menuItems = [
    { icon: '👤', title: 'Modifier le profil', onPress: () => {} },
    { icon: '📦', title: 'Mes commandes', onPress: () => {} },
    { icon: '🏠', title: 'Adresses de livraison', onPress: () => {} },
    { icon: '💳', title: 'Méthodes de paiement', onPress: () => {} },
    { icon: '🔔', title: 'Notifications', onPress: () => {} },
    { icon: '🔒', title: 'Sécurité', onPress: () => {} },
    { icon: '🌍', title: 'Langue', onPress: () => {} },
    { icon: '❓', title: 'Aide et support', onPress: () => {} },
    { icon: '📄', title: 'Conditions et politiques', onPress: () => {} },
  ];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-4 py-6">
          <View className="items-center mb-6">
            <View className="w-24 h-24 bg-neutral-300 rounded-full mb-4" />
            <Text className="text-xl font-semibold text-neutral-800">
              {user?.first_name} {user?.last_name}
            </Text>
            <Text className="text-sm text-neutral-600">
              {user?.email}
            </Text>
          </View>

          <View className="mb-6">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                className="flex-row items-center py-4 border-b border-neutral-100"
                onPress={item.onPress}
              >
                <Text className="text-2xl mr-4">{item.icon}</Text>
                <Text className="flex-1 text-base text-neutral-800">
                  {item.title}
                </Text>
                <Text className="text-neutral-400">›</Text>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity
            className="bg-red-50 rounded-lg py-4"
            onPress={handleLogout}
          >
            <Text className="text-red-600 text-center font-semibold">
              Se déconnecter
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}