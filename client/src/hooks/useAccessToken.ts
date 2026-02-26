import { useMsal } from '@azure/msal-react';
import { loginRequest } from '../auth/msalConfig';

export const useAccessToken = () => {
  const { instance, accounts } = useMsal();

  const getToken = async () => {
    const account = accounts[0];
    if (!account) {
      throw new Error('No signed-in account found.');
    }

    try {
      const response = await instance.acquireTokenSilent({ ...loginRequest, account });
      return response.accessToken;
    } catch {
      const response = await instance.acquireTokenPopup(loginRequest);
      return response.accessToken;
    }
  };

  return { getToken, account: accounts[0] };
};
