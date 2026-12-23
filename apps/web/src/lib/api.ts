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

export async function requestJson<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(`/api/${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...init?.headers
    }
  });
  const responseText = await response.text();
  let body: (T & { message?: string }) | undefined;
  try {
    body = JSON.parse(responseText) as T & { message?: string };
  } catch {
    if (!response.ok) {
      throw new Error(
        'O servidor de autenticação está indisponível. Tente novamente.'
      );
    }
    throw new Error('O servidor retornou uma resposta inválida.');
  }

  if (!response.ok) {
    throw new Error(body.message ?? 'Não foi possível concluir a solicitação.');
  }
  return body;
}
