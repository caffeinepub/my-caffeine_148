import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

interface ContactFormData {
  firstName: string;
  lastName: string;
  institution: string;
  message: string;
}

export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: ContactFormData) => {
      if (!actor) {
        throw new Error('Actor not initialized');
      }
      await actor.submitContactEntry(
        data.firstName,
        data.lastName,
        data.institution,
        data.message
      );
    },
    onSuccess: () => {
      // Invalidate any queries that might display contact entries (for admin views)
      queryClient.invalidateQueries({ queryKey: ['contactEntries'] });
    }
  });
}

