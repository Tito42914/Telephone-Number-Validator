const userInput = document.getElementById('user-input');
const checkBtn = document.getElementById('check-btn');
const clearBtn = document.getElementById('clear-btn');
const resultsDiv = document.getElementById('results-div');

// Regex pattern for valid US phone numbers
// Must handle: country code (optional 1), area code, and 7-digit number
// Valid formats include various combinations of spaces, dashes, and parentheses
function validatePhoneNumber(str) {
  // Pattern breakdown:
  // ^(1\s?)?              - Optional country code "1" with optional space
  // (\(\d{3}\)|\d{3})     - Area code: either (555) or 555
  // [\s\-]?               - Optional separator (space or dash)
  // \d{3}                 - First 3 digits
  // [\s\-]?               - Optional separator
  // \d{4}$                - Last 4 digits
  
  const phoneRegex = /^(1\s?)?(\(\d{3}\)|\d{3})[\s\-]?\d{3}[\s\-]?\d{4}$/;
  
  // Additional check: if parentheses are used, they must be matched
  const hasOpenParen = str.includes('(');
  const hasCloseParen = str.includes(')');
  
  // If one parenthesis exists without the other, it's invalid
  if (hasOpenParen !== hasCloseParen) {
    return false;
  }
  
  // If parentheses exist, check proper placement
  if (hasOpenParen) {
    const openIndex = str.indexOf('(');
    const closeIndex = str.indexOf(')');
    
    // Closing paren must come after opening paren
    if (closeIndex <= openIndex) {
      return false;
    }
    
    // Must have exactly 3 digits between parentheses
    const betweenParens = str.substring(openIndex + 1, closeIndex);
    if (!/^\d{3}$/.test(betweenParens)) {
      return false;
    }
  }
  
  return phoneRegex.test(str);
}

function checkPhoneNumber() {
  const inputValue = userInput.value.trim();
  
  // Check if input is empty
  if (inputValue === '') {
    alert('Please provide a phone number');
    return;
  }
  
  // Validate the phone number
  const isValid = validatePhoneNumber(inputValue);
  
  // Display result
  resultsDiv.className = isValid ? 'valid' : 'invalid';
  resultsDiv.textContent = isValid 
    ? `Valid US number: ${inputValue}`
    : `Invalid US number: ${inputValue}`;
}

function clearResults() {
  userInput.value = '';
  resultsDiv.textContent = '';
  resultsDiv.className = '';
  userInput.focus();
}

// Event listeners
checkBtn.addEventListener('click', checkPhoneNumber);
clearBtn.addEventListener('click', clearResults);

// Allow Enter key to check
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    checkPhoneNumber();
  }
});