import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { randomUuid } from '../utils/ids';

import { DEFAULT_ENVIRONMENT, ENVIRONMENTS, type EnvironmentName } from '../config/environments';
import { storage } from './storage';

export type Role = 'driver' | 'passenger';

export type AuthStub = {
  userId: string;
  role: Role;
  merchantId?: string;
};

export type Receipt = {
  id: string; // paymentAttemptId
  paymentIntentId: string;
  status: string;
  completedAt?: string | null;
  debitLedgerEntryId?: string | null;
  creditLedgerEntryId?: string | null;

  merchantId: string;
  amount: number;
  currency: string;
  expiresAt: string;

  createdAt: string; // client time
};

type AppState = {
  environment: EnvironmentName;
  apiBaseUrlOverride?: string;
  auth?: AuthStub;
  deviceId: string;
  receipts: Receipt[];

  setEnvironment: (env: EnvironmentName) => void;
  setApiBaseUrlOverride: (url?: string) => void;
  setAuth: (auth?: AuthStub) => void;
  ensureDeviceId: () => string;
  addReceipt: (receipt: Receipt) => void;
  clearReceipts: () => void;
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      environment: DEFAULT_ENVIRONMENT,
      apiBaseUrlOverride: undefined as string | undefined,
      auth: undefined as AuthStub | undefined,
      deviceId: randomUuid(),
      receipts: [],

      setEnvironment: (environment) => set({ environment }),
      setApiBaseUrlOverride: (apiBaseUrlOverride) => set({ apiBaseUrlOverride }),
      setAuth: (auth) => set({ auth }),
      ensureDeviceId: (): string => {
        const current = get().deviceId;
        if (current) return current;
        const next = randomUuid();
        set({ deviceId: next });
        return next;
      },
      addReceipt: (receipt: Receipt) => set((s) => ({ receipts: [receipt, ...s.receipts].slice(0, 50) })),
      clearReceipts: () => set({ receipts: [] }),
    }),
    {
      name: 'nfcpay-app',
      storage: createJSONStorage(() => storage),
      partialize: (state) => ({
        environment: state.environment,
        apiBaseUrlOverride: state.apiBaseUrlOverride,
        auth: state.auth,
        deviceId: state.deviceId,
        receipts: state.receipts,
      }),
    },
  ),
);

export function getApiBaseUrl(state: Pick<AppState, 'environment' | 'apiBaseUrlOverride'>): string {
  const override = state.apiBaseUrlOverride?.trim();
  if (override) return override.replace(/\/+$/, '');
  return ENVIRONMENTS[state.environment].apiBaseUrl.replace(/\/+$/, '');
}

