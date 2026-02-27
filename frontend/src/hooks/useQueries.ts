import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  destinationOfInterest: string;
  message: string;
}

export function useSubmitInquiry() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: InquiryFormData) => {
      if (!actor) throw new Error('Backend not available');
      await actor.submitInquiry(
        data.name,
        data.email,
        data.phone,
        data.destinationOfInterest,
        data.message
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['inquiries'] });
    },
  });
}
