import { contactEndpoint, contactApiKey } from '../data/portfolio';

// Envoi réel du message vers la edge function Supabase sécurisée.
// Aucune clé secrète côté client : seule la clé « publishable » (publique) est utilisée.
// La confirmation de succès n'est renvoyée qu'après validation serveur (HTTP 200 + ok:true).
export async function sendContactMessage({ name, email, subject, message, website }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);

  try {
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: contactApiKey,
        Authorization: `Bearer ${contactApiKey}`,
      },
      body: JSON.stringify({ name, email, subject, message, website }),
      signal: controller.signal,
    });

    let data = null;
    try {
      data = await response.json();
    } catch {
      data = null;
    }

    if (!response.ok || !data || data.ok !== true) {
      const messageText =
        (data && data.error) ||
        (response.status === 429
          ? 'Trop de messages envoyés récemment. Veuillez réessayer plus tard.'
          : 'L’envoi a échoué pour le moment. Réessayez ou contactez-moi directement.');
      throw new Error(messageText);
    }

    return { ok: true, emailSent: Boolean(data.emailSent) };
  } catch (error) {
    if (error.name === 'AbortError') {
      throw new Error('La requête a expiré. Vérifiez votre connexion et réessayez.');
    }
    if (error instanceof TypeError) {
      throw new Error(
        'Impossible de joindre le serveur pour le moment. Réessayez dans un instant, ou écrivez-moi directement par WhatsApp ou e-mail.'
      );
    }
    throw error;
  } finally {
    clearTimeout(timeout);
  }
}
