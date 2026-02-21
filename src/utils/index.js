// Emergency Utilities
export const triggerPhoneFlash = async () => {
  console.log("📸 PHONE FLASH: Blinking 3 times");
  console.log("Flash: ON → OFF → ON → OFF → ON → OFF");
  return { success: true };
};

export const playEmergencySiren = () => {
  console.log("🚨 EMERGENCY SIREN: Playing at 110dB for 30 seconds");
  // In real app: const audio = new Audio('/siren.mp3'); audio.play();
  return {
    stop: () => console.log("Siren stopped")
  };
};

export const triggerVibration = () => {
  console.log("📳 VIBRATING: SOS pattern (short-short-short long-long-long short-short-short)");
  if (navigator.vibrate) {
    navigator.vibrate([100, 100, 100, 100, 100, 300, 100, 300, 100, 300, 100, 100, 100, 100, 100]);
  }
};

// Geolocation Utilities
export const getCurrentLocation = () => {
  return new Promise((resolve) => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            accuracy: position.coords.accuracy,
            timestamp: new Date().toISOString()
          });
        },
        (error) => {
          console.error("Location error:", error);
          // Fallback to Mumbai coordinates for demo
          resolve({
            lat: 19.0760,
            lng: 72.8777,
            accuracy: 50,
            timestamp: new Date().toISOString(),
            isMock: true
          });
        }
      );
    } else {
      resolve({
        lat: 19.0760,
        lng: 72.8777,
        accuracy: 50,
        timestamp: new Date().toISOString(),
        isMock: true
      });
    }
  });
};

// Evidence Utilities
let evidenceCount = { photos: 0, audio: 0, screenshots: 0 };

export const startEvidenceCollection = () => {
  console.log("📸 EVIDENCE COLLECTION STARTED");
  
  // Reset counts
  evidenceCount = { photos: 0, audio: 0, screenshots: 0 };
  
  const photoInterval = setInterval(() => {
    evidenceCount.photos++;
    console.log(`Photo captured: evidence_${Date.now()}.jpg (Total: ${evidenceCount.photos})`);
  }, 5000);

  const screenshotInterval = setInterval(() => {
    evidenceCount.screenshots++;
    console.log(`Screenshot saved: screen_${Date.now()}.png (Total: ${evidenceCount.screenshots})`);
  }, 10000);

  console.log("🎤 Audio recording started");
  evidenceCount.audio = 1;

  return {
    stop: () => {
      clearInterval(photoInterval);
      clearInterval(screenshotInterval);
      console.log("Evidence collection stopped");
      console.log("Final count:", evidenceCount);
    },
    getCount: () => evidenceCount
  };
};
