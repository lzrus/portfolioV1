(() => {
  'use strict';

  // Configuration de l'effet typewriter
  const config = {
    speed: 80, // Vitesse de frappe en ms
    deleteSpeed: 40, // Vitesse de suppression en ms
    pauseAfter: 2000, // Pause après avoir écrit le texte complet (ms)
    pauseBefore: 500, // Pause avant de commencer (ms)
    pauseBetween: 800, // Pause entre les deux lignes (ms)
    cursor: '|', // Caractère du curseur
    cursorBlinkSpeed: 530 // Vitesse de clignotement du curseur (ms)
  };

  // Fonction pour créer l'effet typewriter simple
  const typeText = (element, text, options = {}) => {
    const settings = { ...config, ...options };
    let currentIndex = 0;
    let isDeleting = false;
    let cursorVisible = true;

    // Créer le curseur
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = settings.cursor;
    element.appendChild(cursor);

    // Fonction pour faire clignoter le curseur
    const blinkCursor = () => {
      cursor.style.opacity = cursorVisible ? '0' : '1';
      cursorVisible = !cursorVisible;
    };
    const cursorInterval = setInterval(blinkCursor, settings.cursorBlinkSpeed);

    // Fonction principale de frappe
    const type = () => {
      if (isDeleting) {
        // Suppression
        if (currentIndex > 0) {
          element.textContent = text.substring(0, currentIndex - 1);
          currentIndex--;
          setTimeout(type, settings.deleteSpeed);
        } else {
          // Fin de suppression, arrêter le curseur
          clearInterval(cursorInterval);
          cursor.remove();
        }
      } else {
        // Écriture
        if (currentIndex < text.length) {
          element.textContent = text.substring(0, currentIndex + 1);
          currentIndex++;
          setTimeout(type, settings.speed);
        } else {
          // Texte complet écrit, arrêter le curseur après la pause
          setTimeout(() => {
            clearInterval(cursorInterval);
            cursor.remove();
          }, settings.pauseAfter);
        }
      }
    };

    // Démarrer l'effet
    setTimeout(type, settings.pauseBefore);
  };

  // Fonction pour créer l'effet typewriter avec texte accentué
  const typeTextWithAccent = (element, beforeText, accentText, afterText = '', options = {}) => {
    const settings = { ...config, ...options };
    let currentIndex = 0;
    let cursorVisible = true;

    // Créer la structure HTML
    const beforeSpan = document.createElement('span');
    beforeSpan.style.color = '#ffffff';
    const accentSpan = document.createElement('span');
    accentSpan.className = 'accent';
    accentSpan.style.color = '#ff6a3d';
    accentSpan.style.textShadow = '0 0 20px rgba(255, 106, 61, 0.5), 0 0 40px rgba(255, 106, 61, 0.5)';
    const afterSpan = document.createElement('span');
    afterSpan.style.color = '#ffffff';
    const cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    cursor.textContent = settings.cursor;
    // La couleur sera gérée par CSS selon le thème

    element.innerHTML = '';
    element.appendChild(beforeSpan);
    element.appendChild(accentSpan);
    element.appendChild(afterSpan);
    element.appendChild(cursor);

    // Fonction pour faire clignoter le curseur
    const blinkCursor = () => {
      cursor.style.opacity = cursorVisible ? '0' : '1';
      cursorVisible = !cursorVisible;
    };
    const cursorInterval = setInterval(blinkCursor, settings.cursorBlinkSpeed);

    // Fonction principale de frappe
    const type = () => {
      const totalLength = beforeText.length + accentText.length + afterText.length;
      
      if (currentIndex < beforeText.length) {
        // Écrire le texte avant
        beforeSpan.textContent = beforeText.substring(0, currentIndex + 1);
        currentIndex++;
        setTimeout(type, settings.speed);
      } else if (currentIndex < beforeText.length + accentText.length) {
        // Écrire le texte accentué
        accentSpan.textContent = accentText.substring(0, currentIndex - beforeText.length + 1);
        currentIndex++;
        setTimeout(type, settings.speed);
      } else if (currentIndex < totalLength) {
        // Écrire le texte après
        afterSpan.textContent = afterText.substring(0, currentIndex - beforeText.length - accentText.length + 1);
        currentIndex++;
        setTimeout(type, settings.speed);
      } else {
        // Texte complet écrit, arrêter le curseur après la pause
        setTimeout(() => {
          clearInterval(cursorInterval);
          cursor.remove();
        }, settings.pauseAfter);
      }
    };

    // Démarrer l'effet
    setTimeout(type, settings.pauseBefore);
  };

  // Initialiser l'effet typewriter sur la deuxième ligne uniquement
  const initTypewriter = () => {
    const line1 = document.getElementById('typewriter-line1');
    const line2 = document.getElementById('typewriter-line2');
    
    if (!line2) {
      console.warn('Élément typewriter non trouvé');
      return;
    }

    // Cacher la première ligne
    if (line1) {
      line1.style.display = 'none';
    }
    
    // Deuxième ligne : "Développeur" puis "Designer" en alternance
    const animateLine2 = () => {
      // D'abord écrire "Développeur"
      typeTextWithAccent(
        line2,
        '',
        'Développeur',
        '',
        {
          speed: 80,
          pauseAfter: 2000,
          pauseBefore: 500
        }
      );
      
      // Ensuite remplacer par "Designer"
      const line2Duration = 500 + ('Développeur'.length * 80) + 2000 + 500;
      setTimeout(() => {
        // Effacer et réécrire "Designer"
        line2.innerHTML = '';
        typeTextWithAccent(
          line2,
          '',
          'Designer',
          '',
          {
            speed: 80,
            pauseAfter: 2000,
            pauseBefore: 0
          }
        );
        
        // Après "Designer", recommencer le cycle
        const line3Duration = ('Designer'.length * 80) + 2000 + 500;
        setTimeout(() => {
          line2.innerHTML = '';
          animateLine2(); // Recommencer le cycle
        }, line3Duration);
      }, line2Duration);
    };
    
    // Démarrer directement
    animateLine2();
  };

  // Attendre que le DOM soit prêt
  const startTypewriter = () => {
    setTimeout(() => {
      initTypewriter();
    }, 800);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startTypewriter);
  } else {
    startTypewriter();
  }
})();
