import React, { useEffect, useState } from 'react';
import { checkApiKey, promptForApiKey } from '../services/geminiService';
import { Key, RefreshCw } from 'lucide-react';

const ApiKeyStatus: React.FC = () => {
  const [hasKey, setHasKey] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  const verifyKey = async () => {
    setLoading(true);
    try {
      const exists = await checkApiKey();
      setHasKey(exists);
    } catch (e) {
      console.error("Failed to check API key", e);
      setHasKey(false);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    verifyKey();
    // Re-check periodically in case the user set it in another tab or the overlay updated state? 
    // Actually, usually manual refresh is safer to avoid loops, but we can check once on mount.
    const interval = setInterval(verifyKey, 5000); 
    return () => clearInterval(interval);
  }, []);

  const handleConnect = async () => {
    await promptForApiKey();
    // Wait a moment for the overlay interaction, then check
    setTimeout(verifyKey, 1000); 
  };

  if (loading) return <div className="text-slate-500 text-xs animate-pulse">Checking API Access...</div>;

  if (hasKey) {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 bg-green-900/30 border border-green-800 rounded-full">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span className="text-xs font-medium text-green-400">API Connected</span>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="flex items-center gap-2 px-4 py-1.5 bg-red-600/20 hover:bg-red-600/30 border border-red-500/50 rounded-full transition-colors group"
    >
      <Key className="w-3 h-3 text-red-400 group-hover:text-red-300" />
      <span className="text-xs font-medium text-red-400 group-hover:text-red-300">Connect Google API</span>
    </button>
  );
};

export default ApiKeyStatus;
