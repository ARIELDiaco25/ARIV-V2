import { useContext } from "react";
import type { CustomerData, Evaluation, ResponseSmurfing, ResponseStatusACH } from "../interfaces/data";
import type { PostRegisterSmurfing } from "../interfaces/services";
import { RenuevoContext } from "../../01.dynasty/context";
import type { SmurfingFormValues } from "../interfaces/forms.type";
import { useMutation } from "@tanstack/react-query";
import { Services } from "../services/Services";

export type RegisterSmurfingError =
  | { type: "VALIDATION_ERROR"; message: string }
  | { type: "NETWORK_ERROR" }
  | { type: "UNKNOWN_ERROR" };

export type RegisterSmurfingResult =
  | { ok: true; data: ResponseSmurfing; message?: string }
  | { ok: false; error: RegisterSmurfingError };

export const useRegisterTransactions = () => {
  const { session } = useContext(RenuevoContext);
  const { post_RegisterSmurfing } = Services();

  const MutationSmurfing = useMutation({
    mutationFn: post_RegisterSmurfing,
  });

  const onRegisterSmurfing = async (
    customer: CustomerData,
    statusACH: ResponseStatusACH,
    values: SmurfingFormValues,
    evaluation: Evaluation,
  ): Promise<RegisterSmurfingResult> => {
    try {
      const bodyPost: PostRegisterSmurfing = {
        idTipoCliente: 1,
        codigoCliente: customer.codigoCliente,
        moduloOrigen: 66,
        numeroTransaccion: String(statusACH.numeroTransaccion),
        numeroOperacion: String(statusACH.numeroOperacion),
        numeroCaja: 0,
        prefijo: 10,
        correlativo: Number(values.inptProduct ?? 20),
        descripcionOperacion: (values.inptSourceDescription || "TRANSFERENCIA ACH").trim(),
        importeOriginal: evaluation.importeOriginal,
        importeUsd: evaluation.importeUsd,
        moneda: evaluation.moneda,
        tipoCambio: evaluation.tipoCambio,
        origenFondos: values.inptSourceOriginFounds,
        destinoFondos: values.inptSourceDestinationFounds,
        plaza: 0,
        agencia: Number(session.CodigoAgenciaCore),
        usuarioOperacion: session.UsuarioNBCore,
      };
      const response = await MutationSmurfing.mutateAsync(bodyPost);
      if (response.data === "99") {
        return { ok: false, error: { type: "VALIDATION_ERROR", message: "ERROR AL REGISTRAR EL PITUFEO" } };
      }
      const data = response.data;
      return { ok: true, data: data };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };
  return {
    onRegisterSmurfing,
  };
};
