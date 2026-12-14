# Kardex with Google Drive

Run `npm ci` once, then `npm run dev` and open [Kardex](http://localhost:5176/kardex.html). The root URL works too. `npm run build` writes a static build to `dist/`.

Use a Google OAuth **Web application** client with Drive API enabled. Add `http://localhost:5176` to its authorized JavaScript origins and include your Google account as a test user if necessary. On another machine, copy `.env.example` to `.env`, set `VITE_GOOGLE_CLIENT_ID` to the public ID and restart Vite. Never put a client secret here. The dialog's Client settings can override the ID in this browser.

## Try a round trip

1. Use a disposable browser profile and the sample deck. Create a note with a short recording and save it. Browser storage belongs to this exact origin and profile. For decks on another port or a local file, use Kardex's ZIP export and import to bring along media.
2. Choose **Drive sync → Connect Google Drive**. Check for existing backups first. Connecting loads history. **Back up** saves the entire local library.
3. Edit the note's translation, save, then choose **Sync now**. Check that the second version appears. The SDK reuses the unchanged audio.
4. In a separate empty browser profile, open the same URL and connect to the same account. Restore version 1, check the translation and play the audio. Restore the latest and check the edit. **Restoring replaces the current saved library** across all decks. Keep a ZIP export of important local decks before experimenting.

Sync is manual by default. With browser-only auth, reconnect after a reload. Drive Sync v0.6.0 loads from the pinned CDN in `kardex.html`. It uses the `drive.file` scope, the `AppSync - Kardex` Drive folder, a manifest, up to ten snapshots and separately stored media. Keep the folder together.

The snapshot covers six IndexedDB stores in `KardexLocalSRS_v2` and attached audio/video under OPFS `/media`. Drafts and unattached files stay local. Reattach missing files before backing up, or restore a known complete version. Large media libraries need enough browser memory to read the files and enough disk space to stage a restore.

## Shared folders

Back up first. Open the folder link in Drive sync, then share the entire AppSync - Kardex folder with a trusted Google account. Use Viewer for downloading or Editor for two-way syncing. With the second account, connect in another browser profile, choose **Change folder**, use **Choose a folder in Google Drive → Shared with me**, or paste a link and click **Open folder**. Verify the destination and use **Restore** to start with the shared library. Choose **Use My Drive** to return. Both destinations use the same local library. Publishing includes all saved decks and study progress. Different users studying independently should keep their own copies.

The same Google Cloud app must be able to access the backup files with drive.file. A folder link cannot grant that access. Both accounts may need to be OAuth test users. The default connection uses drive.file. For folders where the files are still inaccessible, Kardex offers separate opt-in Google permissions for reading or managing all of Drive. Use these only if you trust the app and understand the broader grant.

## Auto-sync

Enable **Auto-sync** in the connected dialog and enter 5–300 minutes. Each folder has its own preference. Keep the page open, visible and connected. Checks wait during study, in a dialog or while editing a field. An unchanged library uses the same revision. Conflicts pause automatic syncing. With persistent OAuth, token renewal is automatic while the grant is valid. A clean incoming restore returns you to the decks dashboard.

Set `VITE_GOOGLE_PICKER_API_KEY` in `.env` to a browser key restricted to the Picker API, your local origin and Google’s docs.google.com iframe. The numeric project number is derived from the Google Web client ID. Restart Vite after editing the settings.

## Reconnect and recovery

After you choose a shared folder the widget remembers its identity, the Google account ID and your access level. Select your permission once after upgrading from v0.4.0. **Reconnect and sync** requests that permission and checks the current library immediately. Google may ask for another login. Disconnect clears credentials. Use **Forget saved connection** to remove the local preference.

If a snapshot or its media is deleted, use **Refresh** to see which versions are still usable. Restore missing files from Drive Trash when possible. A replacement backup publishes your complete local library after confirmation. A missing shared folder never redirects uploads into a new folder. If the original personal folder has been deleted, the app offers to start a separate backup history.


## Persistent Google connections

Set `VITE_DRIVE_BROKER_URL=/drive-auth` to use the Drive Sync broker. Register `http://localhost:5176/drive-auth/callback` as an authorized redirect URI and run `npm run broker` from the Drive Sync Protocol repository. Vite proxies the broker and callback to loopback port 5188. A production site needs the equivalent reverse proxy. Keep secrets outside Kardex.

Connect once, allow Google access and reload the page. The widget verifies the saved account and folder without a popup. Disconnect removes the server connection. For the browser-only flow, open [Kardex without the broker](http://localhost:5176/kardex.html?auth=browser) or clear the environment setting.
