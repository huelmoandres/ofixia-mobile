import React from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/theme/useTheme';
import { getColor } from '@/utils/colors';
import { useAuth } from '@/hooks/auth/useAuth';
import { ServiceRequest, UpdateRequestRequest } from '@/types/requests';
import { useServiceRequests, useServiceRequestsAdmin, useUpdateServiceRequest, useDeleteServiceRequest } from '@/hooks/requests/useServiceRequests';
import { SimpleModal } from '@/components/common/SimpleModal';
import { FormField } from '@/components/common/FormField';
import { Button } from '@/components/common/Button';
import ServiceRequestCard from '@/components/requests/ServiceRequestCard';
import ConfirmModal from '@/components/common/ConfirmModal';
import { useCategoryRequests, useCategoryRequestsAdmin, useUpdateCategoryRequest, useDeleteCategoryRequest } from '@/hooks/requests/useCategoryRequests';
import CategoryRequestCard from '@/components/requests/CategoryRequestCard';

interface ServiceRequestsScreenProps {
  onRequestPress?: (requestId: string) => void;
  onBack?: () => void;
}

export const ServiceRequestsScreen: React.FC<ServiceRequestsScreenProps> = ({ onRequestPress, onBack }) => {
  const { isDark } = useTheme();
  const { hasRole, user } = useAuth();
  const isAdmin = hasRole ? hasRole('ADMIN') : false;

  const userQuery = useServiceRequests({ enabled: !isAdmin });
  const adminQuery = useServiceRequestsAdmin({ enabled: isAdmin });
  const catUserQuery = useCategoryRequests({ enabled: !isAdmin });
  const catAdminQuery = useCategoryRequestsAdmin({ enabled: isAdmin });

  const { mutateAsync: updateRequest, isPending: isUpdating } = useUpdateServiceRequest();
  const { mutateAsync: deleteRequest, isPending: isDeleting } = useDeleteServiceRequest();
  const { mutateAsync: updateCategory, isPending: isUpdatingCategory } = useUpdateCategoryRequest();
  const { mutateAsync: deleteCategory, isPending: isDeletingCategory } = useDeleteCategoryRequest();

  const data: ServiceRequest[] = isAdmin ? (adminQuery.data || []) : (userQuery.data || []);
  const catData = isAdmin ? (catAdminQuery.data || []) : (catUserQuery.data || []);
  const isLoading = isAdmin ? adminQuery.isLoading : userQuery.isLoading;
  const isError = isAdmin ? !!adminQuery.error : !!userQuery.error;
  const isRefreshing = isAdmin ? adminQuery.isFetching : userQuery.isFetching;

  const [rejectModalOpen, setRejectModalOpen] = React.useState<boolean>(false);
  const [selectedRequestId, setSelectedRequestId] = React.useState<string | null>(null);
  const [adminNotes, setAdminNotes] = React.useState<string>('');
  const [confirmDeleteOpen, setConfirmDeleteOpen] = React.useState<boolean>(false);
  const [activeTab, setActiveTab] = React.useState<'services' | 'categories'>('services');

  const handleRefresh = (): void => {
    if (isAdmin) {
      adminQuery.refetch();
    } else {
      userQuery.refetch();
    }
  };

  const handleApprove = async (id: string): Promise<void> => {
    const payload: UpdateRequestRequest = { status: 'APPROVED' };
    await updateRequest({ id, data: payload });
  };

  const handleReject = async (id: string): Promise<void> => {
    setSelectedRequestId(id);
    setAdminNotes('');
    setRejectModalOpen(true);
  };

  const handleDelete = async (id: string): Promise<void> => {
    setSelectedRequestId(id);
    setConfirmDeleteOpen(true);
  };

  const renderItem = ({ item }: { item: ServiceRequest }) => (
    <ServiceRequestCard
      item={item}
      isAdmin={isAdmin}
      isUpdating={isUpdating}
      isDeleting={isDeleting}
      onApprove={handleApprove}
      onReject={handleReject}
      onDelete={handleDelete}
      onPress={onRequestPress}
    />
  );

  const renderEmptyState = () => (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 60 }}>
      <Ionicons name="file-tray" size={64} color={getColor('textMuted', isDark)} />
      <Text style={{ fontSize: 18, fontWeight: '600', color: getColor('text', isDark), marginTop: 16, textAlign: 'center' }}>
        No hay solicitudes
      </Text>
      <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark), marginTop: 8, textAlign: 'center', paddingHorizontal: 32 }}>
        {isAdmin ? 'No se encontraron solicitudes.' : 'Aún no has enviado solicitudes.'}
      </Text>
    </View>
  );

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={getColor('primary', isDark)} />
        <Text style={{ marginTop: 16, color: getColor('textSecondary', isDark) }}>Cargando solicitudes...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingHorizontal: 24 }}>
        <Ionicons name="alert-circle" size={64} color={getColor('error', isDark)} />
        <Text style={{ fontSize: 18, fontWeight: '600', color: getColor('text', isDark), marginTop: 16 }}>Error al cargar</Text>
        <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark), marginTop: 8, textAlign: 'center' }}>
          Hubo un problema al obtener las solicitudes de servicio. Intenta nuevamente.
        </Text>
        <TouchableOpacity
          onPress={handleRefresh}
          style={{ backgroundColor: getColor('primary', isDark), paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, marginTop: 16 }}
        >
          <Text style={{ color: 'white', fontWeight: '600' }}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={{ flex: 1, backgroundColor: getColor('background', isDark) }}>
      {/* Simple Header with Back */}
      <View style={{
        paddingTop: 12,
        paddingHorizontal: 12,
        paddingBottom: 8,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        borderBottomWidth: 1,
        borderBottomColor: getColor('border', isDark),
        backgroundColor: getColor('surface', isDark),
      }}>
        <TouchableOpacity
          onPress={onBack}
          disabled={!onBack}
          style={{ padding: 6, borderRadius: 8 }}
        >
          <Ionicons name="chevron-back" size={22} color={getColor('text', isDark)} />
        </TouchableOpacity>
        <Text style={{ fontSize: 16, fontWeight: '700', color: getColor('text', isDark), flex: 1 }}>
          Solicitudes
        </Text>
        {/* Tabs */}
        <View style={{ flexDirection: 'row', gap: 8 }}>
          <TouchableOpacity
            onPress={() => setActiveTab('services')}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 16,
              backgroundColor: activeTab === 'services' ? getColor('primary', isDark) : getColor('borderLight', isDark),
            }}
          >
            <Text style={{ color: activeTab === 'services' ? 'white' : getColor('text', isDark), fontWeight: '600' }}>Servicios</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setActiveTab('categories')}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 6,
              borderRadius: 16,
              backgroundColor: activeTab === 'categories' ? getColor('primary', isDark) : getColor('borderLight', isDark),
            }}
          >
            <Text style={{ color: activeTab === 'categories' ? 'white' : getColor('text', isDark), fontWeight: '600' }}>Categorías</Text>
          </TouchableOpacity>
        </View>
      </View>
      {activeTab === 'services' ? (
        <FlatList
          data={data}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          ListEmptyComponent={renderEmptyState}
          refreshControl={(
            <RefreshControl
              refreshing={isRefreshing}
              onRefresh={handleRefresh}
              tintColor={getColor('primary', isDark)}
            />
          )}
          contentContainerStyle={{ flexGrow: 1, paddingVertical: 12 }}
        />
      ) : (
        <FlatList
          data={catData as any}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CategoryRequestCard
              item={item}
              isAdmin={isAdmin}
              isUpdating={isUpdatingCategory}
              isDeleting={isDeletingCategory}
              onApprove={async (id) => await updateCategory({ id, data: { status: 'APPROVED' } })}
              onReject={async (id) => await updateCategory({ id, data: { status: 'REJECTED' } })}
              onDelete={async (id) => {
                console.log('Delete category request:', id);
                setSelectedRequestId(id);
                setConfirmDeleteOpen(true);
              }}
            />
          )}
          ListEmptyComponent={() => (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', paddingVertical: 60 }}>
              <Ionicons name="file-tray" size={64} color={getColor('textMuted', isDark)} />
              <Text style={{ fontSize: 18, fontWeight: '600', color: getColor('text', isDark), marginTop: 16, textAlign: 'center' }}>
                No hay solicitudes
              </Text>
              <Text style={{ fontSize: 14, color: getColor('textSecondary', isDark), marginTop: 8, textAlign: 'center', paddingHorizontal: 32 }}>
                {isAdmin ? 'No se encontraron solicitudes.' : 'Aún no has enviado solicitudes.'}
              </Text>
            </View>
          )}
          contentContainerStyle={{ flexGrow: 1, paddingVertical: 12 }}
        />
      )}

      {/* Reject Modal (Admin) */}
      <SimpleModal
        isVisible={rejectModalOpen}
        onClose={() => setRejectModalOpen(false)}
        title="Rechazar solicitud"
        icon="close-circle"
      >
        <View style={{ gap: 12 }}>
          <Text style={{ color: getColor('textSecondary', isDark) }}>
            Por favor, agrega una nota para el solicitante (opcional).
          </Text>
          <FormField
            label="Notas del admin"
            value={adminNotes}
            onChangeText={setAdminNotes}
            placeholder="Motivo del rechazo"
            multiline
            numberOfLines={4}
          />
          <View style={{ flexDirection: 'row', justifyContent: 'flex-end', gap: 12 }}>
            <Button
              variant="ghost"
              size="sm"
              onPress={() => setRejectModalOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              variant="primary"
              size="sm"
              disabled={!selectedRequestId || isUpdating}
              onPress={async () => {
                if (!selectedRequestId) return;
                const payload: UpdateRequestRequest = { status: 'REJECTED', admin_notes: adminNotes || undefined };
                await updateRequest({ id: selectedRequestId, data: payload });
                setRejectModalOpen(false);
                setSelectedRequestId(null);
                setAdminNotes('');
              }}
            >
              Confirmar rechazo
            </Button>
          </View>
        </View>
      </SimpleModal>

      {/* Confirm Delete Modal */}
      <ConfirmModal
        isVisible={confirmDeleteOpen}
        onClose={() => setConfirmDeleteOpen(false)}
        title="Eliminar solicitud"
        message="Esta acción no se puede deshacer. ¿Deseas eliminar la solicitud?"
        icon="trash"
        confirmLabel="Eliminar"
        confirmVariant="outline"
        onConfirm={async () => {
          if (!selectedRequestId) return;
          console.log('Confirming delete for:', selectedRequestId, 'activeTab:', activeTab);
          if (activeTab === 'services') {
            await deleteRequest(selectedRequestId);
          } else {
            await deleteCategory(selectedRequestId);
          }
          setConfirmDeleteOpen(false);
          setSelectedRequestId(null);
        }}
        isLoading={activeTab === 'services' ? isDeleting : isDeletingCategory}
      />
    </View>
  );
};

export default ServiceRequestsScreen;


