import { Navigate } from 'react-router';

import { Button } from '~/libs/components/components.js';
import { AppRoute, ButtonColor } from '~/libs/enums/enums.js';
import {
  useAppDispatch,
  useAppSelector,
  useCallback
} from '~/libs/hooks/hooks.js';
import { authActions } from '~/modules/auth/auth.js';

import styles from './styles.module.scss';

const START_INDEX = 0;
const END_INDEX = 2;

const Root: React.FC = () => {
  const dispatch = useAppDispatch();
  const { user } = useAppSelector(({ auth }) => auth);

  const handleLogout = useCallback((): void => {
    void dispatch(authActions.logout());
  }, [dispatch]);

  if (!user) {
    return <Navigate to={AppRoute.SIGN_IN} />;
  }

  const initial = user.email.slice(START_INDEX, END_INDEX).toUpperCase();

  return (
    <div className={styles['dashboard']}>
      <div className={styles['card']}>
        <h2 className={styles['logoWrapper']}>Thread</h2>
        <div className={styles['avatar']}>{initial}</div>
        <h1 className={styles['welcome']}>Welcome to Thread</h1>
        <p className={styles['email']}>{user.email}</p>
        <Button
          color={ButtonColor.TEAL}
          isFluid
          isPrimary
          onClick={handleLogout}
        >
          Log Out
        </Button>
      </div>
    </div>
  );
};

export { Root };
