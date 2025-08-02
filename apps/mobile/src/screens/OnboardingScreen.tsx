import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

interface OnboardingScreenProps {
  onComplete: () => void;
}

interface OnboardingSlide {
  id: string;
  title: string;
  description: string;
  image: string;
}

const slides: OnboardingSlide[] = [
  {
    id: '1',
    title: 'Vêtements africains sur mesure',
    description: 'Découvrez notre collection unique de vêtements traditionnels africains, confectionnés sur mesure par nos tailleurs experts.',
    image: 'https://images.unsplash.com/photo-1589984662646-e7b2e4962f18?w=400',
  },
  {
    id: '2',
    title: 'Personnalisation complète',
    description: 'Choisissez vos tissus, modèles et fournissez vos mesures pour obtenir des vêtements parfaitement ajustés.',
    image: 'https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=400',
  },
  {
    id: '3',
    title: 'Livraison partout',
    description: 'Recevez vos commandes directement chez vous, où que vous soyez dans le monde.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400',
  },
];

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const scrollViewRef = useRef<ScrollView>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleScroll = (event: any) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < slides.length - 1) {
      scrollViewRef.current?.scrollTo({
        x: (currentIndex + 1) * width,
        animated: true,
      });
    } else {
      onComplete();
    }
  };

  const handleSkip = () => {
    onComplete();
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {slides.map((slide) => (
            <View key={slide.id} style={{ width }} className="flex-1 px-6">
              <View className="flex-1 items-center justify-center">
                <View className="w-64 h-64 bg-neutral-200 rounded-3xl mb-8 overflow-hidden">
                  <Image
                    source={{ uri: slide.image }}
                    className="w-full h-full"
                    resizeMode="cover"
                  />
                </View>
                <Text className="text-2xl font-bold text-neutral-800 text-center mb-4">
                  {slide.title}
                </Text>
                <Text className="text-base text-neutral-600 text-center px-4">
                  {slide.description}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View className="px-6 pb-8">
          <View className="flex-row justify-center mb-8">
            {slides.map((_, index) => (
              <View
                key={index}
                className={`w-2 h-2 rounded-full mx-1 ${
                  index === currentIndex ? 'bg-neutral-800' : 'bg-neutral-300'
                }`}
              />
            ))}
          </View>

          <TouchableOpacity
            className="bg-neutral-800 rounded-full py-4 mb-4"
            onPress={handleNext}
          >
            <Text className="text-white text-center font-semibold text-base">
              {currentIndex === slides.length - 1 ? 'Commencer' : 'Suivant'}
            </Text>
          </TouchableOpacity>

          {currentIndex < slides.length - 1 && (
            <TouchableOpacity onPress={handleSkip} className="py-2">
              <Text className="text-neutral-600 text-center">Passer</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
}