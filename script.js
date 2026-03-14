
        const mapWrapper = document.getElementById('mapWrapper');
        const mapImage = document.getElementById('map-image');
        const loupe = document.getElementById('loupe');
        const container = document.getElementById('hotspot-container');
        const modal = document.getElementById('parchment-modal');

       // --- 1. CRÉER LES POINTS ---
        lieux.forEach(lieu => {
            const div = document.createElement('div');
            div.className = 'hotspot';
            div.style.top = lieu.top + "%";
            div.style.left = lieu.left + "%";          
            div.onclick = (e) => {
                e.stopPropagation();
                openModal(lieu.titre, lieu.desc, e);
            };
            container.appendChild(div);
            const clone = document.createElement('div');
            clone.className = 'hotspot-clone';
            clone.dataset.top = lieu.top;
            clone.dataset.left = lieu.left;
            loupe.appendChild(clone);
        });

        // --- 2. GESTION DE LA LOUPE  ---
        mapWrapper.onmousemove = function(e) {
            loupe.style.display = 'block';
            const rectMap = mapImage.getBoundingClientRect();
            const x = e.clientX - rectMap.left;
            const y = e.clientY - rectMap.top;
            loupe.style.left = (x - 125) + "px";
            loupe.style.top = (y - 125) + "px";
            const zoom = 1.5; 
            loupe.style.backgroundImage = `url('${mapImage.src}')`;
            loupe.style.backgroundSize = (rectMap.width * zoom) + "px " + (rectMap.height * zoom) + "px";
            loupe.style.backgroundPosition = `${125 - (x * zoom)}px ${125 - (y * zoom)}px`;
            const clones = loupe.querySelectorAll('.hotspot-clone');
            clones.forEach(clone => {
                const vraiX = (parseFloat(clone.dataset.left) / 100) * rectMap.width;
                const vraiY = (parseFloat(clone.dataset.top) / 100) * rectMap.height;
                const cloneX = 125 + (vraiX - x) * zoom;
                const cloneY = 125 + (vraiY - y) * zoom;
                clone.style.left = cloneX + "px";
                clone.style.top = cloneY + "px";
            });
        };

        mapWrapper.onmouseleave = () => loupe.style.display = 'none';

        // Parchemin
        function openModal(titre, desc, event) {
            document.getElementById('modalTitle').innerText = titre;
            document.getElementById('modalDescription').innerText = desc;            
            let posX = event.clientX + 25;
            let posY = event.clientY - 50;
            if (posX + 300 > window.innerWidth) posX = event.clientX - 310;
            if (posY + 200 > window.innerHeight) posY = window.innerHeight - 250;
            modal.style.left = posX + "px";
            modal.style.top = posY + "px";
            modal.style.display = 'flex';
            setTimeout(() => modal.classList.add('open'), 10);
        }
        function closeModal() {
            modal.classList.remove('open');
            setTimeout(() => modal.style.display = 'none', 500);
        }
        mapImage.onclick = closeModal;
        window.addEventListener('load', function() {
            setTimeout(() => {
                document.getElementById('mapWrapper').classList.add('ouverte');
                setTimeout(() => {
                    document.getElementById('hotspot-container').classList.add('visible');
                }, 1500); 
            }, 500); 
        });

        // ANIMATION D'INTRODUCTION 
        window.addEventListener('load', function() {
            setTimeout(() => {
                document.getElementById('grandParchemin').classList.add('ouverte');
                
                setTimeout(() => {
                    document.getElementById('hotspot-container').classList.add('visible');
                }, 1500); 
            }, 500);
        });

        // GÉNÉRATEUR DE COORDONNÉES
        const MODE_EDITION = true; 
        if (MODE_EDITION) {
            const devCoordBox = document.createElement("div");
            devCoordBox.id = "dev-coord-box";
            
            devCoordBox.style.cssText = `
                position: fixed; top: 20px; left: 20px; background: rgba(5, 5, 5, 0.9);
                color: var(--gold, #FFD700); border: 2px solid var(--gold, #FFD700); padding: 15px;
                font-family: monospace; font-size: 14px; z-index: 9999; display: none;
                box-shadow: 0 0 15px black; border-radius: 5px; cursor: text;
            `;
            document.body.appendChild(devCoordBox);
            mapImage.addEventListener("mousedown", function(e) {
                if(e.button === 0) {
                    const rect = mapImage.getBoundingClientRect();
                    const x = ((e.clientX - rect.left) / rect.width * 100).toFixed(1);
                    const y = ((e.clientY - rect.top) / rect.height * 100).toFixed(1);
                    
                    devCoordBox.style.display = "block";
                    devCoordBox.innerText = `{ top: ${y}, left: ${x}, titre: "Nouveau Lieu", desc: "Description..." },`;
                    setTimeout(() => { devCoordBox.style.display = "none"; }, 10000);
                }
            });
        }