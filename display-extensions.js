// Additional display functions for the extended tweakable variables
import * as config from 'config';
import * as extensions from './config-extensions.js';

export function renderExtendedTweakables() {
    return `
        <div class="category-section">
            <div class="section-title">Advanced Data Visualization</div>
            <div class="value-display">
                <div class="value-item wide-item">
                    <div class="value-label">Curve Editor Points</div>
                    <svg height="150" width="300" style="background-color: #222; border-radius: 4px;">
                        <polyline 
                            points="${extensions.curveEditorPoints.map(p => `${p.x * 300},${150 - p.y * 150}`).join(' ')}" 
                            stroke="#2196F3" 
                            fill="none" 
                            stroke-width="2"/>
                        ${extensions.curveEditorPoints.map(p => 
                            `<circle cx="${p.x * 300}" cy="${150 - p.y * 150}" r="4" fill="#FFC107"/>`
                        ).join('')}
                    </svg>
                    <div class="value-content">${JSON.stringify(extensions.curveEditorPoints)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Vector 4D</div>
                    <div class="value-content">
                        x: ${extensions.vector4Value.x}, 
                        y: ${extensions.vector4Value.y}, 
                        z: ${extensions.vector4Value.z}, 
                        w: ${extensions.vector4Value.w}
                    </div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">Color Gradient</div>
                    <div style="height: 30px; border-radius: 4px; margin: 10px 0; 
                         background: linear-gradient(to right, 
                            ${extensions.colorGradient.map(stop => `${stop.color} ${stop.position * 100}%`).join(', ')});">
                    </div>
                    <div class="value-content">
                        ${extensions.colorGradient.map(stop => 
                            `<div><span class="color-sample" style="background-color: ${stop.color}"></span> 
                             ${stop.color} at ${stop.position * 100}%</div>`
                        ).join('')}
                    </div>
                </div>

                <div class="value-item">
                    <div class="value-label">Runtime Code Expression</div>
                    <div class="value-content">${extensions.codeExpression}</div>
                    <div>
                        Result: <span id="code-expression-result"></span>
                        <script>
                            // For demo purposes
                            document.getElementById('code-expression-result').textContent = 
                                eval(${JSON.stringify(extensions.codeExpression)}.replace('time', '0.5').replace('amplitude', '10'));
                        </script>
                    </div>
                </div>

                <div class="value-item">
                    <div class="value-label">Bitmask Value</div>
                    <div class="value-content">${extensions.bitmaskValue} (Binary: ${extensions.bitmaskValue.toString(2).padStart(8, '0')})</div>
                    <div>
                        ${[0, 1, 2, 3, 4, 5, 6, 7].map(bit => 
                            `<span class="${(extensions.bitmaskValue & (1 << bit)) ? 'flag-on' : 'flag-off'}">Bit ${bit}</span>`
                        ).join(' ')}
                    </div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">Color Palette</div>
                    <div style="display: flex; gap: 5px; margin: 10px 0;">
                        ${extensions.colorPalette.map(color => 
                            `<div style="width: 30px; height: 30px; background-color: ${color}; border-radius: 4px;"></div>`
                        ).join('')}
                    </div>
                    <div class="value-content">${JSON.stringify(extensions.colorPalette)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Spring Physics</div>
                    <div class="spring-preview" style="position: relative; height: 60px; background: #333; margin: 10px 0; overflow: hidden;">
                        <div style="position: absolute; top: 30px; left: 0; width: 100%; height: 1px; background: #666;"></div>
                        <div style="position: absolute; top: 15px; left: ${extensions.springPhysics.restLength}px; width: 10px; height: 10px; 
                             background: #4CAF50; border-radius: 50%;"></div>
                    </div>
                    <div class="value-content">
                        <div>Stiffness: ${extensions.springPhysics.stiffness}</div>
                        <div>Damping: ${extensions.springPhysics.damping}</div>
                    </div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">Text Formatting</div>
                    <div style="
                        font-family: ${extensions.textFormatting.font};
                        font-size: ${extensions.textFormatting.size}px;
                        line-height: ${extensions.textFormatting.lineHeight};
                        letter-spacing: ${extensions.textFormatting.letterSpacing}px;
                        font-weight: ${extensions.textFormatting.bold ? 'bold' : 'normal'};
                        font-style: ${extensions.textFormatting.italic ? 'italic' : 'normal'};
                        text-decoration: ${extensions.textFormatting.underline ? 'underline' : 'none'};
                        text-align: ${extensions.textFormatting.alignment};
                        text-transform: ${extensions.textFormatting.textTransform};
                        background: #333;
                        padding: 10px;
                        margin: 10px 0;
                        border-radius: 4px;
                    ">
                        The quick brown fox jumps over the lazy dog.
                    </div>
                    <div class="value-content">${JSON.stringify(extensions.textFormatting)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Mesh Deform Weights</div>
                    <div style="display: flex; align-items: flex-end; height: 50px; gap: 5px; margin: 10px 0;">
                        ${extensions.meshDeformWeights.map(weight => 
                            `<div style="flex: 1; background-color: #4CAF50; height: ${weight * 100}%;"></div>`
                        ).join('')}
                    </div>
                    <div class="value-content">${JSON.stringify(extensions.meshDeformWeights)}</div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">Timeline Keyframes</div>
                    <div style="position: relative; height: 60px; background: #333; margin: 10px 0; border-radius: 4px;">
                        <div style="position: absolute; top: 30px; left: 0; width: 100%; height: 1px; background: #666;"></div>
                        ${extensions.timelineKeyframes.map(keyframe => 
                            `<div style="position: absolute; 
                                         left: ${(keyframe.time / 5) * 100}%; 
                                         top: ${30 - (keyframe.value * 30)}px; 
                                         width: 8px; height: 8px; 
                                         background: #FFC107; 
                                         border-radius: 50%; 
                                         transform: translate(-50%, -50%);" 
                                 title="${keyframe.time}s: ${keyframe.value} (${keyframe.easing})"></div>`
                        ).join('')}
                    </div>
                    <div class="value-content">${JSON.stringify(extensions.timelineKeyframes)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Noise Settings</div>
                    <div class="noise-preview" style="height: 80px; background: #333; margin: 10px 0; border-radius: 4px;"></div>
                    <div class="value-content">
                        <div>Seed: ${extensions.noiseSettings.seed}</div>
                        <div>Octaves: ${extensions.noiseSettings.octaves}</div>
                        <div>Frequency: ${extensions.noiseSettings.frequency}</div>
                    </div>
                </div>
                
                <div class="value-item wide-item">
                    <div class="value-label">Shader Uniforms</div>
                    <div style="height: 80px; background: linear-gradient(
                                45deg, 
                                #000000 0%,
                                #ff0000 ${extensions.shaderUniforms.intensity * 100}%,
                                #00ff00 ${50 + extensions.shaderUniforms.intensity * 25}%,
                                #0000ff 100%); 
                                margin: 10px 0; 
                                border-radius: 4px;"></div>
                    <div class="value-content">${JSON.stringify(extensions.shaderUniforms)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Pattern Settings</div>
                    <div style="height: 80px; 
                                background-color: ${extensions.patternSettings.colorA}; 
                                background-image: ${getPatternBackground(extensions.patternSettings)};
                                margin: 10px 0; 
                                border-radius: 4px;"></div>
                    <div class="value-content">${JSON.stringify(extensions.patternSettings)}</div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">Image Filters</div>
                    <div style="height: 80px; 
                                background: linear-gradient(to right, #ff0000, #00ff00, #0000ff);
                                filter: brightness(${extensions.imageFilters.brightness}) 
                                        contrast(${extensions.imageFilters.contrast}) 
                                        saturate(${extensions.imageFilters.saturation}) 
                                        hue-rotate(${extensions.imageFilters.hue}deg) 
                                        blur(${extensions.imageFilters.blur}px) 
                                        sepia(${extensions.imageFilters.sepia}) 
                                        ${extensions.imageFilters.invert ? 'invert(1)' : ''} 
                                        ${extensions.imageFilters.grayscale ? 'grayscale(1)' : ''};
                                margin: 10px 0; 
                                border-radius: 4px;"></div>
                    <div class="value-content">${JSON.stringify(extensions.imageFilters)}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Geographic Coordinates</div>
                    <div style="height: 80px; background: #333; margin: 10px 0; border-radius: 4px; display: flex; justify-content: center; align-items: center;">
                        <div style="font-size: 12px; color: #ccc;">
                            📍 ${extensions.geoCoordinates.latitude.toFixed(4)}, ${extensions.geoCoordinates.longitude.toFixed(4)}
                        </div>
                    </div>
                    <div class="value-content">Lat: ${extensions.geoCoordinates.latitude}, Long: ${extensions.geoCoordinates.longitude}</div>
                </div>

                <div class="value-item">
                    <div class="value-label">Complex Number</div>
                    <div style="height: 80px; background: #333; margin: 10px 0; border-radius: 4px; position: relative;">
                        <div style="position: absolute; top: 40px; left: 0; width: 100%; height: 1px; background: #555;"></div>
                        <div style="position: absolute; top: 0; left: 40px; width: 1px; height: 100%; background: #555;"></div>
                        <div style="position: absolute; 
                                    top: 40px; 
                                    left: 40px; 
                                    transform: translate(${extensions.complexNumber.real * 10}px, ${-extensions.complexNumber.imaginary * 10}px); 
                                    width: 8px; 
                                    height: 8px; 
                                    background: #FFC107; 
                                    border-radius: 50%;"></div>
                    </div>
                    <div class="value-content">${extensions.complexNumber.real} + ${extensions.complexNumber.imaginary}i</div>
                </div>

                <div class="value-item wide-item">
                    <div class="value-label">AI Behavior Parameters</div>
                    <div class="ai-params-display" style="margin: 10px 0;">
                        ${Object.entries(extensions.aiBehaviorParams).map(([key, value]) => 
                            `<div class="stat-row">
                                <div class="stat-name">${key}</div>
                                <div class="stat-bar">
                                    <div class="stat-fill" style="width: ${value * 100}%"></div>
                                </div>
                                <div class="stat-value">${value.toFixed(1)}</div>
                            </div>`
                        ).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function getPatternBackground(settings) {
    switch(settings.type) {
        case 'cellular':
            return `repeating-conic-gradient(${settings.colorA} 0% 25%, ${settings.colorB} 0% 50%)`;
        case 'voronoi':
            return `conic-gradient(from ${settings.irregularity * 360}deg at ${settings.density * 100}% 50%, 
                    ${settings.colorA} 40%, ${settings.colorB} 0)`;
        case 'maze':
            return `repeating-linear-gradient(
                90deg,
                ${settings.colorA} 0%,
                ${settings.colorA} ${settings.density * 20}px,
                ${settings.colorB} ${settings.density * 20}px,
                ${settings.colorB} ${settings.density * 40}px
            )`;
        default: // dots
            return `radial-gradient(
                ${settings.colorB} ${settings.cellSize * settings.density}px,
                ${settings.colorA} ${settings.cellSize * settings.density}px
            )`;
    }
}
