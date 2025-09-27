import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { AuthProvider } from '@/contexts/AuthContext';
import { PersonalizationProvider } from '@/contexts/PersonalizationContext';
import { Inbox } from '@/pages/Inbox';
import { OfflineBanner } from '@/components/OfflineBanner';
import { OfflineView } from '@/components/OfflineView';
import { PWAInstallButton } from '@/components/PWAInstallButton';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { offlineStorage } from '@/utils/offlineStorage';
import './App.css';

function App() {
  const isOnline = useOnlineStatus();
  const [showOfflineView, setShowOfflineView] = useState(false);

  // Register service worker
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      console.log('Service worker registration would happen here');
    }
  }, []);

  // Handle offline state
  useEffect(() => {
    if (!isOnline) {
      setShowOfflineView(true);
    } else {
      setShowOfflineView(false);
    }
  }, [isOnline]);

  const handleRetryConnection = () => {
    if (isOnline) {
      setShowOfflineView(false);
    }
  };

  // Show offline view if offline
  if (showOfflineView) {
    return (
      <PersonalizationProvider>
        <ThemeProvider>
          <OfflineView
            onRetry={handleRetryConnection}
            cachedArtifacts={offlineStorage.getArtifacts()}
            cachedThreads={offlineStorage.getThreads()}
          />
        </ThemeProvider>
      </PersonalizationProvider>
    );
  }

  return (
    <PersonalizationProvider>
      <ThemeProvider>
        <AuthProvider>
          <div className="min-h-screen">
            <OfflineBanner isOnline={isOnline} />
            <div className="fixed top-4 right-4 z-50">
              <PWAInstallButton />
            </div>
            <Inbox />
          </div>
        </AuthProvider>
      </ThemeProvider>
    </PersonalizationProvider>
  );
}

export default App;
