import { type Modifiers, type QueryBuilder } from 'objection';

import {
  AbstractModel,
  DatabaseTableName
} from '~/libs/modules/database/database.js';

class User extends AbstractModel {
  public email!: string;

  public password!: string;

  public static get tableName(): typeof DatabaseTableName.USERS {
    return DatabaseTableName.USERS;
  }

  public static get modifiers(): Modifiers<QueryBuilder<User>> {
    return {
      withoutPassword(builder: QueryBuilder<User>): void {
        void builder.select('id', 'email', 'createdAt', 'updatedAt');
      }
    };
  }
}

export { User };
