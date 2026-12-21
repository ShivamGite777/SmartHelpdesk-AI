const commonIssues = [
  {
    keywords: ["wifi", "internet", "network", "no internet", "disconnect"],
    category: "Network",
    priority: "High",
    solution:
      "This looks like a network connectivity issue. Try the following steps:\n" +
      "1. Restart your WiFi router.\n" +
      "2. Turn WiFi off and on again on your device.\n" +
      "3. Forget the network and reconnect.\n" +
      "4. Check if other devices are able to connect.\n" +
      "5. Restart your system.\n" +
      "If the issue still continues, please contact the network support team."
  },
  {
    keywords: ["password", "login", "signin", "sign in", "can't login"],
    category: "Authentication",
    priority: "Medium",
    solution:
      "This seems like a login or password issue. Try the following steps:\n" +
      "1. Make sure your username and password are correct.\n" +
      "2. Use the 'Forgot Password' option to reset your password.\n" +
      "3. Clear your browser cache and try again.\n" +
      "4. Try logging in from another browser or device.\n" +
      "If you still cannot log in, please contact authentication support."
  },
  {
    keywords: ["printer", "print", "printing"],
    category: "Hardware",
    priority: "Low",
    solution:
      "This appears to be a printer-related issue. Try these steps:\n" +
      "1. Check if the printer is powered on.\n" +
      "2. Ensure the cable or network connection is working.\n" +
      "3. Check if paper and ink are available.\n" +
      "4. Restart the printer.\n" +
      "5. Reinstall or update printer drivers.\n" +
      "If the issue persists, contact hardware support."
  },
  {
    keywords: ["software", "install", "application", "app not working"],
    category: "Software",
    priority: "Medium",
    solution:
      "This looks like a software issue. Try these steps:\n" +
      "1. Restart your system.\n" +
      "2. Reinstall the application.\n" +
      "3. Check if you have admin/installation permissions.\n" +
      "4. Update the software to the latest version.\n" +
      "If the problem continues, raise a support ticket."
  },
  {
    keywords: ["slow", "lag", "hanging", "performance"],
    category: "Performance",
    priority: "Medium",
    solution:
      "Your system seems to be running slow. Try the following steps:\n" +
      "1. Close unnecessary background applications.\n" +
      "2. Restart your system.\n" +
      "3. Check disk space and free up storage.\n" +
      "4. Run antivirus scan.\n" +
      "5. Update system drivers.\n" +
      "If performance is still poor, contact IT support."
  },
  {
    keywords: ["crash", "crashing", "freeze", "shutdown"],
    category: "System",
    priority: "High",
    solution:
      "This looks like a system crash issue. Try these steps:\n" +
      "1. Restart your system.\n" +
      "2. Check for system updates.\n" +
      "3. Remove recently installed software.\n" +
      "4. Check RAM and CPU usage.\n" +
      "5. Run system diagnostics.\n" +
      "If the issue continues, escalate to system support."
  }
];

module.exports = commonIssues;