let isCameraOn = true;
let isMicrophoneOn = false;
let browserType = "chrome";
let internetSpeed = 25; // Mbps
let isStudentVerified = true;
let timeRemaining = 45; // minutes
let violationCount = 1;
let hasValidId = true;

let emergencyContact = "support@examportal.com";

// Check student verification
if (!isStudentVerified || !hasValidId) {
    console.log("❌ Student not verified. Exam cannot start.");
} 
else if (!isCameraOn) {
    console.log("⚠️ Camera is off. Please turn it on.");
} 
else if (!isMicrophoneOn) {
    console.log("⚠️ Microphone is off. Please enable it.");
} 
else if (browserType !== "chrome" && browserType !== "edge") {
    console.log("❌ Unsupported browser. Please use Chrome or Edge.");
} 
else if (internetSpeed < 5) {
    console.log("❌ Internet speed too low. Minimum 5 Mbps required.");
} 
else if (timeRemaining <= 0) {
    console.log("❌ Exam time is over.");
} 
else if (violationCount >= 3) {
    console.log("🚫 Too many violations! Exam terminated.");
} 
else {
    console.log("✅ Student is eligible. Exam can continue.");
}

// Emergency contact info
console.log("📞 For technical issues, contact:", emergencyContact);
