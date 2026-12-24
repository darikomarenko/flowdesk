import styles from './NotFound.module.scss';
import { useNavigate } from 'react-router';
import { Button } from '../../shared/ui/Button/Button';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <section className={styles.page}>
      <h1>404</h1>
      <span>Oops, no page here</span>
      <Button onClick={() => navigate('/')}>Dashboard</Button>
    </section>
  );
}
