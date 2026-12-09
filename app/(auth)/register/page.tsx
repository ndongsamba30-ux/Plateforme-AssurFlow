'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, Eye, EyeOff, Lock, Mail, Phone, User } from 'lucide-react';
import { toast } from 'sonner';
import GoogleAuthButton from '@/components/google-auth';
import { BrandLogo } from '@/components/assurflow/brand-logo';
import {
  getFirebaseAuthErrorMessage,
  persistBrowserAuthSession,
  registerWithEmailPassword,
} from '@/lib/assurflow/firebase-auth';

export default function RegisterPage(): React.ReactElement {
  const router = useRouter();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.email.trim() || !formData.password || !formData.firstName.trim()) {
      const msg = 'Veuillez remplir tous les champs obligatoires.';
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (formData.password.length < 6) {
      const msg = 'Le mot de passe doit contenir au moins 6 caractères.';
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      const msg = 'Les mots de passe ne correspondent pas.';
      setErrorMsg(msg);
      toast.error(msg);
      return;
    }

    setIsLoading(true);
    try {
      const displayName = `${formData.firstName} ${formData.lastName}`.trim();
      const credential = await registerWithEmailPassword({
        email: formData.email,
        password: formData.password,
        displayName,
      });

      await persistBrowserAuthSession(credential.user);
      toast.success('Compte créé avec succès !');
      router.push('/app');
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
          Déjà inscrit ? Se connecter
        </Link>
      </header>

      <main className="w-full max-w-md mx-auto my-8 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col items-center text-center gap-1.5">
          <div className="mb-1">
            <BrandLogo size="lg" />
          </div>
          <h1 className="font-headline text-headline-lg text-light-on-surface">
            Créer un compte
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Rejoignez AssurFlow pour piloter votre cabinet d&apos;assurance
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

        <GoogleAuthButton
          text="S'inscrire avec Google"
          redirectTo="/app"
          disabled={isLoading}
          onError={(msg) => setErrorMsg(msg)}
        />

        <div className="relative flex items-center">
          <div className="flex-grow border-t border-light-outline-variant" />
          <span className="px-3 font-label text-label-sm uppercase text-light-on-surface-variant">
            ou par e-mail
          </span>
          <div className="flex-grow border-t border-light-outline-variant" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="register-firstName"
                className="font-label text-label-md text-light-on-surface"
              >
                Prénom *
              </label>
              <div className="relative">
                <User
                  className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  id="register-firstName"
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="Moussa"
                  required
                  className="w-full pl-9 pr-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="register-lastName"
                className="font-label text-label-md text-light-on-surface"
              >
                Nom
              </label>
              <input
                id="register-lastName"
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Diallo"
                className="w-full px-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="register-email"
              className="font-label text-label-md text-light-on-surface"
            >
              Adresse e-mail *
            </label>
            <div className="relative">
              <Mail
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="register-email"
                type="email"
                name="email"
                autoComplete="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="moussa.diallo@teranga-assur.sn"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="register-phone"
              className="font-label text-label-md text-light-on-surface"
            >
              Téléphone
            </label>
            <div className="relative">
              <Phone
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="register-phone"
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+221 77 458 12 90"
                className="w-full pl-9 pr-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="register-password"
              className="font-label text-label-md text-light-on-surface"
            >
              Mot de passe *
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="register-password"
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete="new-password"
                minLength={6}
                value={formData.password}
                onChange={handleChange}
                placeholder="Minimum 6 caractères"
                required
                className="w-full pl-9 pr-10 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={
                  showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-light-outline hover:text-light-on-surface"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="register-confirmPassword"
              className="font-label text-label-md text-light-on-surface"
            >
              Confirmer le mot de passe *
            </label>
            <div className="relative">
              <Lock
                className="w-4 h-4 text-light-outline absolute left-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                id="register-confirmPassword"
                type={showPassword ? 'text' : 'password'}
                name="confirmPassword"
                autoComplete="new-password"
                minLength={6}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
                className="w-full pl-9 pr-3 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:outline-none focus:border-light-primary focus:ring-2 focus:ring-light-primary/20 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full mt-2 py-3 px-4 rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-brand-navy/90 transition-colors flex items-center justify-center gap-2 disabled:opacity-60"
          >
            {isLoading ? (
              <span className="w-4 h-4 border-2 border-light-on-primary border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Créer mon compte</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </>
            )}
          </button>
        </form>

        <div className="pt-4 border-t border-light-outline-variant text-center font-body text-body-sm text-light-on-surface-variant">
          Vous avez déjà un compte ?{' '}
          <Link href="/login" className="text-light-primary font-label hover:underline">
            Se connecter
          </Link>
        </div>
      </main>

      <footer className="w-full max-w-5xl mx-auto text-center">
        <p className="font-body text-body-sm text-light-on-surface-variant">
          AssurFlow — Gestion de cabinet d&apos;assurance.
        </p>
      </footer>
    </div>
  );
}
