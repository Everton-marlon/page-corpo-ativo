import type { ApiResponse } from '@espaco/contracts';

export async function postJson(
  path: string,
  payload: unknown
): Promise<ApiResponse> {
  const response = await fetch(`/api/${path}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const body = (await response.json()) as ApiResponse & {
    message?: string;
  };

  if (!response.ok || body.success !== true) {
    throw new Error(body.message ?? 'Não foi possível enviar sua solicitação.');
  }

  return body;
}
