// libraries
import { useEffect, useState } from 'react';
import axios from 'axios';
// constants
import { ENDPOINTS } from 'constants/api';
// helpers
import { getAuthToken } from 'helpers/auth';

export const useImageWithAuth = (filename: string) => {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    let objectUrl: string | null = null;

    const loadImage = async () => {
      try {
        const token = getAuthToken();

        const response = await axios.get(
          `${API_BASE_URL}/${ENDPOINTS.FILES}/${filename}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
            responseType: 'blob',
          },
        );

        objectUrl = URL.createObjectURL(response.data);
        setUrl(objectUrl);
      } catch (error) {
        setUrl(null);
      }
    };

    loadImage();

    return () => {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [filename]);

  return url;
};
