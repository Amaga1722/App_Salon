import { parse, formatISO, parseISO, format, isValid } from 'date-fns';
import es from 'date-fns/locale/es';

export function convertToISO(strDate) {
  const newDate = parse(strDate, 'dd/MM/yyyy', new Date());
  return formatISO(newDate);
}

export function displayDate(date) {
  if (!date) return 'Fecha no disponible';
  try {
    const newDate = parseISO(date);
    if (!isValid(newDate)) return 'Fecha inválida';
    const formattedDate = format(newDate, 'PPPP', { locale: es });
    return formattedDate;
  } catch (error) {
    console.error('Error al formatear fecha:', date, error);
    return 'Error en fecha';
  }
}

export function convertToDDMMYYYY(isoDate) {
  const newDate = new Date(isoDate);
  const formattedDate = format(newDate, 'dd/MM/yyyy');
  return formattedDate;
}
