// Favorites screen for Ofixia app
// This file can be imported using: import { FavoritesScreen } from '@/screens/favorites/FavoritesScreen';

import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { AppContainer } from '@/components/common/AppContainer';
import { Header } from '@/components/common/Header';

export const FavoritesScreen: React.FC = () => {
  const { isDark } = useTheme();

  return (
    <AppContainer marginTop={0}>
      <Header size="md" />
      <ScrollView style={{ flex: 1 }}>
        <View style={{ padding: 16 }}>
          <Text style={{
            fontSize: 24,
            fontWeight: 'bold',
            color: getColor('text', isDark),
            marginBottom: 16,
          }}>
            Favoritos
          </Text>

          <Text style={{
            fontSize: 16,
            color: getColor('textSecondary', isDark),
            lineHeight: 24,
          }}>
            Guarda tus proveedores favoritos para acceder rápidamente a ellos. Aquí encontrarás todos los servicios que has marcado como favoritos.
          </Text>
        </View>
      </ScrollView>
    </AppContainer>
  );
};
