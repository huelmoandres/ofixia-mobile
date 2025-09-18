import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { ServiceRequest } from '@/types/requests';

interface StatusBadgeProps {
  status: ServiceRequest['status'];
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const { isDark } = useTheme();
  const backgroundColor = status === 'APPROVED'
    ? getColor('success', isDark)
    : status === 'REJECTED'
    ? getColor('error', isDark)
    : getColor('warning', isDark);
  const label = status === 'APPROVED' ? 'Aprobado' : status === 'REJECTED' ? 'Rechazado' : 'Pendiente';

  return (
    <View style={{ backgroundColor, borderRadius: 12, paddingHorizontal: 8, paddingVertical: 4 }}>
      <Text style={{ color: 'white', fontSize: 12, fontWeight: '700' }}>{label}</Text>
    </View>
  );
};

export default StatusBadge;


