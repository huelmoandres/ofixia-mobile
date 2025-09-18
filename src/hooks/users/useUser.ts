// User hooks for Ofixia app
// This file can be imported using: import { useUser, useUpdateUser } from '@/hooks/users/useUser';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { userService } from '@/services/users';
import { queryKeys } from '@/utils/queryKeys';
import { useAuthStore } from '@/store/auth';

export const useUser = (userId?: string) => {
  const { user: currentUser } = useAuthStore();
  const targetUserId = userId || currentUser?.id;

  return useQuery({
    queryKey: [queryKeys.users.detail, targetUserId],
    queryFn: () => userService.getUser(targetUserId!),
    enabled: !!targetUserId,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useUserProfile = () => {
  const { isAuthenticated } = useAuthStore();

  return useQuery({
    queryKey: [queryKeys.users.profile],
    queryFn: userService.getProfile,
    enabled: !!isAuthenticated,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useUserStats = (userId?: string) => {
  const { user: currentUser } = useAuthStore();
  const targetUserId = userId || currentUser?.id;

  return useQuery({
    queryKey: [queryKeys.users.stats, targetUserId],
    queryFn: () => userService.getUserStats(),
    enabled: !!targetUserId,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useUserPreferences = () => {
  const { user: currentUser } = useAuthStore();

  return useQuery({
    queryKey: [queryKeys.users.preferences],
    queryFn: userService.getUserPreferences,
    enabled: !!currentUser?.id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useUserActivity = () => {
  const { user: currentUser } = useAuthStore();

  return useQuery({
    queryKey: [queryKeys.users.activity],
    queryFn: userService.getUserActivity,
    enabled: !!currentUser?.id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
  });
};

export const useUpdateUser = () => {
  const queryClient = useQueryClient();
  const { updateUser } = useAuthStore();

  return useMutation({
    mutationFn: userService.updateProfile,
    onSuccess: (data) => {
      updateUser(data);
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.profile] });
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.detail, data.id] });
    },
  });
};

export const useUpdateUserPreferences = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: userService.updateUserPreferences,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.preferences] });
    },
  });
};

export const useUploadAvatar = () => {
  const queryClient = useQueryClient();
  const { user: currentUser, updateUser } = useAuthStore();

  return useMutation({
    mutationFn: userService.uploadAvatar,
    onSuccess: (data) => {
      if (currentUser) {
        updateUser({ ...currentUser, avatar: data.avatar_url } as any);
      }
      queryClient.invalidateQueries({ queryKey: [queryKeys.users.profile] });
      if (currentUser?.id) {
        queryClient.invalidateQueries({ queryKey: [queryKeys.users.detail, currentUser.id] });
      }
    },
  });
};
