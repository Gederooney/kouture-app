import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { useMutation } from '@tanstack/react-query';
import { z } from 'zod';
import { api } from '../../services/api';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'ForgotPassword'>;

const ForgotPasswordSchema = z.object({
  email: z.string().email('Email invalide'),
});

export function ForgotPasswordScreen() {
  const navigation = useNavigation<NavigationProp>();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const forgotPasswordMutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      return api.post('/auth/forgot-password', data);
    },
    onSuccess: () => {
      Alert.alert(
        'Email envoyé',
        'Un email de réinitialisation a été envoyé à votre adresse.',
        [{ text: 'OK', onPress: () => navigation.navigate('Login') }]
      );
    },
    onError: (error: Error) => {
      Alert.alert('Erreur', error.message);
    },
  });

  const handleSubmit = () => {
    try {
      const validatedData = ForgotPasswordSchema.parse({ email });
      setError('');
      forgotPasswordMutation.mutate(validatedData);
    } catch (error: any) {
      if (error.errors) {
        setError(error.errors[0].message);
      }
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6 pt-8">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="mb-6"
          >
            <Text className="text-neutral-600">← Retour</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-bold text-neutral-800 mb-2">
            Mot de passe oublié
          </Text>
          <Text className="text-neutral-600 mb-8">
            Entrez votre email pour recevoir un lien de réinitialisation
          </Text>

          <View className="mb-6">
            <Text className="text-sm text-neutral-600 mb-2">Email</Text>
            <TextInput
              className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
              placeholder="votre@email.com"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
            {error && (
              <Text className="text-red-500 text-sm mt-1">{error}</Text>
            )}
          </View>

          <TouchableOpacity
            className="bg-neutral-800 rounded-full py-4"
            onPress={handleSubmit}
            disabled={forgotPasswordMutation.isPending}
          >
            <Text className="text-white text-center font-semibold text-base">
              {forgotPasswordMutation.isPending ? 'Envoi...' : 'Envoyer le lien'}
            </Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}