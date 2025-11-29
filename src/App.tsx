import { Toaster } from 'react-hot-toast';
import { Dashboard } from './features/dashboard/Dashboard';

function App() {
  return (
    <>
      <Dashboard />
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: '#18181b',
            color: '#fff',
            border: '1px solid #27272a',
          },
        }}
      />
    </>
  );
}

export default App;
