'use client';

import React from 'react';
import { AppProvider, useApp } from '@/components/assurflow/app-context';
import { AppShell } from '@/components/assurflow/app-shell';
import { AddClientPage } from '@/components/assurflow/pages/add-client-page';
import { AddContractPage } from '@/components/assurflow/pages/add-contract-page';
import { ClaimDetailPage } from '@/components/assurflow/pages/claim-detail-page';
import { ClaimsListPage } from '@/components/assurflow/pages/claims-list-page';
import { ClientDetailPage } from '@/components/assurflow/pages/client-detail-page';
import { ClientsListPage } from '@/components/assurflow/pages/clients-list-page';
import { ContractsListPage } from '@/components/assurflow/pages/contracts-list-page';
import { CurrentAccountDetailPage } from '@/components/assurflow/pages/current-account-detail-page';
import { CurrentAccountsListPage } from '@/components/assurflow/pages/current-accounts-list-page';
import { DashboardPage } from '@/components/assurflow/pages/dashboard-page';
import { DataImportPage } from '@/components/assurflow/pages/data-import-page';
import { DeclareClaimPage } from '@/components/assurflow/pages/declare-claim-page';
import { DocumentsPage } from '@/components/assurflow/pages/documents-page';
import { LandingPage } from '@/components/assurflow/pages/landing-page';
import { LoginPage } from '@/components/assurflow/pages/login-page';
import { ProductionExportPage } from '@/components/assurflow/pages/production-export-page';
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
      case 'production-export':
      case 'bordereaux':
        return <ProductionExportPage />;
      case 'data-import':
        return <DataImportPage />;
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

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render(): React.ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-light-surface flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 text-center flex flex-col items-center gap-3">
            <h1 className="font-headline text-title-lg text-light-on-surface">
              Une erreur d&apos;affichage est survenue
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Rechargez la page pour restaurer l&apos;affichage normal de votre espace AssurFlow.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 rounded bg-light-primary text-light-on-primary font-label text-label-md"
            >
              Recharger l&apos;application
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export function AssurFlowApp({ initialPage = 'landing' }: AssurFlowAppProps): React.ReactElement {
  return (
    <AppErrorBoundary>
      <AppProvider initialPage={initialPage}>
        <PageRouter />
      </AppProvider>
    </AppErrorBoundary>
  );
}
