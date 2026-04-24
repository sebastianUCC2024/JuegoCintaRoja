/**
 * Clase para objetos interactuables
 * Se implementará en futuras entregas
 */
class Interactable {
  constructor(scene, x, y, type) {
    this.scene = scene;
    this.type = type;
    // TODO: Implementar en próxima entrega
  }

  interact() {
    console.log('Interactable: Interacción con', this.type);
  }
}

export default Interactable;
