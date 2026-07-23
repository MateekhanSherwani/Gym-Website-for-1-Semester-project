document.getElementById('calculate').addEventListener('click', function() {  
    const height = parseFloat(document.getElementById('height').value);  
    if (isNaN(height) || height <= 0) {  
        document.getElementById('result').innerText = 'Please enter a valid height.';  
        return;  
    }  
    const idealWeight = (height * 30.48 - 100) * 0.9;  

    document.getElementById('result').innerText = `Your ideal body weight is: ${idealWeight.toFixed(2)} kg`;  
});