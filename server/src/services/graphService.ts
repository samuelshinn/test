import { Client } from '@microsoft/microsoft-graph-client';
import type { AuthenticatedUser, CreateShoutoutRequest, Shoutout } from '../types/shoutout.js';
import { env } from '../config/env.js';

const getClient = (accessToken: string) =>
  Client.init({
    authProvider: (done) => done(null, accessToken)
  });

export const getCurrentUser = async (accessToken: string): Promise<AuthenticatedUser> => {
  const client = getClient(accessToken);
  const me = await client.api('/me').select('id,displayName,mail,userPrincipalName').get();
  return me as AuthenticatedUser;
};

export const searchUsers = async (accessToken: string, query: string) => {
  const client = getClient(accessToken);
  const result = await client
    .api('/users')
    .filter(
      `startsWith(displayName,'${query.replace(/'/g, "''")}') or startsWith(mail,'${query.replace(/'/g, "''")}')`
    )
    .select('id,displayName,mail,userPrincipalName')
    .top(10)
    .get();

  return (result.value || []).map((user: any) => ({
    aadId: user.id,
    displayName: user.displayName,
    email: user.mail || user.userPrincipalName || ''
  }));
};

export const getManagerEmail = async (accessToken: string, userId: string) => {
  try {
    const client = getClient(accessToken);
    const manager = await client
      .api(`/users/${userId}/manager`)
      .select('mail,userPrincipalName')
      .get();

    return manager.mail || manager.userPrincipalName || '';
  } catch (error) {
    return '';
  }
};

const mapFieldsToShoutout = (item: any): Shoutout => {
  const fields = item.fields || {};
  return {
    id: item.id,
    title: fields.Title,
    recipientName: fields.RecipientName || '',
    recipientEmail: fields.RecipientEmail || '',
    recipientAadId: fields.RecipientAadId || '',
    recipientManagerEmail: fields.RecipientManagerEmail || '',
    senderName: fields.SenderName || '',
    senderEmail: fields.SenderEmail || '',
    senderAadId: fields.SenderAadId || '',
    category: fields.Category || 'Other',
    message: fields.Message || '',
    gifUrl: fields.GifUrl || '',
    gifPreviewUrl: fields.GifPreviewUrl || '',
    status: fields.Status || 'New',
    createdAt: fields.CreatedAt || fields.Created || item.createdDateTime
  };
};

export const createShoutout = async (
  accessToken: string,
  payload: CreateShoutoutRequest,
  sender: AuthenticatedUser
) => {
  const client = getClient(accessToken);
  const recipientManagerEmail = await getManagerEmail(accessToken, payload.recipient.aadId);

  const nowIso = new Date().toISOString();
  const item = await client
    .api(`/sites/${env.SHAREPOINT_SITE_ID}/lists/${env.SHAREPOINT_LIST_ID}/items`)
    .post({
      fields: {
        Title: `Shoutout to ${payload.recipient.displayName}`,
        RecipientName: payload.recipient.displayName,
        RecipientEmail: payload.recipient.email,
        RecipientAadId: payload.recipient.aadId,
        RecipientManagerEmail: recipientManagerEmail,
        SenderName: sender.displayName,
        SenderEmail: sender.mail || sender.userPrincipalName,
        SenderAadId: sender.id,
        Category: payload.category,
        Message: payload.message,
        GifUrl: payload.gif?.url || '',
        GifPreviewUrl: payload.gif?.previewUrl || '',
        CreatedAt: nowIso,
        Status: 'New'
      }
    });

  const fullItem = await client
    .api(`/sites/${env.SHAREPOINT_SITE_ID}/lists/${env.SHAREPOINT_LIST_ID}/items/${item.id}`)
    .expand('fields')
    .get();

  return mapFieldsToShoutout(fullItem);
};

export const listShoutouts = async (accessToken: string, top = 20, skip = 0) => {
  const client = getClient(accessToken);
  const response = await client
    .api(`/sites/${env.SHAREPOINT_SITE_ID}/lists/${env.SHAREPOINT_LIST_ID}/items`)
    .expand('fields')
    .orderby('createdDateTime desc')
    .top(top)
    .skip(skip)
    .get();

  return {
    items: (response.value || []).map(mapFieldsToShoutout),
    nextLink: response['@odata.nextLink'] || null
  };
};

export const getShoutoutById = async (accessToken: string, id: string) => {
  const client = getClient(accessToken);
  const response = await client
    .api(`/sites/${env.SHAREPOINT_SITE_ID}/lists/${env.SHAREPOINT_LIST_ID}/items/${id}`)
    .expand('fields')
    .get();

  return mapFieldsToShoutout(response);
};
