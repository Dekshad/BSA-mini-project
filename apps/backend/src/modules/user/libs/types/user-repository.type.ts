import { type Repository } from '~/libs/modules/database/database.js';

import { type User as UserModel } from '../../user.model.js';
import { type User } from './types.js';

type UserRepository = Pick<Repository<User>, 'create'> & {
  getByEmail(_email: string): Promise<null | User>;
  getByEmailWithPassword(_email: string): Promise<null | UserModel>;
};

export { type UserRepository };
