import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getDatabase } from 'firebase/database';
import { getFunctions } from 'firebase/functions';
import { environment } from '../../environments/environment';
export const app = initializeApp(environment.firebase);
export const auth = getAuth(app);
export const database = getDatabase(app);
export const functions = getFunctions(app, environment.functionsRegion);
//# sourceMappingURL=firebase.js.map