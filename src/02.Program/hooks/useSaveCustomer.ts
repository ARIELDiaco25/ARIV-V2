import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Services } from "../services/Services";
import type { PostFinancialSave, PostUnusualSave } from "../interfaces/services";
import type { FinancialCustomerSectionFormValues, InusualCustomerSectionFormValues } from "../interfaces/forms.type";

export type SaveCustomerError =
  | { type: "VALIDATION_ERROR"; message: string }
  | { type: "NETWORK_ERROR" }
  | { type: "UNKNOWN_ERROR" };

export type SaveCustomerResult = { ok: true; name: string; message?: string } | { ok: false; error: SaveCustomerError };

export const useSaveCustomer = () => {
  const { post_UnusualSave, post_FinancialSave } = Services();
  const queryClient = useQueryClient();

  const MutationSaveInusual = useMutation({
    mutationFn: post_UnusualSave,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["get_Transactions"],
        exact: false,
      });
    },
  });

  const MutationSaveFinancial = useMutation({
    mutationFn: post_FinancialSave,
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: ["get_Transactions"],
        exact: false,
      });
    },
  });

  const isLoading = MutationSaveInusual.isPending || MutationSaveFinancial.isPending;

  const onSaveInusualCustomer = async (body: InusualCustomerSectionFormValues): Promise<SaveCustomerResult> => {
    try {
      const bodyPost: PostUnusualSave = {
        actividad: body.inptInusualActivity,
        agencia: Number(body.inptInusualAgency),
        apellidoCasada: body.inptInusualMarriedLastName || " ",
        apellidoMaterno: body.inptInusualFirstLastName,
        apellidoPaterno: body.inptInusualSecondLastName,
        cargo: body.inptInusualPosition,
        complemento: body.inptInusualComplement ?? "",
        correlativo: null,
        direccionLaboral: body.inptInusualWorkAddress,
        direccionPrincipal: body.inptInusualPrimaryAddress,
        empresa: body.inptInusualCompany,
        estadoCivil: Number(body.inptInusualMaritalStatus),
        extension: body.inptInusualExtent ?? "",
        nacionalidad: body.inptInusualNationality.toString(),
        nombres: body.inptInusualName,
        numeroDocumento: body.inptInusualCI,
        profesion: body.inptInusualProfession,
        telefono: body.inptInusualPhone,
        tipoDocumento: Number(body.inptInusualDocument),
        tipoPersona: body.inptInusualCustomerType,
        usuarioOperacion: body.ipntInusualUser,
      };
      console.log(bodyPost);

      const response = await MutationSaveInusual.mutateAsync(bodyPost);
      const results = response.data;
      if (results.codigo !== "00") {
        return {
          ok: false,
          error: { type: "VALIDATION_ERROR", message: results.errorTecnico ?? results.mensaje },
        };
      }
      return { ok: true, name: results.nombreCompleto, message: results.mensaje };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };

  const onSaveFinancialCustomer = async (body: FinancialCustomerSectionFormValues): Promise<SaveCustomerResult> => {
    try {
      console.log(body);
      const bodyPost: PostFinancialSave = {
        actividadEconomica: 1,
        agencia: body.inptFinancialAgency,
        apellidoCasada: body.inptFinancialMarriedLastName || " ",
        apellidoMaterno: body.inptFinancialSecondLastName,
        apellidoPaterno: body.inptFinancialFirstLastName,
        cargoTrabajo: body.inptFinancialJobTitle,
        categoriaCaedec: body.inptFinancialCAEDEC,
        ciudad: body.inptFinancialCity,
        codigoUsuario: 0,
        descripcionActividad: body.inptFinancialActivityDescription,
        direccionDomicilio: body.inptFinancialAddress,
        direccionTrabajo: body.inptFinancialWorkAddress,
        estadoCivil: body.inptFinancialMaritalStatus,
        extension: `${body.inptFinancialExtent || " "}`,
        fechaIngresoTrabajo: body.ipntFinancialStartDate.toISOString(),
        fechaNacimiento: body.inptFinancialBirthDate.toISOString(),
        ingresoMensual: Number(body.inptFinancialMonthlyIncome),
        lugarNacimiento: body.inptFinancialBirthPlace,
        lugarTrabajo: body.inptFinancialWorkPlace,
        nacionalidad: body.inptFinancialNationality.toString(),
        nit: body.inptFinancialNit,
        nombreCompleto: `${body.inptFinancialName} ${body.inptFinancialFirstLastName} ${body.inptFinancialSecondLastName}${body.inptFinancialMarriedLastName === " " ? ` ${body.inptFinancialMarriedLastName}` : ""}`,
        nombreConyuge: "   ",
        nombres: body.inptFinancialName,
        numeroDocumento: `${body.inptFinancialCI}${body.inptFinancialComplement ? body.inptFinancialComplement : ""}${body.inptFinancialExtent ? body.inptFinancialExtent : ""}`,
        pais: body.inptFinancialCountry,
        plaza: 10,
        profesion: body.inptFinancialProfession,
        referenciasPersonales: "     ",
        telefono: body.inptFinancialPhone,
        telefonoTrabajo: body.inptFinancialWorkPhone,
        tipoDocumento: body.inptFinancialDocument,
        tipoPersona: body.inptFinancialCustomerType,
        usuarioOperacion: body.ipntFinancialUser,
        zona: body.inptFinancialZone,
      };
      const nombreCompleto = `${body.inptFinancialName} ${body.inptFinancialFirstLastName} ${body.inptFinancialSecondLastName}${body.inptFinancialMarriedLastName === " " ? ` ${body.inptFinancialMarriedLastName}` : ""}`;
      console.log(bodyPost);
      const response = await MutationSaveFinancial.mutateAsync(bodyPost);
      const results = response.data;
      if (results.codigo !== "00") {
        return {
          ok: false,
          error: { type: "VALIDATION_ERROR", message: results.errorTecnico ?? results.mensaje },
        };
      }
      return { ok: true, name: nombreCompleto, message: results.mensaje };
    } catch (error) {
      return { ok: false, error: { type: "UNKNOWN_ERROR" } };
    }
  };

  return {
    onSaveInusualCustomer,
    onSaveFinancialCustomer,
    isLoading,
  };
};
