import type { AppConfig, CmsData } from '@/lib/types';

const DEFAULT_APP_CONFIG: AppConfig = {
  variant: 'v1',
  palette: 'default'
};

export async function getServerConfig(): Promise<CmsData<AppConfig>> {
  return {
    page: 'admin',
    section: 'config',
    data: DEFAULT_APP_CONFIG
  };
}