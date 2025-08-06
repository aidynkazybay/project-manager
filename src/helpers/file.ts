import type { TaskFile } from 'types/task';

const IMAGE_EXTENSIONS: string[] = [
  'jpg',
  'jpeg',
  'png',
  'gif',
  'bmp',
  'webp',
  'svg',
];

const REVOKE_URL_TIMEOUT = 1000;

export const getExtension = (filename: string): string | undefined => filename.split('.').pop()?.toLowerCase();

export const isImage = (filename: string): boolean => IMAGE_EXTENSIONS.includes(getExtension(filename) ?? '');

export const isImageFile = (file: File | TaskFile | string): boolean => {
  if (typeof file === 'string') {
    return isImage(file);
  }

  if (file instanceof File) {
    return file.type.startsWith('image/');
  }

  return isImage(file.filename);
};

export const isDuplicateFile = (a: File, b: File): boolean => a.name === b.name
  && a.size === b.size
  && a.lastModified === b.lastModified;

export const getUniqueFiles = (existing: File[], incoming: File[]) => incoming.filter(
  (incomingFile) => !existing.some((existingFile) => isDuplicateFile(existingFile, incomingFile)),
);

export const splitFilesByType = <T extends File | TaskFile | string>(files: T[]) => {
  const imageFiles: T[] = [];
  const nonImageFiles: T[] = [];

  files.forEach((file) => {
    if (isImageFile(file)) {
      imageFiles.push(file);
    } else {
      nonImageFiles.push(file);
    }
  });

  return { imageFiles, nonImageFiles };
};

export const downloadBlobUrl = (url: string, filename: string) => {
  const link = document.createElement('a');

  link.href = url;
  link.download = filename;

  document.body.appendChild(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), REVOKE_URL_TIMEOUT);
};
