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
import { LoginInput, LoginSchema } from '@kouture/shared';
import { api } from '../../services/api';
import { useAuthStore } from '../../store/authStore';
import { AuthStackParamList } from '../../navigation/AuthNavigator';

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export function LoginScreen() {
  const navigation = useNavigation<NavigationProp>();
  const { setUser, setToken } = useAuthStore();
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<Partial<LoginInput>>({});
  
  const [debouncedEmail] = useDebounce(email, 500);
  const [debouncedPassword] = useDebounce(password, 500);

  const loginMutation = useMutation({
    mutationFn: async (data: LoginInput) => {
      return api.post<{ user: any; token: string }>('/auth/login', data);
    },
    onSuccess: (data) => {
      setUser(data.user);
      setToken(data.token);
    },
    onError: (error: Error) => {
      Alert.alert('Erreur', error.message);
    },
  });

  const handleLogin = () => {
    try {
      const validatedData = LoginSchema.parse({
        email: debouncedEmail,
        password: debouncedPassword,
      });
      setErrors({});
      loginMutation.mutate(validatedData);
    } catch (error: any) {
      if (error.errors) {
        const fieldErrors: Partial<LoginInput> = {};
        error.errors.forEach((err: any) => {
          fieldErrors[err.path[0] as keyof LoginInput] = err.message;
        });
        setErrors(fieldErrors);
      }
    }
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
          <View className="flex-1 px-6 justify-center">
            <Text className="text-3xl font-bold text-neutral-800 mb-2">
              Connexion
            </Text>
            <Text className="text-neutral-600 mb-8">
              Connectez-vous pour continuer vos achats
            </Text>

            <View className="mb-4">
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
              {errors.email && (
                <Text className="text-red-500 text-sm mt-1">{errors.email}</Text>
              )}
            </View>

            <View className="mb-6">
              <Text className="text-sm text-neutral-600 mb-2">Mot de passe</Text>
              <TextInput
                className="border border-neutral-300 rounded-lg px-4 py-3 text-base"
                placeholder="••••••••"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
              {errors.password && (
                <Text className="text-red-500 text-sm mt-1">{errors.password}</Text>
              )}
            </View>

            <TouchableOpacity
              onPress={() => navigation.navigate('ForgotPassword')}
              className="mb-6"
            >
              <Text className="text-neutral-600 text-sm text-right">
                Mot de passe oublié?
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-neutral-800 rounded-full py-4 mb-4"
              onPress={handleLogin}
              disabled={loginMutation.isPending}
            >
              <Text className="text-white text-center font-semibold text-base">
                {loginMutation.isPending ? 'Connexion...' : 'Se connecter'}
              </Text>
            </TouchableOpacity>

            <View className="flex-row justify-center">
              <Text className="text-neutral-600">Pas encore de compte? </Text>
              <TouchableOpacity onPress={() => navigation.navigate('Register')}>
                <Text className="text-neutral-800 font-semibold">
                  Créer un compte
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}