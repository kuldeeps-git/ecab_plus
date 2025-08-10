//check empty function
const isRequired = value => value === '' ? false : true;

//check min and max between
const isBetween = (length, min, max) => length < min || length > max ? false : true;

// check the email is valid
const isEmailValid = (email) => {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
};

// functions that show the error 

const showError = (input, message) => {
    // get the form-field element
    const formField = input.parentElement;
    console.log(formField);
    // add the error class
    formField.classList.remove('success');
    formField.classList.add('error');

    // show the error message
    const error = formField.querySelector('small');
    error.textContent = message;
};

// functions that show the success
const showSuccess = (input) => {
    // get the form-field element
    const formField = input.parentElement;

    // remove the error class
    formField.classList.remove('error');
    formField.classList.add('success');

    // hide the error message
    const error = formField.querySelector('small');
    error.textContent = '';
}

const debounce = (fn, delay = 500) => {
    let timeoutId;
    return (...args) => {
        // cancel the previous timer
        if (timeoutId) {
            clearTimeout(timeoutId);
        }
        // setup a new timer
        timeoutId = setTimeout(() => {
            fn.apply(null, args)
        }, delay);
    };
};
//Validate the username field

const checkUsername = (element) => {

    let valid = false;
    const min = 3,
        max = 25;

    const username = element.value.trim();

    if (!isRequired(username)) {
        showError(element, 'Username cannot be blank.');
    } else if (!isBetween(username.length, min, max)) {
        showError(element, `Username must be between ${min} and ${max} characters.`)
    } else {
        showSuccess(element);
        valid = true;
    }
    return valid;
}

// Validate the email field
const checkEmail = (element) => {
    let valid = false;
    const email = element.value.trim();
    if (!isRequired(email)) {
        showError(element, 'Email cannot be blank.');
    } else if (!isEmailValid(email)) {
        showError(element, 'Email is not valid.')
    } else {
        showSuccess(element);
        valid = true;
    }
    return valid;
}

module.exports = {
    checkUsername: checkUsername(element),
    checkEmail: checkEmail(element),
    debounce: debounce(fn,delay)
}
//extra for pwd

//  check if a password is strong,
// const isPasswordSecure = (password) => {
//     const re = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})");
//     return re.test(password);
// };
/*
^	The password starts
(?=.*[a-z])	The password must contain at least one lowercase character
(?=.*[A-Z])	The password must contain at least one uppercase character
(?=.*[0-9])	The password must contain at least one number
(?=.*[!@#$%^&*])	The password must contain at least one special character.
(?=.{8,})	The password must be eight characters or longer

*/

// Validate the password field
// const checkPassword = () => {

//     let valid = false;

//     const password = passwordEl.value.trim();

//     if (!isRequired(password)) {
//         showError(passwordEl, 'Password cannot be blank.');
//     } else if (!isPasswordSecure(password)) {
//         showError(passwordEl, 'Password must has at least 8 characters that include at least 1 lowercase character, 1 uppercase characters, 1 number, and 1 special character in (!@#$%^&*)');
//     } else {
//         showSuccess(passwordEl);
//         valid = true;
//     }

//     return valid;
// };

// Validate the confirm password field

// const checkConfirmPassword = () => {
//     let valid = false;
//     // check confirm password
//     const confirmPassword = confirmPasswordEl.value.trim();
//     const password = passwordEl.value.trim();

//     if (!isRequired(confirmPassword)) {
//         showError(confirmPasswordEl, 'Please enter the password again');
//     } else if (password !== confirmPassword) {
//         showError(confirmPasswordEl, 'Confirm password does not match');
//     } else {
//         showSuccess(confirmPasswordEl);
//         valid = true;
//     }

//     return valid;
// };