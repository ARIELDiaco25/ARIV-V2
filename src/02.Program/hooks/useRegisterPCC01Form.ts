import { useMutation } from "@tanstack/react-query";
import type { PCC01FormValues, RegisterTransactionWithPCCFormValues } from "../interfaces/forms.type";
import { Services } from "../services/Services";
import type { PostRegisterFormPCC01 } from "../interfaces/services";
import type { CustomerData, Evaluation, ResponsePCC01, ResponseStatusACH } from "../interfaces/data";
import { useContext } from "react";
import { RenuevoContext } from "../../01.dynasty/context";

export type PCC01Error =
  | { type: "VALIDATION_ERROR"; message: string }
  | { type: "NETWORK_ERROR" }
  | { type: "UNKNOWN_ERROR" };

export type PCC01Result = { ok: true; data: ResponsePCC01; message?: string } | { ok: false; error: PCC01Error };

export const useRegisterPCC01Form = () => {
  const { session } = useContext(RenuevoContext);
  const { post_RegisterPCC01 } = Services();

  const MutationRegisterPCC01 = useMutation({
    mutationFn: post_RegisterPCC01,
  });
  const onRegisterPCC01 = async (
    body: PCC01FormValues | null,
    loadUser: CustomerData,
    evaluation: Evaluation,
    form: RegisterTransactionWithPCCFormValues,
    statusACH: ResponseStatusACH,
  ): Promise<PCC01Result> => {
    try {
      const debeRegistrarPersonaAuxiliar = body !== null && !body.inptPCCHolder;

      const bodyPost: PostRegisterFormPCC01 = {
        idTipoCliente: 1,
        codigoCliente: loadUser.codigoCliente,
        moduloOrigen: 66,
        numeroOperacion: String(statusACH.numeroOperacion),
        numeroTransaccion: String(statusACH.numeroTransaccion),
        numeroCaja: 0,
        prefijo: 10,
        correlativo: Number(form.inptProduct ?? 20),
        descripcionOperacion: form.inptSourceDescription,
        moneda: form.inptSourceCurrency,
        importeOriginal: evaluation.importeOriginal,
        tipoCambio: evaluation.tipoCambio,
        importeUsd: evaluation.importeUsd,
        plaza: loadUser.plaza,
        agencia: loadUser.agencia,
        usuarioOperacion: `${session ? session.UsuarioNBCore : ""}`,
        origenFondos: form.inptSourceOriginFounds,
        destinoFondos: form.inptSourceDestinationFounds,
        registrarPersonaAuxiliar: debeRegistrarPersonaAuxiliar,
        personaAuxiliar:
          !debeRegistrarPersonaAuxiliar || body === null
            ? null
            : {
                tipoPersona: body.inptPCCCustomerType,
                nombreCompleto: `${body.inptPCCName} ${body.inptPCCFirstLastName} ${body.inptPCCSecondLastName}${body.inptPCCMarriedLastName ? ` ${body.inptPCCMarriedLastName}` : ""}`,
                nombres: body.inptPCCName,
                apellidoPaterno: body.inptPCCFirstLastName,
                apellidoMaterno: body.inptPCCSecondLastName,
                apellidoCasada: body.inptPCCMarriedLastName ?? "",
                categoriaCaedec: String(body.inptPCCCaedec ?? ""),
                descripcionActividad: String(body.inptPCCActivity),
                documentoIdentidad: `${body.inptPCCDocumentNumber}${body.inptPCCComplement ? `${body.inptPCCComplement}` : ""}${body.inptPCCExtent ? `${body.inptPCCExtent}` : ""}`,
                telefono: body.inptPCCPhone,
                ciudad: body.inptPCCCity,
                direccion: body.inptPCCAddress,
                zona: body.inptPCCZone,
                estadoCivil: Number(body.inptPCCMaritalStatus),
                correoElectronico: "",
                nit: "",
                nombreConyuge: "",
                ocupacionConyuge: "",
              },
      };
      console.log("cuerpo de envio para formulario pCC", bodyPost);
      const response = await MutationRegisterPCC01.mutateAsync(bodyPost);

      return { ok: true, data: response.data };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };
  return {
    onRegisterPCC01,
  };
};
