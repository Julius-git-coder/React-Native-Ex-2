import ship from '@/assets/images/ship.png'
import React, { Component } from 'react'
import { Image, Text, TouchableOpacity, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export class Home extends Component {
    render() {
        return (
            <SafeAreaView className="flex-1 bg-white">
                <View className="flex-1 items-center justify-around px-8 py-10">
                    {/* Hero Section */}
                    <View className="items-center">
                        <Image
                            source={ship}
                            className="w-96 h-96 rounded-3xl"
                            resizeMode="contain"
                        />

                        <View className="mt-6 items-center">
                            <Text className="text-2xl font-bold text-[#1E1E2E] text-center tracking-tight">
                                FREE DELIVERY OFFERS
                            </Text>
                            <Text className="text-center mt-4 text-gray-500 text-base leading-6">
                                All your favorite foods in one place you order, we deliver.
                                Fast, fresh, and delicious meals.
                            </Text>
                        </View>
                    </View>

                    {/* Action Section */}
                    <TouchableOpacity
                        className="bg-[#ff7622] w-full max-w-[280px] py-4 rounded-2xl items-center shadow-md active:opacity-90"
                    >
                        <Text className="text-white font-bold text-lg tracking-wide uppercase">GET STARTED</Text>
                    </TouchableOpacity>
                </View>
            </SafeAreaView>
        )
    }
}

export default Home;
