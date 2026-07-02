import React, { useState, useEffect } from 'react';
import {
  UserProfile,
  SystemLog,
  Review
} from '../types';
import {
  getCurrentUser,
  logoutUser,
  getSystemLogs,
  clearSystemLogs,
  addSystemLog,
  syncOfflineData,
  generateAutomatedBackup,
  restoreFromBackup,
  addReview,
  fetchReviews
} from '../lib/firebaseService';
import { INITIAL_MOVIES } from '../data';

interface ProfilePanelProps {
  currentUser: UserProfile;
  onLogout: () => void;
}

export default function ProfilePanel({ currentUser, onLogout }: ProfilePanelProps) {
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncing, setSyncing] = useState(false);
  
  // Review inputs
  const [selectedMovieId, setSelectedMovieId] = useState(INITIAL_MOVIES[0].id);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [reviewLoading, setReviewLoading] = useState(false);

  // Backup state
  const [backupText, setBackupText] = useState('');
  const [restoreText, setRestoreText] = useState('');

  // Update logs and network states on mount
  useEffect(() => {
    refreshLogs();
    refreshReviews();

    const handleOnline = () => {
      setIsOnline(true);
      addSystemLog('sync', 'Device network connection restored. Automated background sync ready.');
    };
    const handleOffline = () => {
      setIsOnline(false);
      addSystemLog('warning', 'Device network offline. Running in offline persistence mode.');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('cinepass_logs_updated', refreshLogs);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('cinepass_logs_updated', refreshLogs);
    };
  }, []);

  const refreshLogs = () => {
    setLogs(getSystemLogs());
  };

  const refreshReviews = async () => {
    try {
      const revs = await fetchReviews(selectedMovieId);
      setReviewsList(revs);
    } catch (e: any) {
      addSystemLog('warning', `Failed loading reviews for ${selectedMovieId}`);
    }
  };

  // When selected movie for reviews changes, reload
  useEffect(() => {
    refreshReviews();
  }, [selectedMovieId]);

  const handleManualSync = async () => {
    setSyncing(true);
    addSystemLog('sync', 'Starting manual synchronization override sequence.');
    try {
      const { syncedCount, errors } = await syncOfflineData();
      refreshLogs();
      if (errors.length > 0) {
        alert(`Sync complete with warnings. Synced ${syncedCount} records. ${errors.length} failed.`);
      } else {
        alert(`Sync successfully completed! Synced ${syncedCount} offline records.`);
      }
    } catch (err: any) {
      alert(`Manual synchronization error: ${err.message}`);
    } finally {
      setSyncing(false);
    }
  };

  const handleClearLogs = () => {
    if (window.confirm('Are you sure you want to clear system diagnostic logs?')) {
      clearSystemLogs();
      refreshLogs();
    }
  };

  const handleCreateBackup = () => {
    const backupStr = generateAutomatedBackup();
    setBackupText(backupStr);
    refreshLogs();
    alert("System backup generated! You can copy the backup payload string below.");
  };

  const handleRestoreBackup = () => {
    if (!restoreText.trim()) {
      alert("Please paste a valid system backup JSON payload.");
      return;
    }
    const success = restoreFromBackup(restoreText);
    if (success) {
      setRestoreText('');
      refreshLogs();
      refreshReviews();
      alert("System restored successfully from backup payload!");
    } else {
      alert("Restore failed. Check if JSON syntax is correct.");
    }
  };

  const handleAddReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) {
      alert("Please enter a comment for your movie review.");
      return;
    }

    setReviewLoading(true);
    try {
      await addReview({
        movieId: selectedMovieId,
        userName: currentUser.fullName,
        userEmail: currentUser.email,
        rating,
        comment
      });
      setComment('');
      setRating(5);
      refreshReviews();
      refreshLogs();
      alert("Review posted successfully! Thank you for fostering a community-driven feedback loop.");
    } catch (err: any) {
      alert(`Review post failed: ${err.message}`);
    } finally {
      setReviewLoading(false);
    }
  };

  const shareOnSocial = (platform: string) => {
    const movieTitle = INITIAL_MOVIES.find(m => m.id === selectedMovieId)?.title || "Pushpa 2";
    addSystemLog('info', `Mocking social media promotion on ${platform} for ${movieTitle}`);
    alert(`Successfully generated shareable promotional link on ${platform} for "${movieTitle}"!`);
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-5 pt-4 pb-28 space-y-8">
      {/* Profile Header */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-display font-extrabold text-lg">
            {currentUser.fullName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h2 className="font-display font-bold text-base text-on-surface">{currentUser.fullName}</h2>
            <p className="text-xs text-on-surface-variant font-mono">{currentUser.email}</p>
            <p className="text-[10px] text-on-surface-variant font-mono mt-0.5">Mobile: {currentUser.mobileNumber}</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="px-4 py-2 border border-error/30 hover:bg-error-container/10 text-error font-display text-xs font-semibold rounded-lg active:scale-95 transition-all cursor-pointer"
        >
          Sign Out
        </button>
      </div>

      {/* Connection & Synchronization Override Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Connection status */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
          <h3 className="font-display font-bold text-sm text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-base">wifi</span>
            <span>Offline Synchronization Manager</span>
          </h3>

          <div className="flex justify-between items-center bg-surface-container rounded-xl p-3 border border-white/5">
            <span className="text-xs text-on-surface-variant font-medium">Connectivity Status:</span>
            <span className={`text-xs font-extrabold px-3 py-1 rounded-full flex items-center gap-1 ${
              isOnline ? 'bg-green-400/10 text-green-400' : 'bg-red-400/10 text-red-400'
            }`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? 'bg-green-400 animate-ping' : 'bg-red-400'}`}></span>
              {isOnline ? 'ONLINE' : 'OFFLINE'}
            </span>
          </div>

          <p className="text-[11px] text-on-surface-variant">
            CINEPASS supports full offline productivity. Bookings or reviews made offline will be cached securely on device storage, and synchronized seamlessly to the cloud database when online.
          </p>

          <button
            onClick={handleManualSync}
            disabled={syncing || !isOnline}
            className={`w-full py-2.5 rounded-xl font-display text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
              !isOnline 
                ? 'bg-outline/10 text-outline cursor-not-allowed border border-outline/15'
                : 'bg-secondary hover:bg-secondary-container text-on-primary-container shadow-md cursor-pointer'
            }`}
          >
            {syncing ? (
              <>
                <span className="w-4 h-4 border-2 border-on-primary border-t-transparent rounded-full animate-spin"></span>
                <span>Synchronizing Records...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-sm font-bold">sync</span>
                <span>Execute Manual Sync Override</span>
              </>
            )}
          </button>
        </div>

        {/* Backups section */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
          <h3 className="font-display font-bold text-sm text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-base">backup</span>
            <span>Automated Backup Tools</span>
          </h3>

          <p className="text-[11px] text-on-surface-variant">
            Generate offline database exports or import existing setups. Perfect for migration between devices.
          </p>

          <div className="flex gap-2">
            <button
              onClick={handleCreateBackup}
              className="flex-1 py-2.5 bg-surface-container hover:bg-surface-container-high rounded-xl text-xs font-semibold text-secondary transition-colors cursor-pointer"
            >
              Export Backup JSON
            </button>
          </div>

          {backupText && (
            <div className="space-y-1.5">
              <textarea
                readOnly
                value={backupText}
                className="w-full h-16 bg-surface-container-lowest border border-outline-variant/30 rounded-lg p-2 text-[9px] font-mono text-on-surface-variant focus:outline-none"
              />
              <button
                onClick={() => {
                  navigator.clipboard.writeText(backupText);
                  alert("Copied to clipboard!");
                }}
                className="text-[10px] text-secondary font-bold hover:underline"
              >
                Copy Backup String
              </button>
            </div>
          )}

          {/* Restore section */}
          <div className="space-y-2 pt-2 border-t border-white/5">
            <input
              type="text"
              placeholder="Paste backup string here..."
              value={restoreText}
              onChange={(e) => setRestoreText(e.target.value)}
              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg py-2 px-3 text-xs text-on-surface placeholder:text-on-surface-variant/50"
            />
            <button
              onClick={handleRestoreBackup}
              className="w-full py-2 bg-outline/20 hover:bg-outline/30 rounded-lg text-xs font-semibold text-on-surface transition-colors cursor-pointer"
            >
              Restore from Backup String
            </button>
          </div>
        </div>
      </div>

      {/* Ratings & Community Reviews Section */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-6">
        <h3 className="font-display font-bold text-sm text-on-surface flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-base">rate_review</span>
          <span>Community Feedback & Movie Ratings</span>
        </h3>

        <form onSubmit={handleAddReview} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Movie selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Select Movie</label>
              <select
                value={selectedMovieId}
                onChange={(e) => setSelectedMovieId(e.target.value)}
                className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface focus:outline-none"
              >
                {INITIAL_MOVIES.map(m => (
                  <option key={m.id} value={m.id} className="bg-surface-container text-on-surface">
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            {/* Stars selection */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Rating Score</label>
              <div className="flex gap-1.5 h-10 items-center">
                {[1, 2, 3, 4, 5].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setRating(num)}
                    className="focus:outline-none cursor-pointer"
                  >
                    <span className={`material-symbols-outlined text-xl ${
                      num <= rating ? 'text-secondary fill-current' : 'text-on-surface-variant/30'
                    }`}>
                      star
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Comment text */}
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Review Content</label>
            <textarea
              required
              rows={2}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Fosters community feedback loop... What did you love about the production design, pacing, or music?"
              className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-2.5 text-xs text-on-surface focus:outline-none focus:border-secondary"
            />
          </div>

          <button
            type="submit"
            disabled={reviewLoading}
            className="w-full py-2 bg-secondary hover:bg-secondary-container text-on-primary font-display font-bold text-xs rounded-xl shadow-md cursor-pointer"
          >
            {reviewLoading ? 'Posting Review...' : 'Submit Review'}
          </button>
        </form>

        {/* Social Media Sharing */}
        <div className="pt-4 border-t border-white/5 space-y-2">
          <p className="text-[10px] font-bold uppercase tracking-wider text-outline">Promote on Social Media</p>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => shareOnSocial('Twitter / X')}
              className="flex items-center gap-1.5 py-1.5 px-3 bg-surface-container-low border border-white/5 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <span>X / Twitter</span>
            </button>
            <button
              onClick={() => shareOnSocial('Facebook')}
              className="flex items-center gap-1.5 py-1.5 px-3 bg-surface-container-low border border-white/5 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <span>Facebook</span>
            </button>
            <button
              onClick={() => shareOnSocial('Instagram Stories')}
              className="flex items-center gap-1.5 py-1.5 px-3 bg-surface-container-low border border-white/5 rounded-lg text-xs font-semibold text-on-surface-variant hover:text-on-surface cursor-pointer"
            >
              <span>Instagram</span>
            </button>
          </div>
        </div>

        {/* Reviews List */}
        <div className="pt-4 border-t border-white/5 space-y-4">
          <h4 className="text-xs font-bold text-on-surface">Community reviews for selected movie:</h4>
          {reviewsList.length === 0 ? (
            <p className="text-[11px] text-on-surface-variant italic">No reviews posted yet. Be the first to add yours!</p>
          ) : (
            <div className="space-y-3 max-h-48 overflow-y-auto pr-2 no-scrollbar">
              {reviewsList.map((rev) => (
                <div key={rev.id} className="p-3 bg-surface-container-low/60 rounded-xl border border-white/5 space-y-1.5">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-on-surface">{rev.userName} ({rev.userEmail})</span>
                    <span className="text-on-surface-variant font-mono">{new Date(rev.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div className="flex gap-0.5 text-secondary">
                    {Array.from({ length: rev.rating }).map((_, i) => (
                      <span key={i} className="material-symbols-outlined text-xs fill-current">star</span>
                    ))}
                  </div>
                  <p className="text-xs text-on-surface-variant">{rev.comment}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* System Error & Logs Console Diagnostics */}
      <div className="glass-panel p-5 rounded-2xl border border-white/5 space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="font-display font-bold text-sm text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-secondary text-base">terminal</span>
            <span>Diagnostic & Detailed Error Logging System</span>
          </h3>
          <div className="flex gap-2">
            <button
              onClick={refreshLogs}
              className="p-1.5 bg-white/5 rounded hover:bg-white/10 text-on-surface-variant transition-colors"
              title="Refresh Logs"
            >
              <span className="material-symbols-outlined text-sm font-bold">refresh</span>
            </button>
            <button
              onClick={handleClearLogs}
              className="p-1.5 bg-white/5 rounded hover:bg-white/10 text-error transition-colors"
              title="Clear Logs"
            >
              <span className="material-symbols-outlined text-sm">delete</span>
            </button>
          </div>
        </div>

        <p className="text-[11px] text-on-surface-variant">
          Complete transparent diagnostic system logs. Tracks core processes, database requests, and synchronization events.
        </p>

        <div className="bg-surface-container-lowest border border-white/5 rounded-xl p-4 h-48 overflow-y-auto font-mono text-[10px] space-y-2 no-scrollbar">
          {logs.length === 0 ? (
            <p className="text-on-surface-variant/40 italic">System active. Diagnostic log terminal is currently empty.</p>
          ) : (
            logs.map((log) => {
              const color = 
                log.type === 'error' ? 'text-red-400' :
                log.type === 'warning' ? 'text-secondary' :
                log.type === 'sync' ? 'text-green-400' : 'text-primary';
              return (
                <div key={log.id} className="border-b border-white/5 pb-1">
                  <div className="flex justify-between text-[9px] text-on-surface-variant/50">
                    <span>[{log.timestamp.slice(11, 19)}]</span>
                    <span className={`${color} font-bold uppercase tracking-wider`}>{log.type}</span>
                  </div>
                  <p className="text-on-surface mt-0.5">{log.message}</p>
                  {log.details && (
                    <p className="text-[9px] text-on-surface-variant/60 ml-2 mt-0.5 max-w-full truncate">{log.details}</p>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
