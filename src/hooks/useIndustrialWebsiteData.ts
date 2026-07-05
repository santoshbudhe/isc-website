import { useCallback, useEffect, useState } from 'react';
import { loadIndustrialWebsiteData } from '../services/industrialDataService';
import { IndustrialWebsiteData } from '../types/industrial';

export function useIndustrialWebsiteData(companyId = 'mukramin', homepageId = 'main') {
  const [data, setData] = useState<IndustrialWebsiteData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(() => {
    setLoading(true);
    setError(null);
    return loadIndustrialWebsiteData(companyId, homepageId)
      .then(setData)
      .catch(() => setError('We could not load the website. Please check your internet connection and try again.'))
      .finally(() => setLoading(false));
  }, [companyId, homepageId]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    loadIndustrialWebsiteData(companyId, homepageId)
      .then((result) => {
        if (mounted) setData(result);
      })
      .catch(() => {
        if (mounted) setError('We could not load the website. Please check your internet connection and try again.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [companyId, homepageId]);

  return { data, loading, error, reload };
}
