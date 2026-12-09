'use client';

import React from 'react';
import { AppProvider, useApp } from '@/components/assurflow/app-context';
import { AppShell } from '@/components/assurflow/app-shell';
import { AddClientPage } from '@/components/assurflow/pages/add-client-page';
import { AddContractPage } from '@/components/assurflow/pages/add-contract-page';
import { BordereauDetailPage } from '@/components/assurflow/pages/bordereau-detail-page';
import { BordereauxListPage } from '@/components/assurflow/pages/bordereaux-list-page';
import { ClaimDetailPage } from '@/components/assurflow/pages/claim-detail-page';
import { ClaimsListPage } from '@/components/assurflow/pages/claims-list-page';
import { ClientDetailPage } from '@/components/assurflow/pages/client-detail-page';
import { ClientsListPage } from '@/components/assurflow/pages/clients-list-page';
import { ContractsListPage } from '@/components/assurflow/pages/contracts-list-page';
import { CurrentAccountDetailPage } from '@/components/assurflow/pages/current-account-detail-page';
import { CurrentAccountReconciliationPage } from '@/components/assurflow/pages/current-account-reconciliation-page';
import { CurrentAccountsListPage } from '@/components/assurflow/pages/current-accounts-list-page';
import { DashboardPage } from '@/components/assurflow/pages/dashboard-page';
import { DeclareClaimPage } from '@/components/assurflow/pages/declare-claim-page';
import { DocumentsPage } from '@/components/assurflow/pages/documents-page';
import { LandingPage } from '@/components/assurflow/pages/landing-page';
import { LoginPage } from '@/components/assurflow/pages/login-page';
import { RenewalsPage } from '@/components/assurflow/pages/renewals-page';
import { ReportsPage } from '@/components/assurflow/pages/reports-page';
import { SettingsPage } from '@/components/assurflow/pages/settings-page';
import { UpdateClaimPage } from '@/components/assurflow/pages/update-claim-page';
import type { PageId } from '@/types/assurflow';

interface AssurFlowAppProps {
  initialPage?: PageId;
}

const PageRouter: React.FC = () => {
  const { isAuthenticated, page } = useApp();

  if (page === 'landing') {
    return <LandingPage />;
  }

  if (!isAuthenticated || page === 'login') {
    return <LoginPage />;
  }

  const renderPage = (): React.ReactNode => {
    switch (page) {
      case 'dashboard':
        return <DashboardPage />;
      case 'clients':
        return <ClientsListPage />;
      case 'client-new':
        return <AddClientPage />;
      case 'client-detail':
        return <ClientDetailPage />;
      case 'contracts':
        return <ContractsListPage />;
      case 'contract-new':
        return <AddContractPage />;
      case 'renewals':
        return <RenewalsPage />;
      case 'claims':
        return <ClaimsListPage />;
      case 'claim-new':
        return <DeclareClaimPage />;
      case 'claim-detail':
        return <ClaimDetailPage />;
      case 'claim-update':
        return <UpdateClaimPage />;
      case 'current-accounts':
        return <CurrentAccountsListPage />;
      case 'current-account-detail':
        return <CurrentAccountDetailPage />;
      case 'current-account-reconciliation':
        return <CurrentAccountReconciliationPage />;
      case 'bordereaux':
        return <BordereauxListPage />;
      case 'bordereau-detail':
        return <BordereauDetailPage />;
      case 'documents':
        return <DocumentsPage />;
      case 'reports':
        return <ReportsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return <AppShell>{renderPage()}</AppShell>;
};

export function AssurFlowApp({ initialPage = 'landing' }: AssurFlowAppProps): React.ReactElement {
  return (
    <AppProvider initialPage={initialPage}>
      <PageRouter />
    </AppProvider>
  );
}
