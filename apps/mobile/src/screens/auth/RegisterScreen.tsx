import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMutation } from '@tanstack/react-query';
import { useDebounce } from 'use-debounce';
import { RegisterInput, RegisterSchema } from '@kouture/shared';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Register'>;

export function RegisterScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { setUser, setToken } = useAuthStore();
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    phone: '',
  });
  const [errors, setErrors] = useState<Partial<RegisterInput>>({});
  
  const [debouncedFormData] = useDebounce(formData, 500);

  const registerMutation = useMutation({
    mutationFn: async (data: RegisterInput) => {
      return api.post<{ user: any; token: string }>('/auth/register', data);
    },
    onSuccess: (data) => {
      setUser(data.user);
      setToken(data.token);
      Alert.alert('Succès', 'Votre compte a été créé avec succès!');
    },
    onError: (error: Error) => {
      Alert.alert('Erreur', error.message);
    },
  });

  const handleRegister = () => {
    try {
      const validatedData = RegisterSchema.parse(debouncedFormData);
      setErrors({});
      registerMutation.mutate(validatedData);
    } catch (error: any) {
      if (error.errors) {
        const fieldErrors: Partial<RegisterInput> = {};
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0] as keyof RegisterInput] = err.message;
        });
        setErrors(fieldErrors);
      }
    }
  };

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <ScrollView
          contentContainerStyle={{ flexGrow: 1 }}
          keyboardShouldPersistTaps="handled"
        >
          <View className="px-6 pt-8 pb-6">
            <TouchableOpacity
              onPress={() => navigation.goBack()}
              className="mb-6"
            >
              <Text className="text-neutral-600">← Retour</Text>
            </TouchableOpacity>

            <Text className="text-3xl font-bold text-neutral-800 mb-2">
              Créer un compte
            </Text>
            <Text className="text-neutral-600 mb-8">
              Inscrivez-vous pour découvrir nos vêtements sur mesure
            </Text>

            <View className="mb-4">
              <Text className="text-sm text-neutral-600 mb-2">Prénom</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="Votre prénom"
                value={formData.first_name}
                onChangeText={(value) => updateField('first_name', value)}
                autoCapitalize="words"
              />
              {errors.first_name && (
                <Text className="text-red-500 text-sm mt-1">{errors.first_name}</Text>
              )}
            </View>

            <View className="mb-4">
              <Text className="text-sm text-neutral-600 mb-2">Nom</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="Votre nom"
                value={formData.last_name}
                onChangeText={(value) => updateField('last_name', value)}
                autoCapitalize="words"
              />
              {errors.last_name && (
                <Text className="text-red-500 text-sm mt-1">{errors.last_name}</Text>
              )}
            </View>

            <View className="mb-4">
              <Text className="text-sm text-neutral-600 mb-2">Email</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="votre@email.com"
                value={formData.email}
                onChangeText={(value) => updateField('email', value)}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              {errors.email && (
                <Text className="text-red-500 text-sm mt-1">{errors.email}</Text>
              )}
            </View>

            <View className="mb-4">
              <Text className="text-sm text-neutral-600 mb-2">Téléphone (optionnel)</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="+237 6XX XXX XXX"
                value={formData.phone}
                onChangeText={(value) => updateField('phone', value)}
                keyboardType="phone-pad"
              />
            </View>

            <View className="mb-6">
              <Text className="text-sm text-neutral-600 mb-2">Mot de passe</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="••••••••"
                value={formData.password}
                onChangeText={(value) => updateField('password', value)}
                secureTextEntry
              />
              {errors.password && (
                <Text className="text-red-500 text-sm mt-1">{errors.password}</Text>
              )}
            </View>

            <TouchableOpacity
              className="bg-neutral-800 rounded-full py-4 mb-4"
              onPress={handleRegister}
              disabled={registerMutation.isPending}
            >
              <Text className="text-white text-center font-semibold text-base">
                {registerMutation.isPending ? 'Création...' : 'Créer mon compte'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row justify-center">
              <Text className="text-neutral-600">Déjà un compte? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Login')}>
                <Text className="text-neutral-800 font-semibold">
                  Se connecter
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}