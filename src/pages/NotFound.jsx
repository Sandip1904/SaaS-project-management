import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

const NotFound = () => (
  <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-6xl font-bold text-primary-500">404</h1>
    <p className="text-lg text-gray-500 mt-2">Page not found</p>
    <Link to="/" className="mt-6"><Button>Go home</Button></Link>
  </div>
);

export default NotFound;