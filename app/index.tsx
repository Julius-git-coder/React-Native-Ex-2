import ship from '@/assets/images/ship.png';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { Image, View } from 'react-native';

export default function SplashScreen() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace('/home');
    }, 2500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 bg-white items-center justify-center">
      <Image
        source={ship}
        className="w-96 h-96"
        resizeMode="contain"
      />
    </View>
  );
}
