import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { ServiceRequest } from '@/types/requests';
import StatusBadge from '@/components/requests/StatusBadge';

interface ServiceRequestCardProps {
  item: ServiceRequest;
  isAdmin: boolean;
  isUpdating?: boolean;
  isDeleting?: boolean;
  onApprove?: (id: string) => void;
  onReject?: (id: string) => void;
  onDelete?: (id: string) => void;
  onPress?: (id: string) => void;
}

export const ServiceRequestCard: React.FC<ServiceRequestCardProps> = ({
  item,
  isAdmin,
  isUpdating = false,
  isDeleting = false,
  onApprove,
  onReject,
  onDelete,
  onPress,
}) => {
  const { isDark } = useTheme();

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={() => onPress && onPress(item.id)}
      style={{
        backgroundColor: getColor('surface', isDark),
        borderRadius: 12,
        shadowColor: getColor('shadow', isDark),
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 2,
        padding: 16,
        marginHorizontal: 16,
        marginVertical: 8,
        gap: 8,
      }}
    >
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
        <Text style={{ fontSize: 16, fontWeight: '700', color: getColor('text', isDark), flex: 1 }} numberOfLines={1}>
          {item.name}
        </Text>
        <StatusBadge status={item.status} />
      </View>

      {item.requester ? (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
          <Ionicons name="person" size={14} color={getColor('textMuted', isDark)} />
          <Text style={{ fontSize: 12, color: getColor('textSecondary', isDark) }}>
            Solicitante: {item.requester.full_name}
          </Text>
        </View>
      ) : null}

      {item.description ? (
        <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark), lineHeight: 20 }} numberOfLines={3}>
          {item.description}
        </Text>
      ) : null}

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Ionicons name="grid" size={14} color={getColor('textMuted', isDark)} />
        <Text style={{ fontSize: 12, color: getColor('textSecondary', isDark) }}>
          Categoría: {item.category?.name || item.category_id}
        </Text>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
        <Ionicons name="time" size={14} color={getColor('textMuted', isDark)} />
        <Text style={{ fontSize: 12, color: getColor('textSecondary', isDark) }}>{new Date(item.created_at).toLocaleString()}</Text>
      </View>

      <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12, paddingTop: 8, borderTopWidth: 1, borderTopColor: getColor('borderLight', isDark) }}>
        {isAdmin ? (
          <>
            {item.status !== 'APPROVED' && (
              <TouchableOpacity
                onPress={() => onApprove && onApprove(item.id)}
                disabled={isUpdating}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
              >
                <Ionicons name="checkmark-circle" size={18} color={getColor('success', isDark)} />
                <Text style={{ color: getColor('success', isDark), fontWeight: '600' }}>Aprobar</Text>
              </TouchableOpacity>
            )}
            {item.status !== 'REJECTED' && (
              <TouchableOpacity
                onPress={() => onReject && onReject(item.id)}
                disabled={isUpdating}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
              >
                <Ionicons name="close-circle" size={18} color={getColor('error', isDark)} />
                <Text style={{ color: getColor('error', isDark), fontWeight: '600' }}>Rechazar</Text>
              </TouchableOpacity>
            )}
          </>
        ) : null}

        <TouchableOpacity
          onPress={() => onDelete && onDelete(item.id)}
          disabled={isDeleting}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}
        >
          <Ionicons name="trash" size={18} color={getColor('textMuted', isDark)} />
          <Text style={{ color: getColor('textSecondary', isDark), fontWeight: '600' }}>Eliminar</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

export default ServiceRequestCard;


