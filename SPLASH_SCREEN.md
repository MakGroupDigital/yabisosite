# Splash Screen - Ya Biso RDC

## Fonctionnement

Le splash screen s'affiche automatiquement lors du premier chargement de l'application dans une session de navigation.

### Comportement

- **Premier chargement** : Le splash screen s'affiche pendant ~2 secondes avec une animation de chargement
- **Rechargements suivants** : Le splash screen ne s'affiche plus pendant la même session
- **Nouvelle session** : Fermer et rouvrir le navigateur affichera à nouveau le splash screen

### Caractéristiques

✨ **Animations fluides** :
- Logo qui flotte avec effet de glow
- Barre de progression animée avec gradient
- Points de chargement animés
- Fond avec éléments décoratifs animés

🎨 **Design** :
- Utilise le logo officiel `/logo-source.png`
- Couleurs de la marque Ya Biso (bleu, orange, or)
- Transitions douces et professionnelles

### Pour tester le splash screen

1. **Première méthode** : Ouvrir en navigation privée
   - Ouvrir une nouvelle fenêtre de navigation privée
   - Aller sur http://localhost:3000
   - Le splash screen s'affichera

2. **Deuxième méthode** : Effacer le sessionStorage
   - Ouvrir les DevTools (F12)
   - Aller dans l'onglet "Application" ou "Storage"
   - Cliquer sur "Session Storage"
   - Supprimer la clé `hasVisited`
   - Rafraîchir la page

3. **Troisième méthode** : Fermer et rouvrir le navigateur
   - Fermer complètement le navigateur
   - Rouvrir et aller sur http://localhost:3000

### Personnalisation

Pour modifier la durée du splash screen, éditer `src/components/SplashScreen.tsx` :

```typescript
// Ligne 14 - Modifier la vitesse de progression
return prev + 2; // Augmenter pour aller plus vite, diminuer pour ralentir

// Ligne 16 - Modifier le délai avant de masquer
setTimeout(onComplete, 300); // Modifier 300 (en ms)
```

### Désactiver le splash screen

Pour désactiver temporairement le splash screen pendant le développement :

Dans `src/App.tsx`, modifier :
```typescript
const [showSplash, setShowSplash] = useState(false); // Mettre false au lieu de true
```
