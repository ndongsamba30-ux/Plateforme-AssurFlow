import type { ReactElement } from 'react';
import { AssurFlowApp } from '@/components/assurflow/assurflow-app';

export default function AppWorkspacePage(): ReactElement {
  return <AssurFlowApp initialPage="dashboard" />;
}
