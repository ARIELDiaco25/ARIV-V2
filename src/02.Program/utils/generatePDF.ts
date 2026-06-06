import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import dayjs from "dayjs";
import type { GenerateACHBody, GeneratePCCBody, GeneratePDFHeader, GeneratePDFPersonInfo } from "../interfaces/generatePDF";
import { LOGO } from "./log";

export const PDF_MARGIN_X = 5;
export const PDF_BLUE: [number, number, number] = [1, 123, 189];
export const PDF_GRAY: [number, number, number] = [230, 230, 230];

export const text = (value: any) => (value === null || value === undefined || value === "" ? "-" : String(value));

export const configColumns = (numColumns: number, colWidth: number) =>
  Object.fromEntries(Array.from({ length: numColumns }, (_, index) => [index, { cellWidth: colWidth }]));

export const label = (content: string, colSpan = 1): any => ({
  content,
  colSpan,
  styles: {
    fontStyle: "bold",
    fontSize: 6,
    fillColor: PDF_GRAY,
    cellPadding: 0.8,
    valign: "middle",
  },
});

export const value = (content: any, colSpan = 1): any => ({
  content: text(content),
  colSpan,
  styles: {
    fontSize: 6,
    cellPadding: 0.8,
    valign: "middle",
  },
});

export const drawSectionTitle = (
  doc: jsPDF,
  title: string,
  startY: number,
  options?: {
    height?: number;
    fontSize?: number;
    backgroundColor?: [number, number, number];
  },
) => {
  const pageWidth = doc.internal.pageSize.width;
  const height = options?.height ?? 4;
  const fontSize = options?.fontSize ?? 6;
  const backgroundColor = options?.backgroundColor ?? PDF_BLUE;

  doc.setFillColor(...backgroundColor);
  doc.rect(PDF_MARGIN_X, startY, pageWidth - PDF_MARGIN_X * 2, height, "F");

  doc.setFont("helvetica", "bold");
  doc.setFontSize(fontSize);
  doc.setTextColor(255, 255, 255);

  doc.text(title.toUpperCase(), pageWidth / 2, startY + height / 2 + 0.9, {
    align: "center",
  });

  doc.setTextColor(0, 0, 0);

  return startY + height;
};

export const drawBasicHeader = (doc: jsPDF, title: string, subtitle?: string) => {
  const pageWidth = doc.internal.pageSize.width;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("DIACONIA FRIF - IFD", PDF_MARGIN_X, 10);

  doc.setFontSize(11);
  doc.text(title, pageWidth / 2, 10, { align: "center" });

  doc.setFontSize(7);
  doc.text(`NIT: 1020601026`, PDF_MARGIN_X, 15);

  if (subtitle) {
    doc.text(subtitle, pageWidth / 2, 15, { align: "center" });
  }

  doc.line(PDF_MARGIN_X, 18, pageWidth - PDF_MARGIN_X, 18);

  return 22;
};

const loadImageAsDataUrl = async (url?: string): Promise<string | null> => {
  if (!url) return null;

  try {
    const response = await fetch(url);
    const blob = await response.blob();

    return await new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === "string" ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
};

export const drawInstitutionalHeader = async (
  doc: jsPDF,
  title: string,
  header?: GeneratePDFHeader,
): Promise<number> => {
  const pageWidth = doc.internal.pageSize.width;
  const logo = LOGO || (await loadImageAsDataUrl(header?.logoUrl));

  if (logo) {
    doc.addImage(logo, logo.includes("image/jpeg") ? "JPEG" : "PNG", 10, 5, 45, 12);
  }

  const labelX = pageWidth - 58;
  const valueX = pageWidth - 10;
  const rightRows = [
    ["F.IMPRESION:", dayjs().format("DD/MM/YYYY HH:mm:ss")],
    ["ENTIDAD:", header?.entidad ?? "DIACONIA FRIF - IFD"],
    ["NIT:", header?.nit ?? "1020601026"],
    ["EMITIDO POR:", header?.emitidoPor ?? "-"],
    ["AGENCIA:", header?.agencia ?? "-"],
    ["MODULO:", header?.modulo ?? "NEGOCIOS"],
  ];

  doc.setFontSize(5.5);
  rightRows.forEach(([labelText, valueText], index) => {
    const y = 8 + index * 3.2;
    doc.setFont("helvetica", "bold");
    doc.text(labelText, labelX, y);
    doc.setFont("helvetica", "normal");
    doc.text(doc.splitTextToSize(valueText, 34), valueX, y, {
      align: "right",
      maxWidth: 34,
    });
  });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(title, pageWidth / 2, 35, { align: "center" });
  doc.line(PDF_MARGIN_X, 41, pageWidth - PDF_MARGIN_X, 41);

  return 45;
};

export const drawPccHeader = (doc: jsPDF): number => {
  const pageWidth = doc.internal.pageSize.width;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("FORMULARIO PCC-01", 10, 22);

  doc.setFontSize(12);
  doc.text("UNIDAD DE INVESTIGACIONES FINANCIERAS", pageWidth / 2, 22, { align: "center" });
  doc.text("INFORMACION SOBRE OPERACIONES FINANCIERAS", pageWidth / 2, 28, { align: "center" });

  doc.setFontSize(11);
  doc.text("POLITICA CONOZCA A SU", pageWidth - 72, 22);
  doc.text("CLIENTE ART.25, INCISO (Q),", pageWidth - 72, 28);
  doc.text("D.S. 4904", pageWidth - 72, 34);

  return 42;
};

const personRows = (person: Partial<GeneratePDFPersonInfo>) => [
  [`Nombre Completo: ${text(person.nombreCompleto)}`, `Tipo Persona: ${text(person.tipoPersona)}`],
  [
    `Tipo Documento Identidad: ${text(person.tipoDocumento)}`,
    `Numero/Comp/Ext Doc. Identidad: ${text(person.documentoIdentidad)}`,
  ],
  [`Estado Civil: ${text(person.estadoCivil)}`, `Profesion: ${text(person.profesion)}`],
  [`Actividad Economica: ${text(person.actividadEconomica)}`],
  [`Nacionalidad: ${text(person.nacionalidad)}`, `Pais de Residencia: ${text(person.paisResidencia)}`],
  [`Ciudad: ${text(person.ciudad)}`, `Telefonos: ${text(person.telefonos)}`],
  [`Direccion: ${text(person.direccion)}`, `Zona: ${text(person.zona)}`],
  [`Empresa donde trabaja: ${text(person.empresaTrabajo)}`, `Cargo: ${text(person.cargo)}`],
  [`Direccion de Trabajo: ${text(person.direccionTrabajo)}`],
];

export const drawTable = (doc: jsPDF, startY: number, body: any[][], columns = 12) => {
  const pageWidth = doc.internal.pageSize.width;
  const tableWidth = pageWidth - PDF_MARGIN_X * 2;

  autoTable(doc, {
    startY,
    margin: { left: PDF_MARGIN_X, right: PDF_MARGIN_X },
    tableWidth,
    theme: "grid",
    styles: {
      fontSize: 6,
      cellPadding: 0.6,
      valign: "middle",
      lineWidth: 0.1,
    },
    columnStyles: configColumns(columns, tableWidth / columns),
    body,
  });

  return (doc as any).lastAutoTable.finalY;
};

export const generarComprobanteAch = async (data: GenerateACHBody) => {
  const doc = new jsPDF("p", "mm", "letter");
  const pageWidth = doc.internal.pageSize.width;

  let y = await drawInstitutionalHeader(doc, "COMPROBANTE DE TRANSFERENCIA ACH", data.header);

  y = drawSectionTitle(doc, "DATOS GENERALES", y);

  y = drawTable(doc, y, [
    [
      label("Nro. Transacción", 2),
      value(data.numeroTransaccion, 4),
      label("Trace Number", 2),
      value(data.traceNumber, 4),
    ],

    [label("Cuenta Origen", 2), value(data.cuentaOrigen, 4), label("Cuenta Destino", 2), value(data.cuentaDestino, 4)],

    [label("Nombre Destino", 2), value(data.nombreDestino, 4), label("Banco Destino", 2), value(data.bancoDestino, 4)],

    [label("Moneda", 2), value(data.moneda, 4), label("Importe", 2), value(data.importe, 4)],

    [label("Glosa", 2), value(data.glosa, 10)],

    [label("Origen Fondos", 2), value(data.origenFondos, 10)],

    [label("Destino Fondos", 2), value(data.destinoFondos, 10)],

    [label("Estado", 2), value(data.estadoDescripcion, 4), label("Usuario", 2), value(data.usuarioOperacion, 4)],
  ]);

  y += 24;
  const signatureWidth = 70;
  const signatureX = (pageWidth - signatureWidth) / 2;
  doc.setDrawColor(0, 0, 0);
  doc.line(signatureX, y, signatureX + signatureWidth, y);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.text("Firma del cliente", pageWidth / 2, y + 5, { align: "center" });

  doc.save(`COMPROBANTE_ACH_${data.numeroTransaccion}.pdf`);
};

export const generarFormularioPcc01 = (data: GeneratePCCBody) => {
  const doc = new jsPDF("l", "mm", "letter");
  const esDineroPropio = String(data.dineroPropio).trim().toUpperCase() === "SI";

  let y = drawPccHeader(doc);

  y = drawSectionTitle(doc, "1. INFORMACION DEL SUJETO OBLIGADO REPORTANTE", y);
  autoTable(doc, {
    startY: y,
    theme: "plain",
    margin: { left: 10, right: 10 },
    styles: { fontSize: 7, cellPadding: { top: 1.4, right: 1, bottom: 1.4, left: 1 } },
    body: [
      [
        `Razón Social: ${text(data.razonSocial || "DIACONIA FRIF - IFD")}`,
        `Fecha: ${text(data.fecha)}`,
        `Nro.Form.PCC: ${text(data.numeroFormulario)}`,
      ],
      [
        `NIT: ${text(data.nit || "1020601026")}`,
        `Oficina/Agencia: ${text(data.agencia)}`,
        `Ciudad: ${text(data.ciudadAgencia)}`,
      ],
      [`Dirección Agencia: ${text(data.direccionAgencia)}`],
    ],
  });

  y = (doc as any).lastAutoTable.finalY + 2;

  y = drawSectionTitle(doc, "2. INFORMACION PERSONA QUE DECLARA EL FORMULARIO", y);
  autoTable(doc, {
    startY: y,
    theme: "plain",
    margin: { left: 10, right: 10 },
    styles: { fontSize: 7, cellPadding: { top: 1.2, right: 1, bottom: 1.2, left: 1 } },
    body: personRows(data),
  });

  y = (doc as any).lastAutoTable.finalY + 2;

  y = drawSectionTitle(doc, "3. INFORMACION DEL BENEFICIARIO ECONOMICO", y);
  autoTable(doc, {
    startY: y,
    theme: "plain",
    margin: { left: 10, right: 10 },
    styles: { fontSize: 7, cellPadding: { top: 1.2, right: 1, bottom: 1.2, left: 1 } },
    body: [[`El dinero de la presente operación es de su propiedad?: ${esDineroPropio ? "Si" : "No"}`]],
  });

  y = (doc as any).lastAutoTable.finalY + 2;

  if (!esDineroPropio && data.beneficiarioEconomico) {
    autoTable(doc, {
      startY: y,
      theme: "plain",
      margin: { left: 10, right: 10 },
      styles: { fontSize: 7, cellPadding: { top: 1.2, right: 1, bottom: 1.2, left: 1 } },
      body: personRows(data.beneficiarioEconomico),
    });

    y = (doc as any).lastAutoTable.finalY + 2;
  }

  y = drawSectionTitle(doc, "4. DATOS DE LA OPERACION QUE GENERA EL FORMULARIO", y);
  autoTable(doc, {
    startY: y,
    theme: "grid",
    margin: { left: 10, right: 10 },
    styles: { fontSize: 6.5, cellPadding: 1 },
    headStyles: {
      fillColor: [31, 184, 145],
      textColor: [255, 255, 255],
      fontStyle: "bold",
    },
    head: [
      [
        "Tipo Trans",
        "Equivalente $us",
        "Nro Transacción",
        "Importe Trans.",
        "Lugar",
        "Día/Mes",
        "Módulo",
        "Cuenta Origen",
        "Cuenta Destino",
      ],
    ],
    body: [
      [
        text(data.tipoTransaccion),
        text(data.importeUsd),
        text(data.numeroTransaccion),
        text(data.importeOriginal),
        text(data.lugar),
        text(data.diaMes),
        text(data.modulo),
        text(data.cuentaOrigen),
        text(data.cuentaDestino),
      ],
    ],
  });

  y = (doc as any).lastAutoTable.finalY + 2;

  autoTable(doc, {
    startY: y + 1,
    theme: "plain",
    margin: { left: 10, right: 10 },
    styles: {
      fontSize: 7,
      cellPadding: { top: 1.5, right: 1.5, bottom: 1.5, left: 1.5 },
      valign: "middle",
    },
    body: [
      [
        {
          content: "Origen de los Recursos:",
          styles: { fontStyle: "bold", cellWidth: 40 },
        },
        { content: text(data.origenFondos) },
      ],
      [
        {
          content: "Destino de los Recursos:",
          styles: { fontStyle: "bold", cellWidth: 40 },
        },
        { content: text(data.destinoFondos) },
      ],
    ],
  });

  y = (doc as any).lastAutoTable.finalY + 5;

  autoTable(doc, {
    startY: y,
    theme: "grid",
    margin: { left: 10, right: 10 },
    styles: { fontSize: 6.5, cellPadding: 2, minCellHeight: 18 },
    body: [
      [
        "Firma del Declarante\n\nNombre Completo o Razón Social\n" + text(data.nombreCompleto),
        "Firma del Funcionario Receptor del Formulario\n\nNombre Completo\n" + text(data.funcionarioReceptor),
        "Firma del Funcionario Supervisor\n\nNombre Completo\n" + text(data.funcionarioSupervisor),
      ],
    ],
  });

  doc.save(`PCC01_${data.numeroFormulario ?? data.numeroTransaccion}.pdf`);
};
