// Wait for the entire HTML document to be loaded before running the script
document.addEventListener('DOMContentLoaded', function() {
    // 1. Select the necessary elements
    const colorBox = document.getElementById('color-box');
    const changeColorBtn = document.getElementById('change-color-btn');

    /**
     * @returns {string} A random hexadecimal color string.
     */
    function getRandomColor() {
        let color = Math.floor(Math.random() * 16777215).toString(16);

        return '#' + color.padStart(6, '0');
    }

    // 2. Add an event listener to the button
    changeColorBtn.addEventListener('click', function() {
        // 3. Generate a random color
        const newColor = getRandomColor();
        
        // 4. Change the background color of the color-box
        colorBox.style.backgroundColor = newColor;
    });
});