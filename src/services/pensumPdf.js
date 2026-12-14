// Generador ligero de ficha resumen en formato PDF (PDF 1.4 / WinAnsiEncoding)

function toWinAnsiSafe(text) {
  return String(text ?? '')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/[–—]/g, '-')
    .replace(/•/g, '-')
    .replace(/[^\x20-\xFF]/g, ' ');
}

function escapePdfString(text) {
  return toWinAnsiSafe(text)
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text, maxChars = 84) {
  const words = toWinAnsiSafe(text).trim().split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildContentPages(programa) {
  const rows = [];

  const pushWrapped = (text, opts = {}) => {
    const { bold = false, size = 10, indent = 0, maxChars = 82, gapAfter = 4 } = opts;
    const wrapped = wrapText(text, maxChars);
    wrapped.forEach((line) => {
      rows.push({ text: line, bold, size, indent, spaceAfter: 3 });
    });
    if (gapAfter > 0 && rows.length > 0) {
      rows[rows.length - 1].spaceAfter += gapAfter;
    }
  };

  pushWrapped('INSTITUTO NACIONAL DE ESTUDIOS TECNICOS (INET - SANTA MARTA)', {
    bold: true,
    size: 11,
    gapAfter: 2,
  });
  pushWrapped('INET Digital - Ficha Resumen de Pensum Academico', {
    size: 9,
    gapAfter: 10,
  });

  pushWrapped(programa.nombre, { bold: true, size: 15, maxChars: 54, gapAfter: 4 });
  pushWrapped(`Categoria: ${programa.categoria} | Area: ${programa.area}`, {
    bold: true,
    size: 10,
    gapAfter: 6,
  });
  pushWrapped(`Duracion: ${programa.duracion}`, { size: 10, gapAfter: 3 });
  pushWrapped(`Modalidad: ${programa.modalidad}`, { size: 10, gapAfter: 6 });
  pushWrapped(programa.resumen, { size: 10, gapAfter: 10 });

  pushWrapped('PLAN DE ESTUDIOS', { bold: true, size: 12, gapAfter: 6 });
  programa.planEstudios.forEach((bloque) => {
    pushWrapped(bloque.titulo, { bold: true, size: 10, gapAfter: 2 });
    if (bloque.detalle) {
      pushWrapped(bloque.detalle, { size: 9, indent: 10, maxChars: 78, gapAfter: 3 });
    }
    bloque.materias.forEach((materia) => {
      pushWrapped(`- ${materia}`, { size: 10, indent: 14, maxChars: 76, gapAfter: 1 });
    });
    if (rows.length > 0) rows[rows.length - 1].spaceAfter += 6;
  });

  pushWrapped('INVERSION ACADEMICA', { bold: true, size: 12, gapAfter: 4 });
  if (programa.inversion?.nota) {
    pushWrapped(programa.inversion.nota, { size: 9, gapAfter: 4 });
  }
  programa.inversion?.items?.forEach((item) => {
    pushWrapped(`- ${item.concepto}: ${item.valor} (${item.detalle})`, {
      size: 10,
      indent: 10,
      maxChars: 78,
      gapAfter: 2,
    });
  });
  if (rows.length > 0) rows[rows.length - 1].spaceAfter += 6;

  pushWrapped('REQUISITOS DE INSCRIPCION', { bold: true, size: 12, gapAfter: 4 });
  programa.requisitos?.forEach((req) => {
    pushWrapped(`- ${req}`, { size: 10, indent: 10, maxChars: 78, gapAfter: 2 });
  });
  if (rows.length > 0) rows[rows.length - 1].spaceAfter += 10;

  pushWrapped(
    'Contacto: Calle 11 #21-40 Barrio Los Olivos, Santa Marta | WhatsApp: 313 603 2938 | institutonacionaldeestetica@hotmail.com | @inetsantamarta',
    { size: 8, maxChars: 92, gapAfter: 0 }
  );

  // Paginate rows into A4/Letter pages (612 x 792 pt)
  const pages = [];
  let currentCommands = [];
  let y = 740;

  const startHeader = (cmds) => {
    cmds.push('0.051 0.580 0.533 rg'); // #0D9488 accent bar
    cmds.push('50 765 512 4 re f');
    cmds.push('0.067 0.094 0.153 rg'); // #111827 text
  };

  startHeader(currentCommands);

  for (const row of rows) {
    const lineHeight = row.size + 4;
    if (y - lineHeight < 55) {
      pages.push(currentCommands.join('\n'));
      currentCommands = [];
      startHeader(currentCommands);
      y = 740;
    }

    const font = row.bold ? '/F2' : '/F1';
    const x = 50 + row.indent;
    currentCommands.push('BT');
    currentCommands.push(`${font} ${row.size} Tf`);
    currentCommands.push(`1 0 0 1 ${x} ${y} Tm`);
    currentCommands.push(`(${escapePdfString(row.text)}) Tj`);
    currentCommands.push('ET');

    y -= lineHeight + row.spaceAfter;
  }

  pages.push(currentCommands.join('\n'));
  return pages;
}

function buildPdfBytes(programa) {
  const pageStreams = buildContentPages(programa);
  const objects = [];

  // 1: Catalog, 2: Pages, 3: Regular Font, 4: Bold Font
  const pageObjectIds = [];
  let nextId = 5;

  pageStreams.forEach(() => {
    pageObjectIds.push(nextId);
    nextId += 2; // page obj + content obj
  });

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(
    `2 0 obj\n<< /Type /Pages /Kids [${pageObjectIds
      .map((id) => `${id} 0 R`)
      .join(' ')}] /Count ${pageObjectIds.length} >>\nendobj\n`
  );
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n'
  );
  objects.push(
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>\nendobj\n'
  );

  pageStreams.forEach((streamContent, idx) => {
    const pageId = pageObjectIds[idx];
    const contentId = pageId + 1;
    objects.push(
      `${pageId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>\nendobj\n`
    );
    objects.push(
      `${contentId} 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`
    );
  });

  let pdf = '%PDF-1.4\n';
  const offsets = [0];

  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i += 1) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i += 1) {
    bytes[i] = pdf.charCodeAt(i) & 0xff;
  }
  return bytes;
}

export function descargarPensumPdf(programa) {
  const bytes = buildPdfBytes(programa);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `Pensum-${programa.id}-INET.pdf`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
