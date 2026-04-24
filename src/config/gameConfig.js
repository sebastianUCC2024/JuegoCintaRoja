import Phaser from 'phaser';

// Importar escenas
import BootScene from '../scenes/BootScene.js';
import PreloadScene from '../scenes/PreloadScene.js';
import TutorialApartmentScene from '../scenes/TutorialApartmentScene.js';
import StreetLuciaScene from '../scenes/StreetLuciaScene.js';
import HardwareStoreScene from '../scenes/HardwareStoreScene.js';
import PedestrianBridgeScene from '../scenes/PedestrianBridgeScene.js';
import IndustrialZoneScene from '../scenes/IndustrialZoneScene.js';
import ClinicCorridorScene from '../scenes/ClinicCorridorScene.js';
import VHSMemoryOneScene from '../scenes/VHSMemoryOneScene.js';
import NightWatchScene from '../scenes/NightWatchScene.js';
import UrbanRoadScene from '../scenes/UrbanRoadScene.js';
import VHSOperatorScene from '../scenes/VHSOperatorScene.js';
import OrfeoFinalScene from '../scenes/OrfeoFinalScene.js';
import PauseMenuScene from '../scenes/PauseMenuScene.js';
import MuralInvestigationScene from '../scenes/MuralInvestigationScene.js';

const gameConfig = {
  type: Phaser.AUTO,
  width: 1280,
  height: 720,
  parent: 'game-container',
  backgroundColor: '#000000',
  pixelArt: true,
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [
    BootScene,
    PreloadScene,
    TutorialApartmentScene,
    StreetLuciaScene,
    HardwareStoreScene,
    PedestrianBridgeScene,
    IndustrialZoneScene,
    ClinicCorridorScene,
    VHSMemoryOneScene,
    NightWatchScene,
    UrbanRoadScene,
    VHSOperatorScene,
    OrfeoFinalScene,
    PauseMenuScene,
    MuralInvestigationScene
  ],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH
  }
};

export default gameConfig;
