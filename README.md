# VenueFlow AI Dashboard

VenueFlow AI is a high-end, dynamic React dashboard providing real-time stadium analytics, including live crowd heatmaps, smart wait times, and an AI event concierge. 

## Features
- **Live Crowd Heatmap**: Real-time stadium density visualization (Google Maps Integration available).
- **Smart Wait Times**: Real-time updates for venue facility wait times.
- **AI Event Concierge**: A virtual assistant helping users navigate the stadium.
- **Firebase Realtime Sync**: Ready for integration with Firestore `venue_live_stats` collections to stream live venue metrics.

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Firebase Database Setup

A `firebase.js` configuration file is included in `src/`.
To fully enable real-time tracking:
1. Create a Firebase project at [Firebase Console](https://console.firebase.google.com/).
2. Add a Firestore database and start it in production mode.
3. Update the `firebaseConfig` object in `src/firebase.js` with your keys.
4. Create a Firestore collection named `venue_live_stats`. The application is pre-configured to sync data from this collection (currently mocked for demonstration purposes).

## Deploying to Google Cloud Run

This application is ready to be securely and scalably deployed to **Google Cloud Run** using the provided `Dockerfile`.

### Prerequisites
- Install the [Google Cloud SDK](https://cloud.google.com/sdk/docs/install) (`gcloud`).
- A Google Cloud Project with billing enabled.
- Enable the Cloud Run and Container Registry/Artifact Registry APIs in your GCP project.

### Deployment Steps

1. **Authenticate with Google Cloud:**
   ```bash
   gcloud auth login
   gcloud config set project YOUR_GOOGLE_CLOUD_PROJECT_ID
   ```

2. **Build and Submit the Docker Image:**
   Submit your build to Google Cloud Build. This creates your Docker image and stores it in the Container Registry (GCR):
   ```bash
   gcloud builds submit --tag gcr.io/YOUR_GOOGLE_CLOUD_PROJECT_ID/venueflow-dashboard
   ```

3. **Deploy to Cloud Run:**
   You can deploy directly using the `gcloud run deploy` command:
   ```bash
   gcloud run deploy venueflow-dashboard \
     --image gcr.io/YOUR_GOOGLE_CLOUD_PROJECT_ID/venueflow-dashboard \
     --platform managed \
     --region us-central1 \
     --allow-unauthenticated
   ```

   *Alternatively, using the provided `cloud-run.yaml`:*
   Update the `image` field in `cloud-run.yaml` with your actual project ID, then run:
   ```bash
   gcloud run services replace cloud-run.yaml
   ```

Once deployed, Google Cloud Run will provide you with a public HTTP URL to access your live dashboard!
