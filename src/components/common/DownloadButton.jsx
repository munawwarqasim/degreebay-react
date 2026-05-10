import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import { supabase } from '@/lib/customSupabaseClient';

const DownloadButton = ({ fileUrl, fileName, isSupabase, bucket, path }) => {
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const brochureFolderUrl = 'https://drive.google.com/drive/folders/1SwMgj8116srAaJgbrzhYdssR1WZ4QzCP';

  const handleDownload = async () => {
    setLoading(true);
    try {
      // Always redirect to the main Google Drive folder
      const link = document.createElement('a');
      link.href = brochureFolderUrl;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
    } catch (error) {
      console.error("Download failed:", error);
      toast({
        title: "Download Failed",
        description: "Could not open the brochure folder. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      className="inline-flex items-center justify-center rounded-md border border-primary/50 bg-primary/10 px-4 py-2 text-sm font-medium text-primary hover:bg-primary/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-card focus:ring-primary transition-all duration-200"
      onClick={handleDownload}
      disabled={loading}
    >
      {loading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <Download className="mr-2 h-5 w-5" />
      )}
      {loading ? 'Loading...' : 'Download'}
    </button>
  );
};

export default DownloadButton;