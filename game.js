import * as config from 'config';
import * as configExtensions from 'config-extensions';
import { renderExtendedTweakables } from './display-extensions.js';

// Setup display element
const gameStatusElement = document.getElementById('game-status');
const showcaseElement = document.getElementById('showcase-area');

// Render all tweakable values to the page
function renderTweakableValues() {
    // Create display for all tweakable values
    let displayHTML = `
        <h2>Tweakable Variables Showcase</h2>
        <p class="intro-text">Explore and adjust these variables in the tweak menu to see real-time changes.</p>
        
        <div class="category-section">
            <div class="section-title">Basic Variables</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Integer Value</div>
                    <div class="value-content">${config.integerValue}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Float Value</div>
                    <div class="value-content">${config.floatValue}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Boolean Toggle</div>
                    <div class="value-content">${config.booleanToggle ? 'True' : 'False'}</div>
                    <span class="${config.booleanToggle ? 'flag-on' : 'flag-off'}">⬤</span>
                </div>
                
                <div class="value-item">
                    <div class="value-label">String Value</div>
                    <div class="value-content">"${config.stringValue}"</div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Visual Properties</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Color (Hex)</div>
                    <div class="color-sample" style="background-color: ${config.colorHex}"></div>
                    <div class="value-content">${config.colorHex}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Color (RGB)</div>
                    <div class="color-sample" style="background-color: rgb(${config.colorRGB.r}, ${config.colorRGB.g}, ${config.colorRGB.b})"></div>
                    <div class="value-content">rgb(${config.colorRGB.r}, ${config.colorRGB.g}, ${config.colorRGB.b})</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Scale Value</div>
                    <div style="display: inline-block; transform: scale(${config.scaleValue});">■</div>
                    <div class="value-content">${config.scaleValue}x</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Percentage Value</div>
                    <div class="percentage-bar" style="width: ${config.percentageValue}%"></div>
                    <div class="value-content">${config.percentageValue}%</div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Structured Data</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Object Value</div>
                    <div class="value-content">x: ${config.objectValue.x}, y: ${config.objectValue.y}, z: ${config.objectValue.z}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Array Value</div>
                    <div class="value-content">[${config.arrayValue.join(', ')}]</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Range Value</div>
                    <progress value="${config.rangeValue}" max="100"></progress>
                    <div class="value-content">${config.rangeValue}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Dropdown Value</div>
                    <div class="value-content">${['Small', 'Medium', 'Large'][config.dropdownValue]}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Flags</div>
                    <div class="value-content">
                        Option1: <span class="${config.flags.option1 ? 'flag-on' : 'flag-off'}">⬤</span>
                        Option2: <span class="${config.flags.option2 ? 'flag-on' : 'flag-off'}">⬤</span>
                        Option3: <span class="${config.flags.option3 ? 'flag-on' : 'flag-off'}">⬤</span>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Spatial & Time</div>
            <div class="value-display">
                <div class="value-item wide-item">
                    <div class="value-label">2D Position</div>
                    <div class="position-display">
                        <div class="position-marker" style="left: ${config.position2D.x}px; top: ${config.position2D.y}px;"></div>
                    </div>
                    <div class="value-content">x: ${config.position2D.x}, y: ${config.position2D.y}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">3D Position</div>
                    <div class="value-content">x: ${config.position3D.x}, y: ${config.position3D.y}, z: ${config.position3D.z}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Angle Value</div>
                    <svg height="100" width="100" style="background-color: #f0f0f0; border-radius: 50%; display: block; margin: 0 auto;">
                        <line x1="50" y1="50" x2="${50 + 40 * Math.cos(config.angleValue * Math.PI/180)}" 
                              y2="${50 + 40 * Math.sin(config.angleValue * Math.PI/180)}" 
                              style="stroke:red;stroke-width:2" />
                    </svg>
                    <div class="value-content">${config.angleValue}°</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Time Value</div>
                    <div class="value-content">${config.timeValue}s</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Velocity Value</div>
                    <div class="value-content">${config.velocityValue} units/s</div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">3D Properties</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">3D Rotation</div>
                    <div class="cube-preview" style="transform: rotateX(${config.rotation3D.x}deg) rotateY(${config.rotation3D.y}deg) rotateZ(${config.rotation3D.z}deg)"></div>
                    <div class="value-content">x: ${config.rotation3D.x}°, y: ${config.rotation3D.y}°, z: ${config.rotation3D.z}°</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">3D Model Scale</div>
                    <div class="value-content">x: ${config.modelScale3D.x}, y: ${config.modelScale3D.y}, z: ${config.modelScale3D.z}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Camera Position</div>
                    <div class="value-content">x: ${config.cameraPosition.x}, y: ${config.cameraPosition.y}, z: ${config.cameraPosition.z}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Field of View</div>
                    <div class="fov-preview">
                        <div class="fov-indicator" style="transform: rotateY(${-config.fieldOfView/2}deg)"></div>
                        <div class="fov-indicator" style="transform: rotateY(${config.fieldOfView/2}deg)"></div>
                    </div>
                    <div class="value-content">${config.fieldOfView}°</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Model Preset</div>
                    <div class="model-preview model-${config.modelPreset}"></div>
                    <div class="value-content">${['Cube', 'Sphere', 'Torus', 'Character'][config.modelPreset]}</div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Lighting & Materials</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Light Position</div>
                    <div class="value-content">x: ${config.lightPosition.x}, y: ${config.lightPosition.y}, z: ${config.lightPosition.z}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Light Intensity</div>
                    <progress value="${config.lightIntensity}" max="100"></progress>
                    <div class="value-content">${config.lightIntensity}%</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Light Color</div>
                    <div class="color-sample" style="background-color: ${config.lightColor}"></div>
                    <div class="value-content">${config.lightColor}</div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Material Properties</div>
                    <div class="value-content">
                        <div>Roughness: <progress value="${config.material.roughness}" max="1" step="0.01"></progress> ${config.material.roughness}</div>
                        <div>Metalness: <progress value="${config.material.metalness}" max="1" step="0.01"></progress> ${config.material.metalness}</div>
                        <div>Opacity: <progress value="${config.material.opacity}" max="1" step="0.01"></progress> ${config.material.opacity}</div>
                    </div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Env Map Intensity</div>
                    <progress value="${config.envMapIntensity}" max="1" step="0.01"></progress>
                    <div class="value-content">${config.envMapIntensity}</div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Animation & Effects</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Animation Curve</div>
                    <div class="curve-preview curve-${config.animationCurve}"></div>
                    <div class="value-content">${['Linear', 'Ease', 'Ease-In', 'Ease-Out', 'Bounce'][config.animationCurve]}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Animation Duration</div>
                    <div class="value-content">${config.animationDuration}s</div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Shadow Settings</div>
                    <div class="value-content">
                        <div>Enabled: <span class="${config.shadowSettings.enabled ? 'flag-on' : 'flag-off'}">⬤</span></div>
                        <div>Radius: ${config.shadowSettings.radius}</div>
                        <div>Blur: ${config.shadowSettings.blur}</div>
                        <div>Darkness: ${config.shadowSettings.darkness}</div>
                    </div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Particle System</div>
                    <div class="particle-preview"></div>
                    <div class="value-content">
                        <div>Count: ${config.particleSystem.count}</div>
                        <div>Size: ${config.particleSystem.size}</div>
                        <div>Speed: ${config.particleSystem.speed}</div>
                        <div>Spread: ${config.particleSystem.spread}</div>
                        <div>Color: <span class="color-sample" style="background-color: ${config.particleSystem.color}"></span> ${config.particleSystem.color}</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Advanced Data Types</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">CSS Gradient</div>
                    <div class="gradient-preview" style="background: linear-gradient(to right, ${config.gradientColors.start}, ${config.gradientColors.middle}, ${config.gradientColors.end})"></div>
                    <div class="value-content">${config.gradientColors.start} → ${config.gradientColors.middle} → ${config.gradientColors.end}</div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Map Values</div>
                    <div class="value-content">
                        ${Array.from(config.configMap.entries()).map(([key, value]) => 
                            `<div>${key}: <span class="${typeof value === 'boolean' ? (value ? 'flag-on' : 'flag-off') : ''}">
                            ${typeof value === 'boolean' ? '⬤' : value}</span></div>`
                        ).join('')}
                    </div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Set of Values</div>
                    <div class="value-content">${Array.from(config.uniqueLabels).map(label => 
                        `<span class="tag-item">${label}</span>`).join(' ')}
                    </div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Quaternion</div>
                    <div class="value-content">w: ${config.quaternionRotation.w.toFixed(2)}, 
                        x: ${config.quaternionRotation.x.toFixed(2)}, 
                        y: ${config.quaternionRotation.y.toFixed(2)}, 
                        z: ${config.quaternionRotation.z.toFixed(2)}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Date/Time</div>
                    <div class="value-content">${config.dateTimeValue.toLocaleString()}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Enum Selection</div>
                    <div class="value-content">${config.renderMode.options[config.renderMode.value]}</div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Physics Properties</div>
                    <div class="value-content">
                        <div>Mass: ${config.physicsBody.mass}</div>
                        <div>Restitution: ${config.physicsBody.restitution}</div>
                        <div>Friction: ${config.physicsBody.friction}</div>
                        <div>Static: <span class="${config.physicsBody.isStatic ? 'flag-on' : 'flag-off'}">⬤</span></div>
                        <div>Collision Group: ${config.physicsBody.collisionGroup}</div>
                    </div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Audio Settings</div>
                    <div class="audio-visualizer">
                        ${config.audioSettings.equalizerBands.map(value => 
                            `<div class="eq-band" style="height: ${value * 100}%"></div>`).join('')}
                    </div>
                    <div class="value-content">
                        <div>Volume: ${config.audioSettings.volume}</div>
                        <div>Pitch: ${config.audioSettings.pitch}</div>
                        <div>Bass: ${config.audioSettings.bass}</div>
                        <div>Treble: ${config.audioSettings.treble}</div>
                    </div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">Texture Tiling</div>
                    <div class="texture-preview" style="background-size: ${config.textureTiling.u * 25}% ${config.textureTiling.v * 25}%; 
                        background-position: ${config.textureTiling.offsetU * 100}% ${config.textureTiling.offsetV * 100}%"></div>
                    <div class="value-content">U: ${config.textureTiling.u}, V: ${config.textureTiling.v}</div>
                </div>
                
                <div class="value-item">
                    <div class="value-label">RGBA Color</div>
                    <div class="color-sample" style="background-color: rgba(${config.colorWithAlpha.r}, ${config.colorWithAlpha.g}, ${config.colorWithAlpha.b}, ${config.colorWithAlpha.a})"></div>
                    <div class="value-content">rgba(${config.colorWithAlpha.r}, ${config.colorWithAlpha.g}, ${config.colorWithAlpha.b}, ${config.colorWithAlpha.a})</div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Bezier Curve</div>
                    <svg height="120" width="120" style="background-color: #222; border-radius: 4px;">
                        <path d="M ${config.bezierControls[0].x} ${config.bezierControls[0].y} 
                                C ${config.bezierControls[1].x} ${config.bezierControls[1].y}, 
                                  ${config.bezierControls[2].x} ${config.bezierControls[2].y}, 
                                  ${config.bezierControls[3].x} ${config.bezierControls[3].y}" 
                              stroke="#2196F3" fill="none" stroke-width="2"/>
                        ${config.bezierControls.map((point, i) => 
                            `<circle cx="${point.x}" cy="${point.y}" r="3" fill="${i === 0 || i === 3 ? '#4CAF50' : '#FFC107'}"/>`
                        ).join('')}
                    </svg>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Character Stats</div>
                    <div class="char-stats-display">
                        <div class="stats-section">
                            <div class="stats-title">Attributes</div>
                            <div class="stats-bars">
                                ${Object.entries(config.characterStats.baseAttributes).map(([key, value]) => 
                                    `<div class="stat-row">
                                        <div class="stat-name">${key}</div>
                                        <div class="stat-bar">
                                            <div class="stat-fill" style="width: ${value * 5}%"></div>
                                        </div>
                                        <div class="stat-value">${value}</div>
                                    </div>`
                                ).join('')}
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Weather Effects</div>
                    <div class="weather-preview">
                        <div class="weather-rain" style="opacity: ${config.weatherEffects.rain.intensity}"></div>
                        <div class="weather-fog" style="opacity: ${config.weatherEffects.fog.density}; background-color: ${config.weatherEffects.fog.color}"></div>
                    </div>
                    <div class="value-content">
                        <div>Rain: ${config.weatherEffects.rain.intensity * 100}%</div>
                        <div>Fog: ${config.weatherEffects.fog.density * 100}%</div>
                        <div>Wind: ${config.weatherEffects.wind.speed} m/s</div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="category-section">
            <div class="section-title">Advanced Types</div>
            <div class="value-display">
                <div class="value-item">
                    <div class="value-label">Trigger Button</div>
                    <div class="value-content">${config.triggerButton}</div>
                </div>
            </div>
        </div>
        
    `;
    
    // Append the extended tweakable showcase
    displayHTML += renderExtendedTweakables();
    
    showcaseElement.innerHTML = displayHTML;
    
    // Update the trigger button status
    const buttonStatus = config.triggerButton % 2 === 0 ? "Ready" : "Triggered!";
    gameStatusElement.innerHTML = `<span class="status-label">Trigger Button Status:</span> <span class="status-value">${buttonStatus}</span>`;
}

// Initialize and start update loop
renderTweakableValues();

// Update loop to keep the display in sync with tweakable values
setInterval(() => {
    renderTweakableValues();
}, 100);