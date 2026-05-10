import { useState, useEffect } from 'react';
import { supabase } from '@/lib/customSupabaseClient';

const useSupabaseFile = (bucketName, filePath) => {
  const [fileUrl, setFileUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getFileUrl = async () => {
      setLoading(true);
      setError(null);
      
      const { data, error: urlError } = supabase
        .storage
        .from(bucketName)
        .getPublicUrl(filePath);

      if (urlError) {
        console.error('Error getting public URL:', urlError);
        setError(urlError);
        setLoading(false);
        return;
      }

      if (data && data.publicUrl) {
        setFileUrl(data.publicUrl);
      } else {
        const downloadError = new Error('Could not retrieve public URL from Supabase.');
        console.error('Error getting public URL:', downloadError);
        setError(downloadError);
      }
      
      setLoading(false);
    };

    if (bucketName && filePath) {
      getFileUrl();
    } else {
      setLoading(false);
    }

  }, [bucketName, filePath]);

  return { fileUrl, loading, error };
};

export default useSupabaseFile;