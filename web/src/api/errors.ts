export async function errorMessage(response: Response, fallback: string): Promise<string> {
    const data = await response.json().catch(() => null);
    return data?.error ?? fallback;
}
