/**
 * Sistema de guardado usando localStorage
 * Gestiona el progreso del jugador en CINTA ROJA
 */
class SaveSystem {
  constructor() {
    this.saveKey = 'cinta_roja_save';
    this.defaultSave = {
      currentLevel: 'TutorialApartmentScene',
      completedLevels: [],
      cluesFound: [],
      dialoguesSeen: [],
      timestamp: null,
      playerData: {
        name: 'Adrián Varela',
        health: 100
      }
    };
  }

  /**
   * Guardar partida actual
   */
  save(data) {
    try {
      const saveData = {
        ...data,
        timestamp: new Date().toISOString()
      };
      localStorage.setItem(this.saveKey, JSON.stringify(saveData));
      console.log('Partida guardada:', saveData);
      return true;
    } catch (error) {
      console.error('Error al guardar:', error);
      return false;
    }
  }

  /**
   * Cargar partida guardada
   */
  load() {
    try {
      const savedData = localStorage.getItem(this.saveKey);
      if (savedData) {
        const data = JSON.parse(savedData);
        console.log('Partida cargada:', data);
        return data;
      }
      return null;
    } catch (error) {
      console.error('Error al cargar:', error);
      return null;
    }
  }

  /**
   * Verificar si existe una partida guardada
   */
  hasSave() {
    return localStorage.getItem(this.saveKey) !== null;
  }

  /**
   * Crear nueva partida
   */
  newGame() {
    const newSave = {
      ...this.defaultSave,
      timestamp: new Date().toISOString()
    };
    this.save(newSave);
    return newSave;
  }

  /**
   * Borrar partida guardada
   */
  deleteSave() {
    try {
      localStorage.removeItem(this.saveKey);
      console.log('Partida eliminada');
      return true;
    } catch (error) {
      console.error('Error al eliminar:', error);
      return false;
    }
  }

  /**
   * Actualizar nivel actual
   */
  updateLevel(levelName) {
    const saveData = this.load() || this.defaultSave;
    saveData.currentLevel = levelName;
    if (!saveData.completedLevels.includes(levelName)) {
      saveData.completedLevels.push(levelName);
    }
    this.save(saveData);
  }

  /**
   * Añadir pista encontrada
   */
  addClue(clueId) {
    const saveData = this.load() || this.defaultSave;
    if (!saveData.cluesFound.includes(clueId)) {
      saveData.cluesFound.push(clueId);
      this.save(saveData);
    }
  }

  /**
   * Marcar diálogo como visto
   */
  markDialogueSeen(dialogueId) {
    const saveData = this.load() || this.defaultSave;
    if (!saveData.dialoguesSeen.includes(dialogueId)) {
      saveData.dialoguesSeen.push(dialogueId);
      this.save(saveData);
    }
  }
}

export default SaveSystem;
