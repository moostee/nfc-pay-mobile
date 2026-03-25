import { randomUuid } from '../utils/ids';

import type {
  ApiErrorResponse,
  CreatePaymentIntentRequest,
  CreatePaymentIntentResponse,
  ExecutePaymentAttemptRequest,
  ExecutePaymentAttemptResponse,
  GetPaymentAttemptResponse,
  GetPaymentIntentResponse,
  ResolvePaymentIntentRequest,
  ResolvePaymentIntentResponse,
} from './dtos';
import { getApiBaseUrl, useAppStore } from '../state/useAppStore';

export type NormalizedApiError = {
  status: number;
  correlationId: string;
  code: string;
  message: string;
  detail?: string | null;
};

async function readJsonSafe(res: Response): Promise<unknown | undefined> {
  const text = await res.text();
  if (!text) return undefined;
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

function normalizeError(args: {
  status: number;
  correlationId: string;
  body?: unknown;
}): NormalizedApiError {
  const { status, correlationId, body } = args;
  const maybe = body as Partial<ApiErrorResponse> | undefined;
  const code =
    (maybe?.error && typeof maybe.error.code === 'string' && maybe.error.code) || 'UnknownError';
  const message =
    (maybe?.error && typeof maybe.error.message === 'string' && maybe.error.message) ||
    `Request failed (${status})`;
  const detail =
    (maybe?.error && 'detail' in maybe.error ? (maybe.error.detail as any) : undefined) ?? undefined;

  return { status, correlationId, code, message, detail };
}

function getDefaultHeaders(correlationId: string): Record<string, string> {
  const { auth, environment, apiBaseUrlOverride } = useAppStore.getState();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    'X-Correlation-Id': correlationId,
  };

  if (auth?.userId) headers['X-User-Id'] = auth.userId;
  if (auth?.role) headers['X-Role'] = auth.role;

  // Force evaluation (and trimming) once so callers can log it if needed.
  void getApiBaseUrl({ environment, apiBaseUrlOverride });

  return headers;
}

async function requestJson<TResponse>(args: {
  method: 'GET' | 'POST';
  path: string;
  body?: unknown;
  extraHeaders?: Record<string, string>;
}): Promise<{ data: TResponse; correlationId: string }> {
  const correlationId = randomUuid();
  const { environment, apiBaseUrlOverride } = useAppStore.getState();
  const baseUrl = getApiBaseUrl({ environment, apiBaseUrlOverride });

  const res = await fetch(`${baseUrl}${args.path}`, {
    method: args.method,
    headers: {
      ...getDefaultHeaders(correlationId),
      ...(args.extraHeaders ?? {}),
    },
    body: args.body === undefined ? undefined : JSON.stringify(args.body),
  });

  const json = await readJsonSafe(res);

  if (!res.ok) {
    throw normalizeError({ status: res.status, correlationId, body: json });
  }

  return { data: json as TResponse, correlationId };
}

export function createCorrelationId(): string {
  return randomUuid();
}

export function createIdempotencyKey(): string {
  return randomUuid();
}

export const api = {
  createPaymentIntent: (dto: CreatePaymentIntentRequest) =>
    requestJson<CreatePaymentIntentResponse>({ method: 'POST', path: '/v1/payment-intents', body: dto }),

  getPaymentIntent: (id: string) =>
    requestJson<GetPaymentIntentResponse>({ method: 'GET', path: `/v1/payment-intents/${encodeURIComponent(id)}` }),

  resolvePaymentIntent: (dto: ResolvePaymentIntentRequest) =>
    requestJson<ResolvePaymentIntentResponse>({ method: 'POST', path: '/v1/payment-intents/resolve', body: dto }),

  executePaymentAttempt: (dto: ExecutePaymentAttemptRequest, idempotencyKey: string) =>
    requestJson<ExecutePaymentAttemptResponse>({
      method: 'POST',
      path: '/v1/payment-attempts',
      body: dto,
      extraHeaders: { 'Idempotency-Key': idempotencyKey },
    }),

  getPaymentAttempt: (id: string) =>
    requestJson<GetPaymentAttemptResponse>({ method: 'GET', path: `/v1/payment-attempts/${encodeURIComponent(id)}` }),

  // Placeholder for future endpoint (feature-flagged in UI).
  refundPaymentAttempt: async (_paymentAttemptId: string) => {
    throw {
      status: 0,
      correlationId: createCorrelationId(),
      code: 'NotImplemented',
      message: 'Refunds are not implemented in MVP.',
    } satisfies NormalizedApiError;
  },
};

