const commonIssues = require("../data/commonIssues");

const classifyIssue = (message) => {
  const lowerMessage = message?.toLowerCase() || "";

  let bestMatch = null;
  let maxMatches = 0;

  for (const issue of commonIssues) {
    let matchCount = 0;

    for (const keyword of issue.keywords) {
      if (lowerMessage.includes(keyword.toLowerCase())) {
        matchCount++;
      }
    }

    // 🔥 choose issue with highest keyword match
    if (matchCount > maxMatches) {
      maxMatches = matchCount;
      bestMatch = issue;
    }
  }

  // ✅ return only if match found
  if (bestMatch) {
    return bestMatch;
  }

  // ❌ return null → allow chatbot fallback
  return null;
};

module.exports = classifyIssue;