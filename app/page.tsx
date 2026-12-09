import type { ReactElement } from 'react';
import { AssurFlowApp } from '@/components/assurflow/assurflow-app';

export default function HomePage(): ReactElement {
  return <AssurFlowApp initialPage="landing" />;
}
