import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { ACHFormValues } from "../interfaces/forms.type";
import type { PostRefreshCore, PostSendACH } from "../interfaces/services";
import { Services } from "../services/Services";
import type { ResponseACH, ResponseRefreshCore } from "../interfaces/data";

export type ACHError =
  | { type: "VALIDATION_ERROR"; message: string }
  | { type: "NETWORK_ERROR" }
  | { type: "UNKNOWN_ERROR" };

export type ACHResult = { ok: true; data: ResponseACH; message?: string } | { ok: false; error: ACHError };

export type RefreshCoreError =
  | { type: "VALIDATION_ERROR"; message: string }
  | { type: "NETWORK_ERROR" }
  | { type: "UNKNOWN_ERROR" };

export type RefreshCoreResult =
  | { ok: true; data: ResponseRefreshCore; message?: string }
  | { ok: false; error: RefreshCoreError };

export const useACH = () => {
  const { post_SendACH, post_RefreshCore } = Services();
  const queryClient = useQueryClient();

  const MutationSendACH = useMutation({
    mutationFn: post_SendACH,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["get_Transactions"],
        exact: false,
      });
    },
  });
  const isLoading = MutationSendACH.isPending;

  const MutationRefreshCore = useMutation({
    mutationFn: post_RefreshCore,
  });
  const isLoadingRefreshCore = MutationRefreshCore.isPending;

  const onRefreshCore = async (body: PostRefreshCore): Promise<RefreshCoreResult> => {
    try {
      const response = await MutationRefreshCore.mutateAsync(body);
      if (response.codigo === "99") {
        return { ok: false, error: { type: "VALIDATION_ERROR", message: "ERROR AL ACTUALIZAR LOS DATOS EN EL CORE" } };
      }
      return { ok: true, data: response };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };

  const randomReferenceId = () => `ACH-${Date.now()}-${Math.floor(Math.random() * 99999)}`;

  const sendACH = async (body: ACHFormValues): Promise<ACHResult> => {
    try {
      const currencyCode = Number(body.inptSourceCurrency) === 1 ? "BOB" : "USD";
      const productType = Number(body.inptTargetAccountType) === 2 ? "CCA" : "CCA";
      const bodyPost: PostSendACH = {
        referenceId: String(randomReferenceId()),
        originator: {
          financialProduct: {
            productNumber: String(body.inptSourceAccount).trim(),
            productTypeCode: "CCA",
          },
        },
        receiver: {
          //participantCode: String(body.inptTargetBank ?? "").trim(),
          participantCode: "27004",
          financialProduct: {
            productTypeCode: productType,
            productNumber: String(body.inptTargetAccount).trim(),
            accountHolder: {
              fullName: String(body.inptTargetAccountName).trim(),
              identificationNumber: String(body.inptTargetCI).trim(),
            },
          },
        },
        transactionCurrencyCode: currencyCode,
        amount: Number(body.inptSourceAmount),
        reference: String(body.inptSourceDescription ?? "TRANSFERENCIA ACH").trim(),
        sof: String(body.inptSourceOriginFounds ?? "").trim(),
        dof: String(body.inptSourceDestinationFounds ?? "").trim(),
      };
      const response = await MutationSendACH.mutateAsync(bodyPost);
      if (response.codigo === "99") {
        return { ok: false, error: { type: "VALIDATION_ERROR", message: "ERROR AL ENVIAR LA TRANSFERENCIA ACH" } };
      }
      return { ok: true, data: response };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };

  return {
    sendACH,
    isLoadingSendACH: isLoading,
    onRefreshCore,
    isLoadingRefreshCore,
  };
};
