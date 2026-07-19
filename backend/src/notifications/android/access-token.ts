import { JWT } from 'google-auth-library';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default function getAccessToken() {
  return new Promise<string>(function (resolve, reject) {
    if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) 
      throw new Error('No GOOGLE_APPLICATION_CREDENTIALS found')
    const key = require(process.env.GOOGLE_APPLICATION_CREDENTIALS);
    const jwtClient = new JWT({
      email: key.client_email,
      key: key.private_key,
      scopes: ['https://www.googleapis.com/auth/cloud-platform']
    });
  
    jwtClient.authorize((err, tokens) => {
      if (err) {
        reject(err);
        return;
      }
      resolve(tokens!.access_token!);
    });
  });
}