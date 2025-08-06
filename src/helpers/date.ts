// libraries
import {
  format, formatDistanceToNow, parse, parseISO,
} from 'date-fns';
import { ru } from 'date-fns/locale';
// constants
import { DATE_FORMAT } from 'constants/date';

export const formatDate = (date: Date): string => format(
  date,
  DATE_FORMAT,
  { locale: ru },
);

export const parseDate = (dateString: string): Date | null => {
  const parsed = parse(dateString, DATE_FORMAT, new Date(), { locale: ru });

  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const formatPrettyDate = (dateString: string): string => format(parseISO(
  dateString,
), 'd MMMM yyyy', { locale: ru });

export const formatRelativeDate = (dateString: string): string => {
  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) {
    return '';
  }

  return formatDistanceToNow(date, { addSuffix: true, locale: ru });
};

export const getTimestamp = (date: string): number => {
  const timestamp = new Date(date).getTime();

  return Number.isNaN(timestamp) ? 0 : timestamp;
};
