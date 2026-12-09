import type { ReactElement } from 'react';
import { AssurFlowApp } from '@/components/assurflow/assurflow-app';

export default function DashboardRoutePage(): ReactElement {
  return <AssurFlowApp initialPage="dashboard" />;
}
