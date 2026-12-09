'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged } from 'firebase/auth';
import type { User } from 'firebase/auth';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import posthog from '@/instrumentation-client';
import { getFirebaseAuth, isFirebaseConfigured } from '@/config/firbase';
import { Button } from '@/components/ui/button';
import {
  getFirebaseAuthErrorMessage,
  isPopupClosedError,
  loginWithGooglePopup,
  persistBrowserAuthSession,
} from '@/lib/assurflow/firebase-auth';

export function PostHogAuthSync(): null {
  const hasResolvedAuth = useRef(false);
  const identifiedUserId = useRef<string | null>(null);

  useEffect(() => {
    if (!isFirebaseConfigured()) return;

    const auth = getFirebaseAuth();
    const hasPostHog = Boolean(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN);

    return onAuthStateChanged(auth, (user) => {
      if (!hasPostHog) {
        hasResolvedAuth.current = true;
        return;
      }

      if (user) {
        if (identifiedUserId.current === user.uid) {
          hasResolvedAuth.current = true;
          return;
        }

        if (identifiedUserId.current) {
          posthog.reset();
        }

        posthog.identify(user.uid, {
          email: user.email ?? undefined,
          name: user.displayName ?? undefined,
        });
        identifiedUserId.current = user.uid;
      } else if (hasResolvedAuth.current && identifiedUserId.current) {
        posthog.reset();
        identifiedUserId.current = null;
      }

      hasResolvedAuth.current = true;
    });
  }, []);

  return null;
}

export interface GoogleAuthButtonProps {
  text?: string;
  className?: string;
  redirectTo?: string;
  disabled?: boolean;
  onSuccess?: (user: User) => void | Promise<void>;
  onError?: (message: string) => void;
}

export default function GoogleAuthButton({
  text = 'Continuer avec Google',
  className = '',
  redirectTo = '/app',
  disabled = false,
  onSuccess,
  onError,
}: GoogleAuthButtonProps): React.ReactElement {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLoginWithGoogle = async (): Promise<void> => {
    if (!isFirebaseConfigured()) {
      const msg =
        "Firebase n'est pas configuré. Vérifiez les variables NEXT_PUBLIC_FIREBASE_* dans .env.";
      toast.error(msg);
      onError?.(msg);
      return;
    }

    try {
      setIsLoading(true);
      const result = await loginWithGooglePopup();
      await persistBrowserAuthSession(result.user);
      toast.success('Connexion Google réussie !');

      if (onSuccess) {
        await onSuccess(result.user);
      } else {
        router.push(redirectTo);
      }
    } catch (error: unknown) {
      if (isPopupClosedError(error)) {
        return;
      }
      console.error('Erreur Google Auth:', error);
      const message = getFirebaseAuthErrorMessage(error);
      toast.error(message, { duration: 6000 });
      onError?.(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      onClick={handleLoginWithGoogle}
      disabled={isLoading || disabled}
      className={`w-full flex items-center justify-center gap-3 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest hover:bg-light-surface-container-low text-light-on-surface font-label text-label-lg transition-colors ${className}`}
    >
      {isLoading ? (
        <Loader2 className="w-5 h-5 animate-spin text-light-primary" aria-hidden="true" />
      ) : (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 48 48"
          className="w-5 h-5 shrink-0"
          aria-hidden="true"
        >
          <path
            fill="#FFC107"
            d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z"
          />
          <path
            fill="#FF3D00"
            d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z"
          />
          <path
            fill="#4CAF50"
            d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z"
          />
          <path
            fill="#1976D2"
            d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z"
          />
        </svg>
      )}
      <span>{isLoading ? 'Connexion en cours...' : text}</span>
    </Button>
  );
}
