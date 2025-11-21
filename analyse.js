const uploadArea = document.getElementById('uploadArea');
const uploadContent = document.getElementById('uploadContent');
const imagePreview = document.getElementById('imagePreview');
const previewImg = document.getElementById('previewImg');
const fileInput = document.getElementById('fileInput');
const removeBtn = document.getElementById('removeBtn');
const analyseBtn = document.getElementById('analyseBtn');
const loading = document.getElementById('loading');
const results = document.getElementById('results');
const restartBtn = document.getElementById('restartBtn');

let uploadedImage = null;

uploadArea.addEventListener('click', () => {
    if (!imagePreview.style.display || imagePreview.style.display === 'none') {
        fileInput.click();
    }
});

uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    handleFile(file);
});

fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    handleFile(file);
});

function handleFile(file) {
    if (!file) return;
    
    if (!file.type.startsWith('image/')) {
        alert('Please upload an image file');
        return;
    }
    
    if (file.size > 5 * 1024 * 1024) {
        alert('File size must be less than 5MB');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = (e) => {
        uploadedImage = e.target.result;
        previewImg.src = uploadedImage;
        uploadContent.style.display = 'none';
        imagePreview.style.display = 'block';
        analyseBtn.style.display = 'flex';
    };
    reader.readAsDataURL(file);
}

removeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resetUpload();
});

function resetUpload() {
    uploadedImage = null;
    previewImg.src = '';
    fileInput.value = '';
    uploadContent.style.display = 'block';
    imagePreview.style.display = 'none';
    analyseBtn.style.display = 'none';
    results.style.display = 'none';
}

analyseBtn.addEventListener('click', () => {
    if (!uploadedImage) return;
    
    analyseBtn.style.display = 'none';
    loading.style.display = 'block';
    
    setTimeout(() => {
        const analysisResults = analyseImage(uploadedImage);
        displayResults(analysisResults);
        loading.style.display = 'none';
        results.style.display = 'block';
        
        results.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 3000);
});

function analyseImage(imageData) {
    const img = new Image();
    img.src = imageData;
    
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
    };
    
    const randomFactor = Math.random();
    
    let skinTone;
    let toneColor;
    if (randomFactor < 0.33) {
        skinTone = 'Light';
        toneColor = '#f5d7c3';
    } else if (randomFactor < 0.66) {
        skinTone = 'Medium';
        toneColor = '#d4a574';
    } else {
        skinTone = 'Dark';
        toneColor = '#8d5524';
    }
    
    const possibleIssues = [
        'Acne / Acne marks',
        'Dark Spots',
        'Dull Skin',
        'Uneven Tone',
        'Pigmentation'
    ];
    
    const numIssues = Math.floor(Math.random() * 3) + 1;
    const detectedIssues = [];
    const issuesCopy = [...possibleIssues];
    
    for (let i = 0; i < numIssues; i++) {
        const randomIndex = Math.floor(Math.random() * issuesCopy.length);
        detectedIssues.push(issuesCopy[randomIndex]);
        issuesCopy.splice(randomIndex, 1);
    }
    
    const skincare = [];
    if (detectedIssues.includes('Acne / Acne marks')) {
        skincare.push({
            name: 'Niacinamide Serum',
            benefit: 'Reduces acne and minimizes pores'
        });
    }
    if (detectedIssues.includes('Dark Spots') || detectedIssues.includes('Pigmentation')) {
        skincare.push({
            name: 'Vitamin C Serum',
            benefit: 'Brightens skin and fades dark spots'
        });
    }
    if (detectedIssues.includes('Dull Skin')) {
        skincare.push({
            name: 'Hyaluronic Acid',
            benefit: 'Deep hydration for radiant skin'
        });
    }
    if (detectedIssues.includes('Uneven Tone')) {
        skincare.push({
            name: 'Alpha Arbutin Serum',
            benefit: 'Evens skin tone and reduces hyperpigmentation'
        });
    }
    
    if (skincare.length === 0) {
        skincare.push({
            name: 'Hyaluronic Acid',
            benefit: 'Maintains healthy, hydrated skin'
        });
    }
    
    let makeup;
    if (skinTone === 'Light') {
        makeup = {
            foundation: { shade: 'Porcelain 110', color: '#f5d7c3' },
            lipstick: { shade: 'Soft Rose 205', color: '#d98b8b' },
            powder: { shade: 'Fair 01', color: '#f5d7c3' }
        };
    } else if (skinTone === 'Medium') {
        makeup = {
            foundation: { shade: 'Natural Beige 310', color: '#d4a574' },
            lipstick: { shade: 'Coral Dream 415', color: '#ff7f50' },
            powder: { shade: 'Medium 04', color: '#d4a574' }
        };
    } else {
        makeup = {
            foundation: { shade: 'Deep Cocoa 520', color: '#8d5524' },
            lipstick: { shade: 'Berry Bold 625', color: '#8b4789' },
            powder: { shade: 'Dark 07', color: '#8d5524' }
        };
    }
    
    return {
        skinTone,
        toneColor,
        issues: detectedIssues,
        skincare,
        makeup
    };
}

function displayResults(results) {
    document.getElementById('skinTone').textContent = results.skinTone;
    document.getElementById('toneCircle').style.backgroundColor = results.toneColor;
    
    const issuesList = document.getElementById('issuesList');
    issuesList.innerHTML = '';
    results.issues.forEach(issue => {
        const li = document.createElement('li');
        li.innerHTML = `<i class="fas fa-circle"></i> ${issue}`;
        issuesList.appendChild(li);
    });
    
    const skincareList = document.getElementById('skincareList');
    skincareList.innerHTML = '';
    results.skincare.forEach(product => {
        const div = document.createElement('div');
        div.className = 'product-item';
        div.innerHTML = `
            <h4><i class="fas fa-flask"></i> ${product.name}</h4>
            <p>${product.benefit}</p>
        `;
        skincareList.appendChild(div);
    });
    
    const makeupList = document.getElementById('makeupList');
    makeupList.innerHTML = '';
    
    const makeupItems = [
        { type: 'Foundation', data: results.makeup.foundation },
        { type: 'Lipstick', data: results.makeup.lipstick },
        { type: 'Compact/Loose Powder', data: results.makeup.powder }
    ];
    
    makeupItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'makeup-item';
        div.innerHTML = `
            <h4><i class="fas fa-palette"></i> ${item.type}</h4>
            <div class="shade-info">
                <div class="shade-preview" style="background-color: ${item.data.color}"></div>
                <p><strong>Shade:</strong> ${item.data.shade}</p>
            </div>
        `;
        makeupList.appendChild(div);
    });
}

restartBtn.addEventListener('click', () => {
    resetUpload();
    window.scrollTo({ top: 0, behavior: 'smooth' });
});
