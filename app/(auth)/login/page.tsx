import type { ReactElement } from 'react';
import { AssurFlowApp } from '@/components/assurflow/assurflow-app';

export default function LoginRoutePage(): ReactElement {
  return <AssurFlowApp initialPage="login" />;
}
