'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, CheckCircle, Mail } from 'lucide-react';
import { toast } from 'sonner';
import { BrandLogo } from '@/components/assurflow/brand-logo';
import {
  getFirebaseAuthErrorMessage,
  sendPasswordReset,
} from '@/lib/assurflow/firebase-auth';

export default function ForgetPasswordPage(): React.ReactElement {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setErrorMsg(null);

    if (!email.trim()) {
      const msg = 'Veuillez renseigner votre adresse e-mail.';
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    try {
      await sendPasswordReset(email);
      setIsSubmitted(true);
      toast.success('Instructions de réinitialisation envoyées !');
    } catch (error: unknown) {
      const message = getFirebaseAuthErrorMessage(error);
      setErrorMsg(message);
      toast.error(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex flex-col justify-between px-4 py-8 bg-light-surface">
      <header className="w-full max-w-5xl mx-auto flex items-center justify-between">
        <Link href="/" className="inline-flex items-center gap-2">
          <BrandLogo size="md" />
          <span className="font-headline text-headline-md text-light-primary">AssurFlow</span>
        </Link>
        <Link
          href="/login"
          className="font-label text-label-md text-light-primary hover:underline"
        >
          Retour à la connexion
        </Link>
      </header>

      <main className="w-full max-w-md mx-auto my-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="mb-1">
            <BrandLogo size="lg" />
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Mot de passe oublié
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Recevez un lien de réinitialisation par e-mail
          </p>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="p-3 rounded border border-light-error bg-light-error-container text-light-on-error-container font-body text-body-sm"
          >
            {errorMsg}
          </div>
        )}

        {isSubmitted ? (
          <div className="text-center space-y-4 py-3">
            <div className="w-12 h-12 rounded-full bg-success-container text-on-success-container flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" aria-hidden="true" />
            </div>
            <h2 className="font-headline text-title-md text-light-on-surface">
              E-mail envoyé !
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant leading-relaxed">
              Si un compte est associé à{' '}
              <span className="font-label text-light-on-surface">{email}</span>, vous recevrez un
              e-mail contenant les instructions pour réinitialiser votre mot de passe.
            </p>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-1.5 font-label text-label-lg text-light-primary hover:underline pt-2"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Retour à la connexion</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="reset-email"
                className="font-label text-label-md text-light-on-surface"
              >
                Adresse e-mail
              </label>
              <div className="relative">
                <Mail
                  className="w-4 h-4 text-light-outline absolute left-3.5 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="reset-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="courtier@cabinet.sn"
                  required
                  className="w-full pl-10 pr-4 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-brand-navy/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {isLoading ? (
                <span className="w-4 h-4 border-2 border-light-on-primary border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Envoyer le lien</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </>
              )}
            </button>

            <div className="pt-2 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-1 font-label text-label-md text-light-on-surface-variant hover:text-light-on-surface"
              >
                <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Retour à la connexion</span>
              </Link>
            </div>
          </form>
        )}
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          AssurFlow — Gestion de cabinet d&apos;assurance.
        </p>
      </footer>
    </div>
  );
}
