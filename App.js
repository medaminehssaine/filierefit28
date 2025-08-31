// App.js - FiliereFit v2.0 JavaScript

// Raw data from the document
const rawData = `15.512	14.607	Intelligence Artificielle et Data Technologies	15,0595
14.58	11	GEE	12,79
12.125	11.297	Ingénierie Logicielle et Systèmes Intelligents	11,711
14,35	12,2	Intelligence Artificielle et Data Technologies	13,275
11.363	11.467	GED	11,415
11.9	11.00	GEE	11,45
12.865	13.18	GED	13,0225
12,75	11,63	Génie civil	12,19
13.198	13.835	GED	13,5165
12.567	11.135	GIPR	11,851
11.451	11.553	GME	11,502
13.534	12.658	Intelligence Artificielle et Data Technologies	13,096
12.142	11.768	GED	11,955
11.904	11.503	GM CISM	11,7035
11.9	11.73	GED	11,815
12.666	12.806	GED	12,736
12.265	12.265	GEE	12,265
12.368	12.244	GM CISM	12,306
12.749	13.163	Intelligence Artificielle et Data Technologies	12,956
13.986	13.473	GM IMS	13,7295
12.448	12.512	GM IMS	12,48
12.559	12.625	Intelligence Artificielle et Data Technologies	12,592
12.33	11.63	GEE	11,98
12.567	11.598	GM IMS	12,0825
12,54	11,986	Intelligence Artificielle et Data Technologies	12,263
12.273	12.301	Génie civil	12,287
12.123	12.241	Ingénierie Logicielle et Systèmes Intelligents	12,182
14.18	13.351	GM IMS	13,7655
14.241	13.942	GED	14,0915
13.708	11.453	GME	12,5805
11.32	12,36	Intelligence Artificielle et Data Technologies	11,84
12.317	12,374	GED	12,3455
12	11.28	Génie civil	11,64
13.643	11.505	Intelligence Artificielle et Data Technologies	12,574
12.98	12.085	GED	12,5325
13,272	11,879	GED	12,5755
11.578	11.454	GME	11,516
11.733	11	GMP	11,3665
12.115	11	GED	11,5575
12.644	11.71	GM IMS	12,177
11	14.25	Génie civil	12,625
12.842	12.809	GM IMS	12,8255
57	54	GM IMS	55,5
14.37	13.64	GED	14,005
12.147	11.627	GM CISM	11,887
12.45	11	GM CISM	11,725
12,076	11,624	GIPR	11,85
11.494	13.131	GM IMS	12,3125
12.541	11.069	GM IMS	11,805
13.071	13.836	GM IMS	13,4535
13.901	14.014	GEE	13,9575
11.846	11.051	Génie civil	11,4485
13.339	12.787	Intelligence Artificielle et Data Technologies	13,063
13.45	13.44	Intelligence Artificielle et Data Technologies	13,445
13.45	12.274	GM IMS	12,862
12.541	11.069	GM IMS	11,805
14.889	12.698	GME	13,7935
11.728	11.041	Génie civil	11,3845
15.691	16.126	Intelligence Artificielle et Data Technologies	15,9085
11.49	11	GME	11,245
11.66	11.42	GEE	11,54
11.883	11.171	GEE	11,527
12.12	11.73	GEE	11,925
12.04	12.905	GEE	12,4725
13.168	13.634	Intelligence Artificielle et Data Technologies	13,401
12.805	11.532	Génie Excellence Opérationnelle	12,1685
12.12	11.73	GIPR	11,925
11,142	12,456	GEE	11,799
13.168	13.634	GED	13,401
12.225	11.718	GED	11,9715
11,5	11.00	GIPR	11,25
12.821	13.593	GME	13,207
13.73	13.81	GM IMS	13,77
13.259	13.324	GIPR	13,2915
13.168	13.634	Ingénierie Logicielle et Systèmes Intelligents	13,401
12,22	12,61	GEE	12,415
13.128	13.803	Génie civil	13,4655
12.58	13.08	GM IMS	12,83
13.474	13.103	Génie civil	13,2885
13,66	12,13	Intelligence Artificielle et Data Technologies	12,895
12.897	12.828	GED	12,8625
11.933	12.373	GED	12,153
11.88	11.902	Intelligence Artificielle et Data Technologies	11,891
11.83	11.99	GED	11,91
11.204	11.768	Intelligence Artificielle et Data Technologies	11,486
11.83	11.99	GM CISM	11,91
13.808	12.064	GED	12,936
12.27	11.625	GIPR	11,9475
12.094	11.066	GIPR	11,58
11.83	11.99	GM IMS	11,91
12.094	11.066	Génie Excellence Opérationnelle	11,58
11.88	11.902	GM IMS	11,891
11.37	10.78	GMP	11,075
12.897	12.828	GEE	12,8625
15.75	14.96	Génie civil	15,355
12.074	11.669	GIPR	11,8715
14.198	14.139	GEE	14,1685
11.381	11	GMP	11,1905
11.65	11	GIPR	11,325
12.63	11.612	GED	12,121
12.608	11.524	GM IMS	12,066
13.328	12.5	GED	12,914
12.839	13.742	GIPR	13,2905
11.512	11.352	GM IMS	11,432
11,764	12,585	Intelligence Artificielle et Data Technologies	12,1745
12.662	11.454	GM CISM	12,058
12.811	11.00	GIPR	11,9055
12.522	12.41	Ingénierie Logicielle et Systèmes Intelligents	12,466
11.494	12,02	Génie civil	11,757
12.8	11.2	GM IMS	12
13.107	11.926	GM CISM	12,5165
12.343	12.88	GED	12,6115
12.364	11	GIPR	11,682
12.11	12.053	GED	12,0815
11.688	10.204	GME	10,946
12.343	12.88	Ingénierie Logicielle et Systèmes Intelligents	12,6115
12	11.621	GM IMS	11,8105
13.392	12.162	GED	12,777
13.357	11.516	GED	12,4365
12.103	11.874	GMP	11,9885
12.113	12.963	Ingénierie Logicielle et Systèmes Intelligents	12,538
15,5	16,1	Intelligence Artificielle et Data Technologies	15,8
14.518	13.691	GEE	14,1045
12.634	11.635	GM IMS	12,1345
11,543	12,954	GM IMS	12,2485
11.58	11.00	GM IMS	11,29
11,911	11,676	GM IMS	11,7935
14.018	13.082	GM CISM	13,55
12.543	11.00	GM IMS	11,7715
12,312	11,472	GED	11,892
11,449	11,813	Ingénierie Logicielle et Systèmes Intelligents	11,631
14.426	14.441	GEE	14,4335
12.56	12.28	GED	12,42
12.59	11.95	GEE	12,27
12.388	11.206	GIPR	11,797
13.373	13.384	Intelligence Artificielle et Data Technologies	13,3785
11.3	11.56	GME	11,43
12.814	11.809	GEE	12,3115
14.912	15.433	GM IMS	15,1725
11	11.6	GED	11,3
11.501	11	GED	11,2505
12.96	12.94	Ingénierie Logicielle et Systèmes Intelligents	12,95
11.989	12.492	GM IMS	12,2405
12.7	11	Ingénierie Logicielle et Systèmes Intelligents	11,85
11.046	12.158	GEE	11,602
14.32	14.30	GM IMS	14,31
11.658	12.289	GED	11,9735
13.892	13.443	GM IMS	13,6675
12.7	11	Ingénierie Logicielle et Systèmes Intelligents	11,85
14.594	13.459	Intelligence Artificielle et Data Technologies	14,0265
13.892	13.443	GM IMS	13,6675
13.351	13.234	GIPR	13,2925
12.07	12.51	GM IMS	12,29
11.8	13.48	GM IMS	12,64
11,202	11,598	GED	11,4
11.643	11.937	GIPR	11,79
11.134	11.885	GM CISM	11,5095
13.185	12.556	GED	12,8705
11.66	11.36	Ingénierie Logicielle et Systèmes Intelligents	11,51
12.44	11	Génie civil	11,72
13.603	11.715	Génie civil	12,659
11,41	11	GIPR	11,205
12.46	13.074	GED	12,767
13	13	GEE	13
12.1	11	GME	11,55
14.706	15.999	GM IMS	15,3525
12.421	12.602	GM IMS	12,5115
14.388	13.583	GED	13,9855
13.902	13.029	Génie civil	13,4655
14,33	13,67	Intelligence Artificielle et Data Technologies	14
11	11,006	GEE	11,003
13.117	13.123	GME	13,12
12.415	11.458	GM CISM	11,9365
13.117	13.2	GED	13,1585
11	11	Génie civil	11
12.607	12.553	GIPR	12,58
14.7	13.4	GEE	14,05
12.42	11	GM IMS	11,71
12,103	12.862	GEE	12,4825
14,194	12,458	Intelligence Artificielle et Data Technologies	13,326
13.83	11.77	Intelligence Artificielle et Data Technologies	12,8
13.061	11.569	GM CISM	12,315
12.54	11	GED	11,77
12.084	11	GED	11,542
13.302	11.476	GIPR	12,389
12.388	11.719	Génie civil	12,0535
13.55	13.66	GED	13,605
11.858	12.495	Intelligence Artificielle et Data Technologies	12,1765
14.708	13.902	GM IMS	14,305
12	11.44	GIPR	11,72
11.831	12.423	GED	12,127
11.718	11.532	GEE	11,625
11,47	10,74	Génie civil	11,105
12	11	GED	11,5
12.971	12.446	GM IMS	12,7085
12.115	11	GM IMS	11,5575
13.008	13.448	Intelligence Artificielle et Data Technologies	13,228
11,824	12,669	GED	12,2465
11,824	12,669	Génie civil	12,2465
11,824	12,669	GM IMS	12,2465
12.586	11.00	GIPR	11,793
11,824	11,669	GM CISM	11,7465
11,824	11,669	GEE	11,7465
11,824	12,669	Génie Excellence Opérationnelle	12,2465
11,824	12,669	GED	12,2465
11.955	11.803	GM IMS	11,879
11.718	11.532	GED	11,625
12.30	13.03	GED	12,665
12.977	12.355	GM IMS	12,666
11,824	12,669	GM IMS	12,2465
11,824	12,669	GM CISM	12,2465
11,824	12,669	GME	12,2465
11,824	12,669	GMP	12,2465
13.021	11.983	GED	12,502
11,824	12,669	GIPR	12,2465
11,824	12,669	Génie Excellence Opérationnelle	12,2465
11,824	12,669	GED	12,2465
11,824	12,669	GEE	12,2465
11,824	12,669	Génie civil	12,2465
11,824	12,669	GIPR	12,2465
11,59	13,315	Intelligence Artificielle et Data Technologies	12,4525
13.19	12.60	GM IMS	12,895
11	11.09	GIPR	11,045
12.783	11.742	GIPR	12,2625
12.11	11.28	GM IMS	11,695
11.50	12.50	Génie civil	12
13,35	13,01	Intelligence Artificielle et Data Technologies	13,18
13.35	13.01	Intelligence Artificielle et Data Technologies	13,18
12.51	11	Génie civil	11,755
11.17	11.178	GM CISM	11,174
11.93	11.43	GMP	11,68
11.419	11	GEE	11,2095
15.18	14.01	GED	14,595
11.29	11.50	GME	11,395
11.48	11.0	GME	11,24
12.998	12.506	Ingénierie Logicielle et Systèmes Intelligents	12,752
12,42	12,92	GED	12,67
14.629	14.34	GED	14,4845
11.7	11.008	GIPR	11,354
14.02	12.95	GED	13,485
11.7	11.008	GIPR	11,354
11.7	11.008	Génie Excellence Opérationnelle	11,354
11.7	11.008	GM CISM	11,354
12,67	13.309	GED	12,9895
12,754	12,391	GM CISM	12,5725
12,754	12,391	GM CISM	12,5725
11.2	12.9	GM IMS	12,05
11.312	11	GME	11,156
12.728	11.868	Génie civil	12,298
12.20	11.525	Génie civil	11,8625
12.423	11.831	GED	12,127
15.27	14.98	GED	15,125
12.233	12.026	GM CISM	12,1295
12.233	12.026	Intelligence Artificielle et Data Technologies	12,1295
12.115	11	GIPR	11,5575
12.37	11	GM IMS	11,685
14.474	12.878	GED	13,676
11.46	11.39	Ingénierie Logicielle et Systèmes Intelligents	11,425
11.56	11.28	GEE	11,42
12.956	11.438	GIPR	12,197
12.52	11.959	Génie Excellence Opérationnelle	12,2395
12.208	13.615	GIPR	12,9115
12.208	13.615	GED	12,9115
13.208	13.615	GMP	13,4115
11.228	11.616	Génie civil	11,422
11.482	11	GEE	11,241
12.523	12.164	GMP	12,3435
12.523	12.164	Intelligence Artificielle et Data Technologies	12,3435
14.214	13.198	GED	13,706
15.539	16.003	GM IMS	15,771
12.599	11.629	GME	12,114
12.60	11.63	GIPR	12,115
15.539	16.003	GM IMS	15,771
11.80	11.40	GME	11,6
12.527	12.644	GM CISM	12,5855
12.5	12.5	GEE	12,5
11.2	12.8	GEE	12
11.37	10.78	GMP	11,075
14.6	15.4	Intelligence Artificielle et Data Technologies	15
15.21	14.45	Intelligence Artificielle et Data Technologies	14,83
11.922	11.083	GIPR	11,5025
12.212	12,784	Intelligence Artificielle et Data Technologies	12,498
14.82	14,331	GM IMS	14,5755
12	11.621	GM CISM	11,8105
13.65	14.29	Intelligence Artificielle et Data Technologies	13,97
12.259	12.55	GME	12,4045
11.588	11.407	GMP	11,4975
13.429	13.603	GED	13,516
11.744	11.01	GED	11,377
12.81	15.041	GM IMS	13,9255
12.1	11	GM CISM	11,55
12.278	13.017	GM CISM	12,6475
13.24	11.364	GM CISM	12,302
11.41	11.33	GEE	11,37
11,98	12,457	Génie civil	12,2185
13.13	13.41	Intelligence Artificielle et Data Technologies	13,27
11.832	11	GME	11,416
12.075	12.549	GED	12,312
12.162	11.555	GED	11,8585
12.40	11.75	Ingénierie Logicielle et Systèmes Intelligents	12,075
12	11,5	GM IMS	11,75
14.199	13.762	GED	13,9805
13.151	12.422	GED	12,7865
12.807	11.483	GM CISM	12,145
13.634	12.282	GEE	12,958
11,758	11	Génie civil	11,379
11,293	11	GIPR	11,1465
12.08	11	Génie civil	11,54
12.1	11	GM CISM	11,55
11.02	11.00	GM IMS	11,01
13.488	11.996	Intelligence Artificielle et Data Technologies	12,742
12.17	11.696	GEE	11,933
12,193	12	Génie Excellence Opérationnelle	12,0965
11.64	11.0	GIPR	11,32
12,561	12,734	GM IMS	12,6475
12,44	12,51	GEE	12,475
13.304	13.818	GIPR	13,561
12.651	12.816	GED	12,7335
13.41	13.40	GM IMS	13,405
16:64	15:83	GM IMS	0,696875
12.572	11.291	GMP	11,9315
12,987	11,767	GED	12,377
12.982	11.858	Génie civil	12,42`;

// Filiere mappings
const filiereMapping = {
    'GM IMS': 'GMS',
    'GM CISM': 'GM CISM',
    'GME': 'GME',
    'GMP': 'GMP',
    'GIPR': 'GIPR',
    'Génie Excellence Opérationnelle': 'GEXOP',
    'Ingénierie Logicielle et Systèmes Intelligents': 'GI-ILSI',
    'GEE': 'GEE',
    'GED': 'GED',
    'Intelligence Artificielle et Data Technologies': 'IATD-SI',
    'Génie civil': 'GC'
};

// Calculate place allocations based on 323 total instead of 495
const originalPlaces = {
    'GM IMS': 45,
    'GM CISM': 45,
    'GME': 45,
    'GMP': 45,
    'GIPR': 45,
    'Génie Excellence Opérationnelle': 45,
    'Ingénierie Logicielle et Systèmes Intelligents': 30,
    'GEE': 45,
    'GED': 45,
    'Intelligence Artificielle et Data Technologies': 45,
    'Génie civil': 55
};

const adaptedPlaces = {};
const ratio = 323 / 495;
Object.keys(originalPlaces).forEach(filiere => {
    adaptedPlaces[filiere] = Math.round(originalPlaces[filiere] * ratio);
});

// Parse data and organize by filiere
const parsedData = {};

function parseData() {
    const lines = rawData.trim().split('\n');
    
    lines.forEach(line => {
        const parts = line.split('\t');
        if (parts.length >= 4) {
            const mark1 = parseFloat(parts[0].replace(',', '.'));
            const mark2 = parseFloat(parts[1].replace(',', '.'));
            const filiere = parts[2].trim();
            const moyenne = parseFloat(parts[3].replace(',', '.'));
            
            // Skip invalid data
            if (isNaN(mark1) || isNaN(mark2) || isNaN(moyenne) || moyenne > 20) return;
            
            if (!parsedData[filiere]) {
                parsedData[filiere] = [];
            }
            parsedData[filiere].push({ mark1, mark2, moyenne });
        }
    });
    
    // Sort each filiere by moyenne (descending)
    Object.keys(parsedData).forEach(filiere => {
        parsedData[filiere].sort((a, b) => b.moyenne - a.moyenne);
    });
}

// Initialize app
function initApp() {
    parseData();
    populateFiliereOptions();
    populateRanksGrid();
    setupEventListeners();
    // Initialize Lucide icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Populate filiere options
function populateFiliereOptions() {
    const select = document.getElementById('selectedFiliere');
    Object.keys(parsedData).forEach(filiere => {
        const option = document.createElement('option');
        option.value = filiere;
        option.textContent = filiereMapping[filiere] || filiere;
        select.appendChild(option);
    });
}

// Populate ranks grid
function populateRanksGrid() {
    const ranksGrid = document.getElementById('ranksGrid');
    
    Object.keys(parsedData).forEach(filiere => {
        const filiereData = parsedData[filiere];
        const availablePlaces = adaptedPlaces[filiere] || 45;
        const totalCandidates = filiereData.length;
        const lastAdmittedRank = Math.min(availablePlaces, filiereData.length);
        const lastAdmittedMoyenne = filiereData[lastAdmittedRank - 1]?.moyenne || 'N/A';
        const isSaturated = totalCandidates > availablePlaces;
        
        const rankItem = document.createElement('div');
        rankItem.className = `rank-item ${isSaturated ? 'saturated' : 'available'}`;
        rankItem.innerHTML = `
            <div class="rank-status ${isSaturated ? 'saturated' : 'available'}">
                ${isSaturated ? 'SATURÉE' : 'DISPONIBLE'}
            </div>
            <div class="rank-filiere">
                ${filiereMapping[filiere]}
            </div>
            <div class="rank-info">
                Candidats: <span class="rank-number">${totalCandidates}</span> | Places: <span class="rank-number">${availablePlaces}</span>
            </div>
            <div class="rank-info">
                Dernier rang admis: <span class="rank-number">${lastAdmittedRank}</span>
            </div>
            <div class="rank-info">
                Moyenne du dernier admis: <span class="rank-moyenne">
                    ${typeof lastAdmittedMoyenne === 'number' ? lastAdmittedMoyenne.toFixed(3) : 'N/A'}
                </span>
            </div>
        `;
        ranksGrid.appendChild(rankItem);
    });
}

// Setup event listeners
function setupEventListeners() {
    const mark1AInput = document.getElementById('mark1A');
    const mark2AInput = document.getElementById('mark2A');
    const filiereSelect = document.getElementById('selectedFiliere');
    
    mark1AInput.addEventListener('input', handleInputChange);
    mark2AInput.addEventListener('input', handleInputChange);
    filiereSelect.addEventListener('change', handleInputChange);
}

// Handle input changes
function handleInputChange() {
    const mark1A = document.getElementById('mark1A').value;
    const mark2A = document.getElementById('mark2A').value;
    const selectedFiliere = document.getElementById('selectedFiliere').value;
    
    // Calculate and display average with flexible decimal separator handling
    const m1 = parseFloat(mark1A.replace(',', '.'));
    const m2 = parseFloat(mark2A.replace(',', '.'));
    const userAverage = !isNaN(m1) && !isNaN(m2) ? (m1 + m2) / 2 : null;
    
    document.getElementById('averageDisplay').textContent = 
        userAverage ? userAverage.toFixed(3) : '---';
    
    // Calculate admission results
    if (userAverage && selectedFiliere && parsedData[selectedFiliere]) {
        const results = calculateAdmissionResults(userAverage, selectedFiliere);
        displayResults(results);
    } else {
        document.getElementById('resultsCard').style.display = 'none';
    }
}

// Calculate admission results
function calculateAdmissionResults(userAverage, selectedFiliere) {
    const filiereData = parsedData[selectedFiliere];
    const totalCandidates = filiereData.length;
    const availablePlaces = adaptedPlaces[selectedFiliere] || 45;
    
    // Find user's rank among all candidates for this filiere
    let rankInFiliere = 1;
    for (let candidate of filiereData) {
        if (candidate.moyenne > userAverage) {
            rankInFiliere++;
        } else {
            break;
        }
    }

    // Find user's rank among all 323 candidates
    let allCandidates = [];
    Object.keys(parsedData).forEach(filiere => {
        allCandidates = allCandidates.concat(parsedData[filiere]);
    });
    allCandidates.sort((a, b) => b.moyenne - a.moyenne);
    
    let rankOverall = 1;
    for (let candidate of allCandidates) {
        if (candidate.moyenne > userAverage) {
            rankOverall++;
        } else {
            break;
        }
    }

    const isAdmitted = rankInFiliere <= availablePlaces;
    const isSaturated = totalCandidates > availablePlaces;
    
    return {
        isAdmitted,
        isSaturated,
        rankInFiliere,
        rankOverall,
        totalCandidates,
        availablePlaces,
        moyenne: userAverage
    };
}

// Display results
function displayResults(results) {
    const resultsCard = document.getElementById('resultsCard');
    const selectedFiliere = document.getElementById('selectedFiliere').value;
    
    // Show results card
    resultsCard.style.display = 'block';
    
    // Update admission status
    const admissionStatus = document.getElementById('admissionStatus');
    const admissionIcon = document.getElementById('admissionIcon');
    const admissionTitle = document.getElementById('admissionTitle');
    const admissionText = document.getElementById('admissionText');
    
    if (results.isAdmitted) {
        admissionStatus.className = 'status-card admitted';
        admissionIcon.setAttribute('data-lucide', 'check-circle');
        admissionTitle.textContent = 'ADMIS(E)';
        admissionText.textContent = 'Félicitations! Vous êtes admis(e) dans cette filière.';
    } else {
        admissionStatus.className = 'status-card rejected';
        admissionIcon.setAttribute('data-lucide', 'x-circle');
        admissionTitle.textContent = 'NON ADMIS(E)';
        admissionText.textContent = 'Désolé, vous n\'êtes pas admis(e) dans cette filière.';
    }
    
    // Update saturation status
    const saturationStatus = document.getElementById('saturationStatus');
    const saturationIcon = document.getElementById('saturationIcon');
    const saturationTitle = document.getElementById('saturationTitle');
    const saturationText = document.getElementById('saturationText');
    
    if (results.isSaturated) {
        saturationStatus.className = 'status-card saturated';
        saturationIcon.setAttribute('data-lucide', 'alert-triangle');
        saturationTitle.textContent = 'FILIÈRE SATURÉE';
        saturationText.textContent = 'Nombre de candidats qui ont choisi cette filière > Places disponibles';
    } else {
        saturationStatus.className = 'status-card available';
        saturationIcon.setAttribute('data-lucide', 'users');
        saturationTitle.textContent = 'PLACES DISPONIBLES';
        saturationText.textContent = 'Nombre de candidats qui ont choisi cette filière < Places disponibles';
    }
    
    // Update statistics
    document.getElementById('statMoyenne').textContent = results.moyenne.toFixed(3);
    document.getElementById('statRankFiliere').textContent = results.rankInFiliere;
    document.getElementById('statRankOverall').textContent = results.rankOverall;
    document.getElementById('statPlaces').textContent = results.availablePlaces;
    
    // Update details
    document.getElementById('detailFiliere').textContent = filiereMapping[selectedFiliere];
    document.getElementById('detailTotal').textContent = results.totalCandidates;
    document.getElementById('detailPlaces').textContent = results.availablePlaces;
    
    // Reinitialize icons
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', initApp);