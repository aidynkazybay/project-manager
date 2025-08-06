// libraries
import { useState } from 'react';
// hooks
import { useUploadTaskFileMutation } from 'store/services/taskFileApi';
// types
import type { TaskFile } from 'types/task';

type UploadFilesReturn = Promise<{
  successfulUploads: TaskFile[];
  failedUploads: { file: File; reason: unknown }[];
}>;

type UseUploadFilesReturn = {
  uploadFiles: (
    taskId: string,
    files: File[],
    existingFiles?: TaskFile[],
  ) => UploadFilesReturn;
  isUploading: boolean;
};

export const useUploadFiles = (): UseUploadFilesReturn => {
  const [uploadTaskFile] = useUploadTaskFileMutation();
  const [isUploading, setIsUploading] = useState(false);

  const uploadFiles = async (
    taskId: string,
    files: File[],
    existingFiles: TaskFile[] = [],
  ): UploadFilesReturn => {
    setIsUploading(true);

    const existingFileNames = new Set(existingFiles.map((existingFile) => existingFile.originalName));
    const uniqueFilesMap = new Map<string, File>();

    files.forEach((file) => {
      const key = `${file.name}-${file.size}-${file.lastModified}`;

      if (existingFileNames.has(file.name)) {
        return;
      }

      if (!uniqueFilesMap.has(key)) {
        uniqueFilesMap.set(key, file);
      }
    });

    const uniqueFiles = Array.from(uniqueFilesMap.values());

    const uploadPromises = uniqueFiles.map((uniqueFile) => {
      const formData = new FormData();

      formData.append('file', uniqueFile);

      return uploadTaskFile({ taskId, formData }).unwrap();
    });

    const result = await Promise.allSettled(uploadPromises);

    const successfulUploads: TaskFile[] = [];
    const failedUploads: { file: File; reason: unknown }[] = [];

    result.forEach((res, index) => {
      const file = uniqueFiles[index];

      if (res.status === 'fulfilled') {
        successfulUploads.push(res.value);
      } else {
        failedUploads.push({ file, reason: res.reason });
      }
    });

    setIsUploading(false);

    return { successfulUploads, failedUploads };
  };

  return { uploadFiles, isUploading };
};
