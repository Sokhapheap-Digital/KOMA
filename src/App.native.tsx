import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  ActivityIndicator,
  TouchableOpacity,
  NativeModules,
  Platform,
} from 'react-native';
import { WebView } from 'react-native-webview';
import Constants from 'expo-constants';

// Automatically detect the computer's IP address from Expo or Metro bundler
function getDevServerUrl(): string {
  try {
    // 1. Check Expo Constants hostUri (standard in Expo Go e.g. "192.168.10.204:8081")
    const hostUri =
      Constants.expoConfig?.hostUri ||
      (Constants as any).manifest?.debuggerHost ||
      (Constants as any).manifest2?.extra?.expoGo?.debuggerHost;
    if (hostUri && typeof hostUri === 'string') {
      const ip = hostUri.split(':')[0];
      if (ip && ip.length > 0 && ip !== 'localhost' && ip !== '127.0.0.1') {
        return `http://${ip}:3000`;
      }
    }
  } catch (e) {}

  try {
    // 2. Check React Native NativeModules SourceCode
    const scriptURL = NativeModules?.SourceCode?.scriptURL;
    if (scriptURL && typeof scriptURL === 'string') {
      const address = scriptURL.split('://')[1]?.split(':')[0];
      if (address && address.length > 0 && address !== 'localhost' && address !== '127.0.0.1') {
        return `http://${address}:3000`;
      }
    }
  } catch (e) {}

  // 3. Fallback to computer's current Wi-Fi LAN IP
  return 'http://192.168.10.204:3000';
}

export default function App() {
  const [targetUrl, setTargetUrl] = useState(getDevServerUrl);
  const [customUrl, setCustomUrl] = useState('');
  const [hasError, setHasError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const webViewRef = useRef<WebView>(null);

  const handleRetry = () => {
    setHasError(false);
    const url = customUrl.trim() || getDevServerUrl();
    setTargetUrl(url);
    webViewRef.current?.reload();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAF7EE" />
      {hasError ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorTitle}>KOMA Connection</Text>
          <Text style={styles.errorText}>
            Unable to connect to the local server at:
          </Text>
          <Text style={styles.urlText}>{targetUrl}</Text>
          <Text style={styles.instructionsText}>
            1. Make sure your phone and computer are on the same Wi-Fi.{"\n"}
            2. Verify the Vite dev server is running (npm run dev).
          </Text>
          <View style={styles.inputContainer}>
            <TextInput
              style={styles.input}
              placeholder="http://192.168.10.204:3000"
              placeholderTextColor="#A1A1AA"
              value={customUrl}
              onChangeText={setCustomUrl}
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>
          <TouchableOpacity style={styles.retryButton} onPress={handleRetry}>
            <Text style={styles.retryButtonText}>Retry Connection</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <WebView
          ref={webViewRef}
          source={{ uri: targetUrl }}
          style={styles.webView}
          javaScriptEnabled={true}
          domStorageEnabled={true}
          allowsBackForwardNavigationGestures={true}
          pullToRefreshEnabled={true}
          startInLoadingState={true}
          allowsInlineMediaPlayback={true}
          mediaPlaybackRequiresUserAction={false}
          allowsFullscreenVideo={true}
          renderLoading={() => (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color="#FABE2C" />
              <Text style={styles.loadingText}>Loading KOMA...</Text>
            </View>
          )}
          onError={(syntheticEvent) => {
            const { nativeEvent } = syntheticEvent;
            setErrorMessage(nativeEvent.description || 'Connection failed');
            setHasError(true);
          }}
          originWhitelist={['*']}
          mixedContentMode="always"
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAF7EE',
  },
  webView: {
    flex: 1,
    backgroundColor: '#FAF7EE',
  },
  loadingContainer: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#FAF7EE',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    fontWeight: '700',
    color: '#18181B',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#FAF7EE',
  },
  errorTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#18181B',
    marginBottom: 8,
  },
  errorText: {
    fontSize: 14,
    color: '#52525B',
    textAlign: 'center',
    marginBottom: 6,
  },
  urlText: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#1E7B53',
    backgroundColor: '#E8F8F0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    marginBottom: 16,
  },
  instructionsText: {
    fontSize: 12,
    color: '#71717A',
    textAlign: 'left',
    lineHeight: 18,
    marginBottom: 24,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 16,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E4E4E7',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    color: '#18181B',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#FABE2C',
    borderWidth: 2,
    borderColor: '#18181B',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 9999,
  },
  retryButtonText: {
    color: '#18181B',
    fontWeight: '900',
    fontSize: 14,
  },
});
