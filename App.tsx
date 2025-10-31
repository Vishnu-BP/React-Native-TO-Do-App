import React from 'react';
import { ClerkProvider } from '@clerk/clerk-expo';
import * as SecureStore from 'expo-secure-store';

// Import the global state store
import { useAppState } from './src/context/AppState'; 

// We will create this component in the next step
import AppNavigator from './src/navigation/AppNavigator';

// Fetch the key from your .env file
const clerkPublishableKey = process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY;

if (!clerkPublishableKey) {
  throw new Error("Missing Clerk Publishable Key. Please check your .env file.");
}

// Token cache for Clerk
const tokenCache = {
  // ... (getToken and saveToken functions are correct)
  async getToken(key: string) {
    try {
      return SecureStore.getItemAsync(key);
    } catch (err) {
      return null;
    }
  },
  async saveToken(key: string, value: string) {
    try {
      return SecureStore.setItemAsync(key, value);
    } catch (err) {
      return;
    }
  },
};

export default function App() {
  // Add this line to load local data immediately on app launch
  // This initializes the store with any cached todos/groups.
  useAppState.getState().loadInitialData(); 
  
  return (
    <ClerkProvider
      tokenCache={tokenCache}
      publishableKey={clerkPublishableKey}
    >
      <AppNavigator />
    </ClerkProvider>
  );
}