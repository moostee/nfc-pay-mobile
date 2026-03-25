export type ApiError = {
  code: string;
  message: string;
  detail?: string | null;
};

export type ApiErrorResponse = {
  error: ApiError;
};

export type CreatePaymentIntentRequest = {
  merchantId: string; // uuid
  amount: number;
  currency: string;
  expiresInSeconds: number;
};

export type CreatePaymentIntentResponse = {
  paymentIntentId: string;
  intentToken: string;
  expiresAt: string; // date-time
};

export type ResolvePaymentIntentRequest = {
  intentToken: string;
  deviceId?: string | null;
};

export type ResolvePaymentIntentResponse = {
  paymentIntentId: string;
  merchantId: string;
  amount: number;
  currency: string;
  status: string;
  expiresAt: string;
};

export type ExecutePaymentAttemptRequest = {
  intentToken: string;
  deviceId: string;
  devicePlatform: string;
  appVersion: string;
};

export type ExecutePaymentAttemptResponse = {
  paymentAttemptId: string;
  paymentIntentId: string;
  status: string;
  completedAt?: string | null;
  debitLedgerEntryId?: string | null;
  creditLedgerEntryId?: string | null;
};

export type GetPaymentIntentResponse = {
  id: string;
  merchantId: string;
  amount: number;
  currency: string;
  status: string;
  expiresAt: string;
  createdAt: string;
  paidAt?: string | null;
};

export type GetPaymentAttemptResponse = {
  id: string;
  paymentIntentId: string;
  passengerUserId: string;
  deviceId: string;
  status: string;
  createdAt: string;
  completedAt?: string | null;
  failureReason?: string | null;
};

