// Character data stored in memory
const characterData = {
    characterName: '',
    playerName: '',
    house: '',
    concept: '',
    faction: '',
    archetype: '',
    skills: {
        Battle: 4,
        Communicate: 4,
        Discipline: 4,
        Move: 4,
        Understand: 4
    },
    primarySkill: '',
    secondarySkill: '',
    bonusPoints: {
        Battle: 0,
        Communicate: 0,
        Discipline: 0,
        Move: 0,
        Understand: 0
    },
    focuses: [],
    drives: {
        Duty: '',
        Faith: '',
        Justice: '',
        Power: '',
        Truth: ''
    },
    statements: [],
    talents: [],
    traits: [],
    ambition: '',
    assets: [],
    background: '',
    allies: '',
    rivals: '',
    appearance: '',
    notes: ''
};

let currentStep = 1;
const totalSteps = 12;

const stepNames = [
    'Informations de base',
    'Concept et archétype',
    'Compétences',
    'Focalisations',
    'Principes',
    'Énoncés de principes',
    'Talents',
    'Traits de personnalité',
    'Ambition',
    'Atouts',
    'Historique et relations',
    'Détails supplémentaires'
];

const driveNames = {
    Duty: 'Devoir',
    Faith: 'Foi',
    Justice: 'Justice',
    Power: 'Pouvoir',
    Truth: 'Vérité'
};

// Navigation functions
function updateProgress() {
    const progress = (currentStep / totalSteps) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressStep').textContent = `Étape ${currentStep}/${totalSteps}`;
    document.getElementById('progressLabel').textContent = stepNames[currentStep - 1];
}

function showStep(step) {
    document.querySelectorAll('.step').forEach(el => el.classList.remove('active'));
    const stepElement = document.querySelector(`[data-step="${step}"]`);
    if (stepElement) {
        stepElement.classList.add('active');
    }
    
    // Update button visibility
    document.getElementById('prevBtn').style.display = step > 1 ? 'block' : 'none';
    
    if (step === 13) {
        document.getElementById('nextBtn').style.display = 'none';
    } else {
        document.getElementById('nextBtn').style.display = 'block';
        document.getElementById('nextBtn').textContent = step === 12 ? 'Générer ma fiche' : 'Suivant';
    }
    
    updateProgress();
}

function validateStep(step) {
    switch(step) {
        case 1:
            return document.getElementById('characterName').value.trim() !== '' &&
                   document.getElementById('playerName').value.trim() !== '' &&
                   document.getElementById('house').value.trim() !== '';
        case 2:
            return document.getElementById('concept').value.trim() !== '' &&
                   document.getElementById('faction').value !== '' &&
                   document.getElementById('archetype').value !== '';
        case 3:
            return validateSkills();
        case 4:
            return document.getElementById('focus1').value.trim() !== '' &&
                   document.getElementById('focus2').value.trim() !== '' &&
                   document.getElementById('focus3').value.trim() !== '' &&
                   document.getElementById('focus4').value.trim() !== '';
        case 5:
            return validateDrives();
        case 6:
            return document.getElementById('statement1').value.trim() !== '' &&
                   document.getElementById('statement2').value.trim() !== '' &&
                   document.getElementById('statement3').value.trim() !== '';
        case 7:
            return document.getElementById('talent1').value.trim() !== '' &&
                   document.getElementById('talent2').value.trim() !== '' &&
                   document.getElementById('talent3').value.trim() !== '';
        case 8:
            return document.getElementById('trait1').value.trim() !== '' &&
                   document.getElementById('trait2').value.trim() !== '';
        case 9:
            return document.getElementById('ambition').value.trim() !== '';
        case 10:
            return document.getElementById('asset1').value.trim() !== '';
        case 11:
            return document.getElementById('background').value.trim() !== '';
        case 12:
            return true; // Optional fields
        default:
            return true;
    }
}

function validateSkills() {
    const primary = document.getElementById('primarySkill').value;
    const secondary = document.getElementById('secondarySkill').value;
    
    if (!primary || !secondary) return false;
    if (primary === secondary) {
        alert('Les compétences primaire et secondaire doivent être différentes.');
        return false;
    }
    
    // Check bonus points
    const totalBonus = Object.values(characterData.bonusPoints).reduce((a, b) => a + b, 0);
    return totalBonus === 5;
}

function validateDrives() {
    const values = [];
    const selects = document.querySelectorAll('.drive-select');
    
    for (let select of selects) {
        if (!select.value) return false;
        if (values.includes(select.value)) {
            document.getElementById('drivesError').textContent = 'Chaque score doit être unique !';
            document.getElementById('drivesError').style.display = 'block';
            return false;
        }
        values.push(select.value);
    }
    
    document.getElementById('drivesError').style.display = 'none';
    return true;
}

function saveStepData(step) {
    switch(step) {
        case 1:
            characterData.characterName = document.getElementById('characterName').value;
            characterData.playerName = document.getElementById('playerName').value;
            characterData.house = document.getElementById('house').value;
            break;
        case 2:
            characterData.concept = document.getElementById('concept').value;
            characterData.faction = document.getElementById('faction').value;
            characterData.archetype = document.getElementById('archetype').value;
            break;
        case 3:
            characterData.primarySkill = document.getElementById('primarySkill').value;
            characterData.secondarySkill = document.getElementById('secondarySkill').value;
            // Skills already updated by updateSkills function
            break;
        case 4:
            characterData.focuses = [
                document.getElementById('focus1').value,
                document.getElementById('focus2').value,
                document.getElementById('focus3').value,
                document.getElementById('focus4').value
            ];
            break;
        case 5:
            characterData.drives.Duty = document.getElementById('driveDuty').value;
            characterData.drives.Faith = document.getElementById('driveFaith').value;
            characterData.drives.Justice = document.getElementById('driveJustice').value;
            characterData.drives.Power = document.getElementById('drivePower').value;
            characterData.drives.Truth = document.getElementById('driveTruth').value;
            break;
        case 6:
            characterData.statements = [
                document.getElementById('statement1').value,
                document.getElementById('statement2').value,
                document.getElementById('statement3').value
            ];
            break;
        case 7:
            characterData.talents = [
                document.getElementById('talent1').value,
                document.getElementById('talent2').value,
                document.getElementById('talent3').value
            ];
            break;
        case 8:
            characterData.traits = [
                document.getElementById('trait1').value,
                document.getElementById('trait2').value,
                document.getElementById('trait3').value
            ].filter(t => t.trim() !== '');
            break;
        case 9:
            characterData.ambition = document.getElementById('ambition').value;
            break;
        case 10:
            characterData.assets = [
                document.getElementById('asset1').value,
                document.getElementById('asset2').value,
                document.getElementById('asset3').value
            ].filter(a => a.trim() !== '');
            break;
        case 11:
            characterData.background = document.getElementById('background').value;
            characterData.allies = document.getElementById('allies').value;
            characterData.rivals = document.getElementById('rivals').value;
            break;
        case 12:
            characterData.appearance = document.getElementById('appearance').value;
            characterData.notes = document.getElementById('notes').value;
            break;
    }
}

// Skills system
function updateSkills() {
    const primary = document.getElementById('primarySkill').value;
    const secondary = document.getElementById('secondarySkill').value;
    
    if (!primary || !secondary) return;
    
    if (primary === secondary) {
        alert('Les compétences primaire et secondaire doivent être différentes.');
        document.getElementById('secondarySkill').value = '';
        return;
    }
    
    // Reset all skills to base
    Object.keys(characterData.skills).forEach(skill => {
        characterData.skills[skill] = 4;
    });
    
    // Apply primary and secondary
    characterData.skills[primary] = 6;
    characterData.skills[secondary] = 5;
    
    // Show bonus points section
    document.getElementById('bonusPointsSection').style.display = 'block';
    renderBonusSliders();
    updateSkillDisplay();
}

function renderBonusSliders() {
    const container = document.getElementById('bonusSliders');
    container.innerHTML = '';
    
    Object.keys(characterData.skills).forEach(skill => {
        const div = document.createElement('div');
        div.className = 'slider-container';
        
        const label = document.createElement('div');
        label.className = 'slider-label';
        label.innerHTML = `
            <span>${skill}</span>
            <span id="bonus-${skill}">+${characterData.bonusPoints[skill]}</span>
        `;
        
        const slider = document.createElement('input');
        slider.type = 'range';
        slider.min = '0';
        slider.max = '3';
        slider.value = characterData.bonusPoints[skill];
        slider.id = `slider-${skill}`;
        
        slider.addEventListener('input', (e) => {
            const newValue = parseInt(e.target.value);
            const oldValue = characterData.bonusPoints[skill];
            const currentTotal = Object.values(characterData.bonusPoints).reduce((a, b) => a + b, 0);
            const remaining = 5 - currentTotal + oldValue;
            
            if (newValue <= remaining) {
                characterData.bonusPoints[skill] = newValue;
                document.getElementById(`bonus-${skill}`).textContent = `+${newValue}`;
                updateSkillDisplay();
                updatePointsRemaining();
            } else {
                slider.value = oldValue;
            }
        });
        
        div.appendChild(label);
        div.appendChild(slider);
        container.appendChild(div);
    });
    
    updatePointsRemaining();
}

function updatePointsRemaining() {
    const total = Object.values(characterData.bonusPoints).reduce((a, b) => a + b, 0);
    const remaining = 5 - total;
    document.getElementById('pointsRemaining').textContent = `Points restants : ${remaining}`;
}

function updateSkillDisplay() {
    const display = document.getElementById('skillDisplay');
    display.style.display = 'grid';
    display.innerHTML = '';
    
    Object.keys(characterData.skills).forEach(skill => {
        const base = characterData.skills[skill];
        const bonus = characterData.bonusPoints[skill];
        const total = base + bonus;
        
        const item = document.createElement('div');
        item.className = 'skill-item';
        item.innerHTML = `
            <div class="skill-name">${skill}</div>
            <div class="skill-value">${total}</div>
        `;
        display.appendChild(item);
    });
}

// Summary generation
function generateSummary() {
    const container = document.getElementById('characterSummary');
    
    // Get top 3 drives
    const sortedDrives = Object.entries(characterData.drives)
        .sort((a, b) => parseInt(b[1]) - parseInt(a[1]))
        .slice(0, 3);
    
    const finalSkills = {};
    Object.keys(characterData.skills).forEach(skill => {
        finalSkills[skill] = characterData.skills[skill] + characterData.bonusPoints[skill];
    });
    
    let html = `
        <div class="summary-section">
            <h3 class="summary-title">Informations générales</h3>
            <div class="summary-grid">
                <div class="summary-item">
                    <div class="summary-item-label">Nom du personnage</div>
                    <div class="summary-item-value">${characterData.characterName}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Nom du joueur</div>
                    <div class="summary-item-value">${characterData.playerName}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Maison</div>
                    <div class="summary-item-value">${characterData.house}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Faction</div>
                    <div class="summary-item-value">${characterData.faction}</div>
                </div>
                <div class="summary-item">
                    <div class="summary-item-label">Archétype</div>
                    <div class="summary-item-value">${characterData.archetype}</div>
                </div>
            </div>
            <div style="margin-top: var(--space-16);">
                <div class="summary-item-label">Concept</div>
                <div class="summary-content">${characterData.concept}</div>
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Compétences</h3>
            <div class="summary-grid">
                ${Object.entries(finalSkills).map(([skill, value]) => `
                    <div class="summary-item">
                        <div class="summary-item-label">${skill}</div>
                        <div class="summary-item-value">${value}</div>
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Focalisations</h3>
            <div class="summary-content">
                <ul style="list-style-position: inside; margin-left: var(--space-16);">
                    ${characterData.focuses.map(f => `<li>${f}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Principes (Drives)</h3>
            <div class="summary-grid">
                ${Object.entries(characterData.drives).map(([drive, value]) => `
                    <div class="summary-item">
                        <div class="summary-item-label">${drive} (${driveNames[drive]})</div>
                        <div class="summary-item-value">${value}</div>
                    </div>
                `).join('')}
            </div>
            <div style="margin-top: var(--space-16);">
                <h4 style="font-weight: var(--font-weight-semibold); margin-bottom: var(--space-12);">Énoncés de principes</h4>
                ${sortedDrives.map((drive, idx) => `
                    <div style="margin-bottom: var(--space-12);">
                        <strong>${drive[0]} (${driveNames[drive[0]]}) - Score ${drive[1]}:</strong> ${characterData.statements[idx]}
                    </div>
                `).join('')}
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Talents</h3>
            <div class="summary-content">
                <ul style="list-style-position: inside; margin-left: var(--space-16);">
                    ${characterData.talents.map(t => `<li>${t}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Traits de personnalité</h3>
            <div class="summary-content">
                <ul style="list-style-position: inside; margin-left: var(--space-16);">
                    ${characterData.traits.map(t => `<li>${t}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Ambition</h3>
            <div class="summary-content">${characterData.ambition}</div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Atouts</h3>
            <div class="summary-content">
                <ul style="list-style-position: inside; margin-left: var(--space-16);">
                    ${characterData.assets.map(a => `<li>${a}</li>`).join('')}
                </ul>
            </div>
        </div>

        <div class="summary-section">
            <h3 class="summary-title">Historique</h3>
            <div class="summary-content">${characterData.background}</div>
        </div>
    `;
    
    if (characterData.allies) {
        html += `
            <div class="summary-section">
                <h3 class="summary-title">Alliés et contacts</h3>
                <div class="summary-content">${characterData.allies}</div>
            </div>
        `;
    }
    
    if (characterData.rivals) {
        html += `
            <div class="summary-section">
                <h3 class="summary-title">Adversaires et rivaux</h3>
                <div class="summary-content">${characterData.rivals}</div>
            </div>
        `;
    }
    
    if (characterData.appearance) {
        html += `
            <div class="summary-section">
                <h3 class="summary-title">Apparence physique</h3>
                <div class="summary-content">${characterData.appearance}</div>
            </div>
        `;
    }
    
    if (characterData.notes) {
        html += `
            <div class="summary-section">
                <h3 class="summary-title">Notes additionnelles</h3>
                <div class="summary-content">${characterData.notes}</div>
            </div>
        `;
    }
    
    html += `
        <div class="final-actions">
            <button type="button" class="btn btn-success" onclick="downloadPDF()">Télécharger en PDF</button>
            <button type="button" class="btn btn-primary" onclick="copySummary()">Copier le résumé</button>
            <button type="button" class="btn btn-secondary" onclick="resetForm()">Créer un nouveau personnage</button>
        </div>
    `;
    
    container.innerHTML = html;
}

function getSummaryText() {
    const sortedDrives = Object.entries(characterData.drives)
        .sort((a, b) => parseInt(b[1]) - parseInt(a[1]))
        .slice(0, 3);
    
    const finalSkills = {};
    Object.keys(characterData.skills).forEach(skill => {
        finalSkills[skill] = characterData.skills[skill] + characterData.bonusPoints[skill];
    });
    
    let text = `FICHE DE PERSONNAGE - DUNE : AVENTURES DANS L'IMPERIUM\n\n`;
    text += `=== INFORMATIONS GÉNÉRALES ===\n`;
    text += `Nom du personnage: ${characterData.characterName}\n`;
    text += `Nom du joueur: ${characterData.playerName}\n`;
    text += `Maison: ${characterData.house}\n`;
    text += `Faction: ${characterData.faction}\n`;
    text += `Archétype: ${characterData.archetype}\n`;
    text += `Concept: ${characterData.concept}\n\n`;
    
    text += `=== COMPÉTENCES ===\n`;
    Object.entries(finalSkills).forEach(([skill, value]) => {
        text += `${skill}: ${value}\n`;
    });
    text += `\n`;
    
    text += `=== FOCALISATIONS ===\n`;
    characterData.focuses.forEach((f, i) => {
        text += `${i + 1}. ${f}\n`;
    });
    text += `\n`;
    
    text += `=== PRINCIPES (DRIVES) ===\n`;
    Object.entries(characterData.drives).forEach(([drive, value]) => {
        text += `${drive} (${driveNames[drive]}): ${value}\n`;
    });
    text += `\n`;
    
    text += `=== ÉNONCÉS DE PRINCIPES ===\n`;
    sortedDrives.forEach((drive, idx) => {
        text += `${drive[0]} (${driveNames[drive[0]]}) - Score ${drive[1]}:\n${characterData.statements[idx]}\n\n`;
    });
    
    text += `=== TALENTS ===\n`;
    characterData.talents.forEach((t, i) => {
        text += `${i + 1}. ${t}\n`;
    });
    text += `\n`;
    
    text += `=== TRAITS DE PERSONNALITÉ ===\n`;
    characterData.traits.forEach((t, i) => {
        text += `${i + 1}. ${t}\n`;
    });
    text += `\n`;
    
    text += `=== AMBITION ===\n${characterData.ambition}\n\n`;
    
    text += `=== ATOUTS ===\n`;
    characterData.assets.forEach((a, i) => {
        text += `${i + 1}. ${a}\n`;
    });
    text += `\n`;
    
    text += `=== HISTORIQUE ===\n${characterData.background}\n\n`;
    
    if (characterData.allies) {
        text += `=== ALLIÉS ET CONTACTS ===\n${characterData.allies}\n\n`;
    }
    
    if (characterData.rivals) {
        text += `=== ADVERSAIRES ET RIVAUX ===\n${characterData.rivals}\n\n`;
    }
    
    if (characterData.appearance) {
        text += `=== APPARENCE PHYSIQUE ===\n${characterData.appearance}\n\n`;
    }
    
    if (characterData.notes) {
        text += `=== NOTES ADDITIONNELLES ===\n${characterData.notes}\n\n`;
    }
    
    return text;
}

function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    
    const sortedDrives = Object.entries(characterData.drives)
        .sort((a, b) => parseInt(b[1]) - parseInt(a[1]))
        .slice(0, 3);
    
    const finalSkills = {};
    Object.keys(characterData.skills).forEach(skill => {
        finalSkills[skill] = characterData.skills[skill] + characterData.bonusPoints[skill];
    });
    
    let y = 20;
    const lineHeight = 7;
    const margin = 20;
    const pageWidth = doc.internal.pageSize.width;
    const maxWidth = pageWidth - 2 * margin;
    
    // Title
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('FICHE DE PERSONNAGE', margin, y);
    y += lineHeight + 3;
    doc.setFontSize(14);
    doc.text('Dune : Aventures dans l\'Imperium', margin, y);
    y += lineHeight + 5;
    
    // Helper function to add section
    function addSection(title, content) {
        if (y > 270) {
            doc.addPage();
            y = 20;
        }
        doc.setFontSize(12);
        doc.setFont(undefined, 'bold');
        doc.text(title, margin, y);
        y += lineHeight;
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        
        if (typeof content === 'string') {
            const lines = doc.splitTextToSize(content, maxWidth);
            lines.forEach(line => {
                if (y > 280) {
                    doc.addPage();
                    y = 20;
                }
                doc.text(line, margin, y);
                y += lineHeight - 1;
            });
        } else if (Array.isArray(content)) {
            content.forEach(item => {
                if (y > 280) {
                    doc.addPage();
                    y = 20;
                }
                const lines = doc.splitTextToSize('- ' + item, maxWidth);
                lines.forEach(line => {
                    doc.text(line, margin, y);
                    y += lineHeight - 1;
                });
            });
        }
        y += 3;
    }
    
    // Informations générales
    addSection('INFORMATIONS GENERALES', [
        `Nom: ${characterData.characterName}`,
        `Joueur: ${characterData.playerName}`,
        `Maison: ${characterData.house}`,
        `Faction: ${characterData.faction}`,
        `Archetype: ${characterData.archetype}`
    ]);
    
    addSection('CONCEPT', characterData.concept);
    
    addSection('COMPETENCES', Object.entries(finalSkills).map(([s, v]) => `${s}: ${v}`));
    
    addSection('FOCALISATIONS', characterData.focuses);
    
    addSection('PRINCIPES (DRIVES)', Object.entries(characterData.drives).map(([d, v]) => `${d} (${driveNames[d]}): ${v}`));
    
    addSection('ENONCES DE PRINCIPES', sortedDrives.map((d, i) => 
        `${d[0]} (${driveNames[d[0]]}) - Score ${d[1]}: ${characterData.statements[i]}`
    ));
    
    addSection('TALENTS', characterData.talents);
    
    addSection('TRAITS DE PERSONNALITE', characterData.traits);
    
    addSection('AMBITION', characterData.ambition);
    
    addSection('ATOUTS', characterData.assets);
    
    addSection('HISTORIQUE', characterData.background);
    
    if (characterData.allies) addSection('ALLIES ET CONTACTS', characterData.allies);
    if (characterData.rivals) addSection('ADVERSAIRES ET RIVAUX', characterData.rivals);
    if (characterData.appearance) addSection('APPARENCE PHYSIQUE', characterData.appearance);
    if (characterData.notes) addSection('NOTES ADDITIONNELLES', characterData.notes);
    
    doc.save(`${characterData.characterName}_Dune.pdf`);
}

function copySummary() {
    const text = getSummaryText();
    navigator.clipboard.writeText(text).then(() => {
        alert('Résumé copié dans le presse-papiers !');
    }).catch(err => {
        console.error('Erreur lors de la copie:', err);
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Résumé copié dans le presse-papiers !');
    });
}

function resetForm() {
    if (confirm('Êtes-vous sûr de vouloir créer un nouveau personnage ? Toutes les données actuelles seront perdues.')) {
        // Reset all data
        Object.keys(characterData).forEach(key => {
            if (key === 'skills') {
                Object.keys(characterData.skills).forEach(skill => {
                    characterData.skills[skill] = 4;
                });
            } else if (key === 'bonusPoints') {
                Object.keys(characterData.bonusPoints).forEach(skill => {
                    characterData.bonusPoints[skill] = 0;
                });
            } else if (key === 'drives') {
                Object.keys(characterData.drives).forEach(drive => {
                    characterData.drives[drive] = '';
                });
            } else if (Array.isArray(characterData[key])) {
                characterData[key] = [];
            } else {
                characterData[key] = '';
            }
        });
        
        // Reset form
        document.getElementById('characterForm').reset();
        
        // Go back to step 1
        currentStep = 1;
        showStep(1);
    }
}

// Event listeners
document.getElementById('nextBtn').addEventListener('click', () => {
    if (validateStep(currentStep)) {
        saveStepData(currentStep);
        
        if (currentStep === 12) {
            // Generate summary
            generateSummary();
            currentStep = 13;
            showStep(13);
        } else {
            currentStep++;
            showStep(currentStep);
        }
    } else {
        alert('Veuillez remplir tous les champs obligatoires avant de continuer.');
    }
});

document.getElementById('prevBtn').addEventListener('click', () => {
    if (currentStep > 1) {
        if (currentStep === 13) {
            currentStep = 12;
        } else {
            currentStep--;
        }
        showStep(currentStep);
    }
});

// Skills step listeners
document.getElementById('primarySkill').addEventListener('change', updateSkills);
document.getElementById('secondarySkill').addEventListener('change', updateSkills);

// Initialize
showStep(1);