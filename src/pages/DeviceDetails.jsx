import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import CommandPanel from '../components/CommandPanel.jsx';
import DeviceMap from '../components/DeviceMap.jsx';
import ReauthModal from '../components/ReauthModal.jsx';
import { api, getInMemoryToken } from '../api/client.js';

async function deriveKey(passphrase) {
  const enc = new TextEncoder();
  const keyMaterial = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    { name: 'PBKDF2' },
    false,
    ['deriveBits', 'deriveKey']
  );
  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: enc.encode('SecureGuardSalt'),
      iterations: 100000,
      hash: 'SHA-256'
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['decrypt']
  );
}

async function decryptCoordinate(encryptedStr, key) {
  try {
    const [ivHex, ciphertextHex] = encryptedStr.split(':');
    if (!ivHex || !ciphertextHex) return null;
    const iv = new Uint8Array(ivHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
    const ciphertext = new Uint8Array(ciphertextHex.match(/.{1,2}/g).map(byte => parseInt(byte, 16)));
    const decrypted = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv },
      key,
      ciphertext
    );
    return parseFloat(new TextDecoder().decode(decrypted));
  } catch (err) {
    return null;
  }
}

function mediaUrl(item) {
  if (!item?.url) return '#';
  if (item.url.includes('/api/media/file/')) {
    const token = getInMemoryToken();
    return token ? `${item.url}?token=${token}` : item.url;
  }
  return item.url;
}

export default function DeviceDetails() {
  const { id } = useParams();
  const [galleryUnlocked, setGalleryUnlocked] = useState(false);
  const [isReauthOpen, setIsReauthOpen] = useState(false);
  const [passphrase, setPassphrase] = useState('');
  const [decryptedLocation, setDecryptedLocation] = useState(null);
  const [decryptedHistory, setDecryptedHistory] = useState([]);

  const { data: device } = useQuery({ queryKey: ['device', id], queryFn: async () => (await api.get(`/devices/${id}`)).data.device });
  const { data: history = [] } = useQuery({ queryKey: ['history', id], queryFn: async () => (await api.get(`/tracking/${id}/history`)).data.locations });
  const { data: media = [] } = useQuery({ queryKey: ['media', id], queryFn: async () => (await api.get(`/media/${id}`)).data.media });
  const { data: geofences = [] } = useQuery({ queryKey: ['geofences'], queryFn: async () => (await api.get('/geofences')).data.geofences });
  const deviceGeofences = geofences.filter((g) => g.device === id);

  useEffect(() => {
    async function performDecryption() {
      if (!passphrase) {
        setDecryptedLocation(device?.currentLocation);
        setDecryptedHistory(history);
        return;
      }
      try {
        const key = await deriveKey(passphrase);
        if (device?.currentLocation) {
          const lat = typeof device.currentLocation.latitude === 'string' ? await decryptCoordinate(device.currentLocation.latitude, key) : device.currentLocation.latitude;
          const lng = typeof device.currentLocation.longitude === 'string' ? await decryptCoordinate(device.currentLocation.longitude, key) : device.currentLocation.longitude;
          setDecryptedLocation({ ...device.currentLocation, latitude: lat, longitude: lng });
        }
        const newHistory = [];
        for (const loc of history) {
          const lat = typeof loc.latitude === 'string' ? await decryptCoordinate(loc.latitude, key) : loc.latitude;
          const lng = typeof loc.longitude === 'string' ? await decryptCoordinate(loc.longitude, key) : loc.longitude;
          newHistory.push({ ...loc, latitude: lat, longitude: lng });
        }
        setDecryptedHistory(newHistory);
      } catch (err) {
        console.error('Decryption error:', err);
      }
    }
    performDecryption();
  }, [device, history, passphrase]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{device?.name || 'Device'}</h1>
          <p className="text-sm text-slate-500">{device?.manufacturer} {device?.model} - {device?.status}</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            type="password"
            placeholder="E2EE Passphrase"
            value={passphrase}
            onChange={(e) => setPassphrase(e.target.value)}
            className="rounded-md border border-slate-300 px-3 py-1.5 text-sm focus:border-guard focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
          />
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_420px]">
        <DeviceMap location={decryptedLocation} history={decryptedHistory} geofences={deviceGeofences} />
        <CommandPanel deviceId={id} />
      </div>

      <section className="rounded-lg bg-white p-4 shadow-soft ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold">Photo & Video Gallery</h2>
          {!galleryUnlocked && (
            <button
              onClick={() => setIsReauthOpen(true)}
              className="rounded-md bg-slate-950 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-slate-950"
            >
              Unlock Gallery
            </button>
          )}
        </div>

        {galleryUnlocked ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {media.map((item) => {
              const url = mediaUrl(item);
              return (
                <a key={item._id} href={url} target="_blank" rel="noreferrer" className="overflow-hidden rounded-md bg-slate-100 ring-1 ring-slate-200 dark:bg-slate-800 dark:ring-slate-700">
                  {item.type === 'photo' ? <img src={url} className="h-40 w-full object-cover" /> : <video src={url} className="h-40 w-full object-cover" controls />}
                </a>
              );
            })}
          </div>
        ) : (
          <div className="flex h-36 flex-col items-center justify-center rounded-md border border-dashed border-slate-300 dark:border-slate-800">
            <p className="text-sm text-slate-500">This gallery is locked for security.</p>
          </div>
        )}
      </section>

      <ReauthModal
        isOpen={isReauthOpen}
        onClose={() => setIsReauthOpen(false)}
        onConfirm={() => setGalleryUnlocked(true)}
        title="Unlock Media Gallery"
      />
    </div>
  );
}
