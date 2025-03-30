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

            <h3>3D Interface Tweakables</h3>
            
            <p><strong>3D Rotation:</strong> x: ${config.rotation3D.x}°, y: ${config.rotation3D.y}°, z: ${config.rotation3D.z}°</p>
            <div class="cube-preview" style="transform: rotateX(${config.rotation3D.x}deg) rotateY(${config.rotation3D.y}deg) rotateZ(${config.rotation3D.z}deg)"></div>
            
            <p><strong>3D Model Scale:</strong> x: ${config.modelScale3D.x}, y: ${config.modelScale3D.y}, z: ${config.modelScale3D.z}</p>
            
            <p><strong>Camera Position:</strong> x: ${config.cameraPosition.x}, y: ${config.cameraPosition.y}, z: ${config.cameraPosition.z}</p>
            
            <p><strong>Field of View:</strong> ${config.fieldOfView}°</p>
            <div class="fov-preview">
                <div class="fov-indicator" style="transform: rotateY(${-config.fieldOfView/2}deg)"></div>
                <div class="fov-indicator" style="transform: rotateY(${config.fieldOfView/2}deg)"></div>
            </div>
            
            <p><strong>Light Position:</strong> x: ${config.lightPosition.x}, y: ${config.lightPosition.y}, z: ${config.lightPosition.z}</p>
            
            <p><strong>Light Intensity:</strong> <progress value="${config.lightIntensity}" max="100"></progress> ${config.lightIntensity}%</p>
            
            <div class="color-sample" style="background-color: ${config.lightColor}"></div>
            <p><strong>Light Color:</strong> ${config.lightColor}</p>
            
            <p><strong>Material Properties:</strong></p>
            <ul>
                <li>Roughness: <progress value="${config.material.roughness}" max="1" step="0.01"></progress> ${config.material.roughness}</li>
                <li>Metalness: <progress value="${config.material.metalness}" max="1" step="0.01"></progress> ${config.material.metalness}</li>
                <li>Opacity: <progress value="${config.material.opacity}" max="1" step="0.01"></progress> ${config.material.opacity}</li>
            </ul>
            
            <p><strong>Animation Curve:</strong> ${['Linear', 'Ease', 'Ease-In', 'Ease-Out', 'Bounce'][config.animationCurve]}</p>
            <div class="curve-preview curve-${config.animationCurve}"></div>
            
            <p><strong>Animation Duration:</strong> ${config.animationDuration}s</p>
            
            <p><strong>Environment Map Intensity:</strong> <progress value="${config.envMapIntensity}" max="1" step="0.01"></progress> ${config.envMapIntensity}</p>
            
            <p><strong>Shadow Settings:</strong></p>
            <ul>
                <li>Enabled: <span class="${config.shadowSettings.enabled ? 'flag-on' : 'flag-off'}">⬤</span></li>
                <li>Radius: ${config.shadowSettings.radius}</li>
                <li>Blur: ${config.shadowSettings.blur}</li>
                <li>Darkness: ${config.shadowSettings.darkness}</li>
            </ul>
            
            <p><strong>Model Preset:</strong> ${['Cube', 'Sphere', 'Torus', 'Character'][config.modelPreset]}</p>
            <div class="model-preview model-${config.modelPreset}"></div>
            
            <p><strong>Particle System:</strong></p>
            <ul>
                <li>Count: ${config.particleSystem.count}</li>
                <li>Size: ${config.particleSystem.size}</li>
                <li>Speed: ${config.particleSystem.speed}</li>
                <li>Spread: ${config.particleSystem.spread}</li>
            </ul>
            <div class="color-sample" style="background-color: ${config.particleSystem.color}"></div>
            <p>Particle Color: ${config.particleSystem.color}</p>
            <div class="particle-preview"></div>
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