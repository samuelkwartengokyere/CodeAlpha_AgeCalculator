const display_output = document.getElementById('display')


function getDOB() {
    
    // Get the values from the input fields
    const dobInput = document.getElementById('inputDob').value;
    const currentDateInput = document.getElementById('cdate').value;


    // Validate if both dates are provided
    if (!dobInput || !currentDateInput) {
        alert('Please enter both Date of Birth and Current Date.');
        return;
    }


    // Convert input values to Date objects
    const dob = new Date(dobInput);
    const currentDate = new Date(currentDateInput);


    // Calculate age
    let age = currentDate.getFullYear() - dob.getFullYear();
    const monthDifference = currentDate.getMonth() - dob.getMonth();
    let day = currentDate.getDay() - dob.getDay()

   
    // Display the result
    display_output.style.display = 'block'
    display_output.textContent = `Your age is ${age} years, ${monthDifference} months and ${day} days .`;
    

}