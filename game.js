import * as config from 'config';

// Setup display element
const gameStatusElement = document.getElementById('game-status');
const showcaseElement = document.getElementById('showcase-area');

// Render all tweakable values to the page
function renderTweakableValues() {
    // Create display for all tweakable values
    let displayHTML = `
        <h2>Tweakable Variables Showcase</h2>
        <div class="value-display">
            <p><strong>Integer Value:</strong> ${config.integerValue}</p>
            <p><strong>Float Value:</strong> ${config.floatValue}</p>
            <p><strong>Boolean Toggle:</strong> ${config.booleanToggle}</p>
            <p><strong>String Value:</strong> "${config.stringValue}"</p>
            
            <div class="color-sample" style="background-color: ${config.colorHex}"></div>
            <p><strong>Color (Hex):</strong> ${config.colorHex}</p>
            
            <div class="color-sample" style="background-color: rgb(${config.colorRGB.r}, ${config.colorRGB.g}, ${config.colorRGB.b})"></div>
            <p><strong>Color (RGB):</strong> rgb(${config.colorRGB.r}, ${config.colorRGB.g}, ${config.colorRGB.b})</p>
            
            <p><strong>Object Value:</strong> x: ${config.objectValue.x}, y: ${config.objectValue.y}, z: ${config.objectValue.z}</p>
            <p><strong>Array Value:</strong> [${config.arrayValue.join(', ')}]</p>
            <p><strong>Range Value:</strong> <progress value="${config.rangeValue}" max="100"></progress> ${config.rangeValue}</p>
            
            <p><strong>Dropdown Value:</strong> ${['Small', 'Medium', 'Large'][config.dropdownValue]}</p>
            
            <svg height="100" width="100" style="background-color: #f0f0f0;">
                <line x1="50" y1="50" x2="${50 + 40 * Math.cos(config.angleValue * Math.PI/180)}" 
                      y2="${50 + 40 * Math.sin(config.angleValue * Math.PI/180)}" 
                      style="stroke:red;stroke-width:2" />
            </svg>
            <p><strong>Angle Value:</strong> ${config.angleValue}°</p>
            
            <div class="position-display">
                <div class="position-marker" style="left: ${config.position2D.x}px; top: ${config.position2D.y}px;"></div>
            </div>
            <p><strong>2D Position:</strong> x: ${config.position2D.x}, y: ${config.position2D.y}</p>
            
            <p><strong>3D Position:</strong> x: ${config.position3D.x}, y: ${config.position3D.y}, z: ${config.position3D.z}</p>
            <p><strong>Time Value:</strong> ${config.timeValue}s</p>
            <p><strong>Percentage Value:</strong> <div class="percentage-bar" style="width: ${config.percentageValue}%"></div> ${config.percentageValue}%</p>
            <p><strong>Velocity Value:</strong> ${config.velocityValue} units/s</p>
            <p><strong>Scale Value:</strong> <div style="display: inline-block; transform: scale(${config.scaleValue});">■</div> ${config.scaleValue}x</p>
            
            <p><strong>Flags:</strong> 
                Option1: <span class="${config.flags.option1 ? 'flag-on' : 'flag-off'}">⬤</span>
                Option2: <span class="${config.flags.option2 ? 'flag-on' : 'flag-off'}">⬤</span>
                Option3: <span class="${config.flags.option3 ? 'flag-on' : 'flag-off'}">⬤</span>
            </p>
        </div>
    `;
    
    showcaseElement.innerHTML = displayHTML;
    
    // Update the trigger button status
    const buttonStatus = config.triggerButton % 2 === 0 ? "Ready" : "Triggered!";
    gameStatusElement.textContent = `Trigger Button Status: ${buttonStatus}`;
}

// Initialize and start update loop
renderTweakableValues();

// Update loop to keep the display in sync with tweakable values
setInterval(() => {
    renderTweakableValues();
}, 100);