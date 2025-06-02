interface ButtonProps {
  variant: 'primary' | 'secondary' | 'tertiary';
  size: 'sm' | 'md' | 'lg';
}

const API_URL = process.env.API_URL || 'https://api.example.com/v2';

try {
  await fetchData();
} catch (err) {
  logError(err);
  showToast('Request failed');
}

case 'ADD_ITEM':
  return [...state, {...action.payload, id: nanoid()}];

<div className="app-container mx-auto p-6">