// libraries
import { useState } from 'react';
import type { FieldValues } from 'react-hook-form';
// components
import FileInputDropzone from 'components/shared/Form/FileInput/Dropzone';
import FileInputFiles from 'components/shared/Form/FileInput/Files';
import FileInputGroup from 'components/shared/Form/FileInput/Group';
import FileInputImages from 'components/shared/Form/FileInput/Images';
import FormControl from 'components/shared/Form/FormControl';
import ImagePreview from 'components/shared/ImagePreview';
// helpers
import { getUniqueFiles, isDuplicateFile, splitFilesByType } from 'helpers/file';
// types
import type { FormFieldProps } from 'types/form';

const FileInput = <TFieldValues extends FieldValues>({
  accept,
  className,
  disabled,
  label,
  name,
}: FormFieldProps<TFieldValues>) => {
  const [files, setFiles] = useState<File[]>([]);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);

  const { imageFiles, nonImageFiles } = splitFilesByType<File>(files);

  const updateFiles = (
    newFiles: File[],
    onChange: (files: File[]) => void,
  ) => {
    setFiles(newFiles);
    onChange(newFiles);
  };

  const handleAddFiles = (
    incoming: FileList | File[],
    onChange: (files: File[]) => void,
  ) => {
    const newFiles = Array.from(incoming);
    const updated = [...files, ...getUniqueFiles(files, newFiles)];

    updateFiles(updated, onChange);
  };

  const handleDeleteFile = (
    target: File,
    onChange: (files: File[]) => void,
  ) => {
    const updated = files.filter((file) => !isDuplicateFile(file, target));

    updateFiles(updated, onChange);
  };

  const handleClosePreview = () => setPreviewSrc(null);

  const renderImageFiles = (onChange: (files: File[]) => void) => {
    if (!imageFiles.length) {
      return null;
    }

    return (
      <FileInputGroup title="Загруженные изображения">
        <FileInputImages
          files={imageFiles}
          onDelete={(file) => handleDeleteFile(file, onChange)}
          onPreview={setPreviewSrc}
        />
      </FileInputGroup>
    );
  };

  const renderNonImageFiles = (onChange: (files: File[]) => void) => {
    if (!nonImageFiles.length) {
      return null;
    }

    return (
      <FileInputGroup title="Загруженные файлы">
        <FileInputFiles
          files={nonImageFiles}
          onDelete={(file) => handleDeleteFile(file, onChange)}
        />
      </FileInputGroup>
    );
  };

  const renderPreview = () => {
    if (!previewSrc) {
      return null;
    }

    return <ImagePreview downloadable onClose={handleClosePreview} src={previewSrc} />;
  };

  return (
    <FormControl className={className} label={label} name={name}>
      {({ field: { id, onChange } }) => (
        <div className="file-input-wrapper">
          <FileInputDropzone
            accept={accept}
            disabled={disabled}
            id={id}
            onDropFiles={(file) => handleAddFiles(file, onChange)}
          />

          {renderImageFiles(onChange)}
          {renderNonImageFiles(onChange)}
          {renderPreview()}
        </div>
      )}
    </FormControl>
  );
};

export default FileInput;
