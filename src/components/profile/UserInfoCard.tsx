import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { User } from '@/types/auth';

interface UserInfoCardProps {
  user: User;
  onEdit?: () => void;
}

export const UserInfoCard: React.FC<UserInfoCardProps> = ({
  user,
  onEdit,
}) => {
  const { isDark } = useTheme();

  const formatPhone = (phone: string) => {
    // Add spaces every 4 digits for better readability
    return phone.replace(/(\d{4})(?=\d)/g, '$1 ');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <View style={{
      backgroundColor: getColor('surface', isDark),
      borderRadius: 12,
      padding: 16,
      borderWidth: 1,
      borderColor: getColor('border', isDark),
      marginBottom: 16,
    }}>
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
      }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
          <Ionicons 
            name="person-circle" 
            size={24} 
            color={getColor('primary', isDark)} 
          />
          <Text style={{
            fontSize: 18,
            fontWeight: '600',
            color: getColor('text', isDark),
          }}>
            Información Personal
          </Text>
        </View>
        {onEdit && (
          <TouchableOpacity
            onPress={onEdit}
            style={{
              padding: 8,
              borderRadius: 8,
              backgroundColor: getColor('primary', isDark),
            }}
          >
            <Ionicons name="pencil" size={16} color="white" />
          </TouchableOpacity>
        )}
      </View>

      {/* User Info */}
      <View style={{ gap: 12 }}>
        {/* Full Name */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="person" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Nombre completo
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
              fontWeight: '500',
            }}>
              {user.full_name}
            </Text>
          </View>
        </View>

        {/* Email */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="mail" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Email
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
            }}>
              {user.email}
            </Text>
          </View>
        </View>

        {/* Phone */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="call" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Teléfono
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
            }}>
              {user.phone ? formatPhone(user.phone) : 'No especificado'}
            </Text>
          </View>
        </View>

        {/* Role */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="shield-checkmark" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Rol
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
            }}>
              {user.roles?.[0]?.name || 'Usuario'}
            </Text>
          </View>
        </View>

        {/* Status */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name={user.is_active ? "checkmark-circle" : "close-circle"} 
            size={20} 
            color={user.is_active ? getColor('success', isDark) : getColor('error', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Estado
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
              fontWeight: user.is_active ? '500' : '400',
            }}>
              {user.is_active ? 'Activo' : 'Inactivo'}
            </Text>
          </View>
        </View>

        {/* Created Date */}
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <Ionicons 
            name="calendar" 
            size={20} 
            color={getColor('textSecondary', isDark)} 
          />
          <View style={{ flex: 1 }}>
            <Text style={{
              fontSize: 14,
              fontWeight: '500',
              color: getColor('textSecondary', isDark),
            }}>
              Miembro desde
            </Text>
            <Text style={{
              fontSize: 16,
              color: getColor('text', isDark),
            }}>
              {formatDate(user.created_at)}
            </Text>
          </View>
        </View>

        {/* Provider Status */}
        {user.provider && (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            <Ionicons 
              name="business" 
              size={20} 
              color={getColor('primary', isDark)} 
            />
            <View style={{ flex: 1 }}>
              <Text style={{
                fontSize: 14,
                fontWeight: '500',
                color: getColor('textSecondary', isDark),
              }}>
                Tipo de cuenta
              </Text>
              <Text style={{
                fontSize: 16,
                color: getColor('primary', isDark),
                fontWeight: '500',
              }}>
                Proveedor
              </Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
};
