// Global counter for authors
var totalAuthors = 1;

// Initialize form when page loads
window.onload = function() {
    setupFirstAuthor();
};

// Setup the first author block
function setupFirstAuthor() {
    var container = document.getElementById('authors-container');
    var firstBlock = container.querySelector('.author-entry');
    firstBlock.dataset.authorId = "1";
}

// Add new author entry
function addAuthor() {
    totalAuthors++;
    var container = document.getElementById('authors-container');
    
    var newEntry = document.createElement('div');
    newEntry.className = 'author-entry';
    newEntry.dataset.authorId = totalAuthors;
    
    newEntry.innerHTML = `
        <label for="Name-${totalAuthors}">Name:</label><br>
        <input type="text" id="Name-${totalAuthors}" name="Name-${totalAuthors}" class="author-name" placeholder="Enter author name..." required><br><br>
        
        <label for="email-${totalAuthors}">Email:</label><br>
        <input type="email" id="email-${totalAuthors}" name="email-${totalAuthors}" class="author-email" placeholder="Enter author email address..." required><br><br>
        
        <label for="affiliation-${totalAuthors}">Affiliation:</label><br>
        <input type="text" id="affiliation-${totalAuthors}" name="affiliation-${totalAuthors}" class="author-affiliation" minlength="10" maxlength="100" placeholder="Enter author affiliation (10-100 characters)..." required><br><br>
    `;
    
    container.appendChild(newEntry);
}

// Remove last author
function removeLastAuthor() {
    if (totalAuthors <= 1) {
        showErrorMessage('At least one author required!');
        return;
    }
    
    var container = document.getElementById('authors-container');
    var lastEntry = container.lastElementChild;
    if (lastEntry && lastEntry.classList.contains('author-entry')) {
        container.removeChild(lastEntry);
        totalAuthors--;
        clearFieldValidation(lastEntry);
    }
}

// Email validation using regex
function validateEmail(emailValue) {
    var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return emailRegex.test(emailValue);
}

// Keywords validation
function validateKeywords(keywordsValue) {
    var keywordsArray = keywordsValue.split(',');
    var validKeywords = 0;
    for (var i = 0; i < keywordsArray.length; i++) {
        if (keywordsArray[i].trim().length > 0) {
            validKeywords++;
        }
    }
    return validKeywords > 0;
}

// Validate single author
function validateOneAuthor(authorNumber) {
    var errors = [];
    var nameInput = document.getElementById('Name-' + authorNumber);
    var emailInput = document.getElementById('email-' + authorNumber);
    var affilInput = document.getElementById('affiliation-' + authorNumber);
    
    // Name check
    if (!nameInput.value.trim()) {
        errors.push('Author ' + authorNumber + ': Name required');
        setInvalidStyle(nameInput);
    } else {
        setValidStyle(nameInput);
    }
    
    // Email check
    if (!emailInput.value.trim()) {
        errors.push('Author ' + authorNumber + ': Email required');
        setInvalidStyle(emailInput);
    } else if (!validateEmail(emailInput.value)) {
        errors.push('Author ' + authorNumber + ': Invalid email format');
        setInvalidStyle(emailInput);
    } else {
        setValidStyle(emailInput);
    }
    
    // Affiliation check
    if (!affilInput.value.trim()) {
        errors.push('Author ' + authorNumber + ': Affiliation required');
        setInvalidStyle(affilInput);
    } else if (affilInput.value.length < 10 || affilInput.value.length > 100) {
        errors.push('Author ' + authorNumber + ': Affiliation 10-100 characters');
        setInvalidStyle(affilInput);
    } else {
        setValidStyle(affilInput);
    }
    
    return errors;
}

// Field styling helpers
function setValidStyle(fieldElement) {
    fieldElement.className = 'valid-field';
}

function setInvalidStyle(fieldElement) {
    fieldElement.className = 'invalid-field';
}

function clearFieldValidation(containerElement) {
    if (containerElement) {
        var inputs = containerElement.querySelectorAll('input');
        for (var i = 0; i < inputs.length; i++) {
            inputs[i].className = '';
        }
    }
}

// Show error in reg-message div
function showErrorMessage(errorList) {
    var messageDiv = document.getElementById('reg-message');
    messageDiv.innerHTML = errorList.join('<br>');
    messageDiv.className = 'error-message show';
}

// Clear error message
function clearErrorMessage() {
    var messageDiv = document.getElementById('reg-message');
    messageDiv.innerHTML = '';
    messageDiv.className = 'error-message';
}

// Clear all field styles
function clearAllFieldStyles() {
    var allInputs = document.querySelectorAll('input, textarea');
    for (var i = 0; i < allInputs.length; i++) {
        allInputs[i].className = '';
    }
}

// Show success page
function showSuccess() {
    document.body.innerHTML = `
        <div style="text-align:center; padding:50px; background:#d4f4d4; margin:20px; border-radius:8px;">
            <h1 style="color:#155724;">Submission Successful!</h1>
            <p style="font-size:18px;">Your paper has been received successfully.</p>
            <button onclick="location.reload()" style="padding:12px 24px; background:#28a745; color:white; border:none; border-radius:4px; font-size:16px; cursor:pointer;">
                Submit Another Paper
            </button>
        </div>
    `;
}

// Main validation function
function validation(event) {
    event.preventDefault();
    
    clearErrorMessage();
    clearAllFieldStyles();
    
    var allErrors = [];
    
    // Basic fields
    var titleField = document.getElementById('title');
    var abstractField = document.getElementById('Abstract');
    var keywordsField = document.getElementById('keywords');
    var paperField = document.getElementById('paper');
    
    if (!titleField.value.trim()) {
        allErrors.push('Title is required');
        setInvalidStyle(titleField);
    } else {
        setValidStyle(titleField);
    }
    
    if (!abstractField.value.trim()) {
        allErrors.push('Abstract is required');
        setInvalidStyle(abstractField);
    } else {
        setValidStyle(abstractField);
    }
    
    if (!keywordsField.value.trim() || !validateKeywords(keywordsField.value)) {
        allErrors.push('Keywords required (comma-separated, at least one)');
        setInvalidStyle(keywordsField);
    } else {
        setValidStyle(keywordsField);
    }
    
    // PDF file validation
    if (!paperField.files || paperField.files.length === 0) {
        allErrors.push('PDF file is required');
        setInvalidStyle(paperField);
    } else {
        var fileObj = paperField.files[0];
        if (fileObj.type !== 'application/pdf') {
            allErrors.push('Please upload a PDF file only');
            setInvalidStyle(paperField);
        } else if (fileObj.size > 10 * 1024 * 1024) {
            allErrors.push('PDF file must be smaller than 10MB');
            setInvalidStyle(paperField);
        } else {
            setValidStyle(paperField);
        }
    }
    
    // All authors validation
    for (var authorId = 1; authorId <= totalAuthors; authorId++) {
        var authorErrors = validateOneAuthor(authorId);
        allErrors = allErrors.concat(authorErrors);
    }
    
    if (allErrors.length > 0) {
        showErrorMessage(allErrors);
        return false;
    }
    
    // Success
    showSuccess();
    return false;
}
