const juego = new Phaser.Game(800, 500, Phaser.CANVAS, 'game-container');

class EstadoPrincipal extends Phaser.State {
  private fondo!: Phaser.TileSprite;
  private jugador!: Phaser.Sprite;
  private cursores!: Phaser.CursorKeys;
  private musicaFondo!: Phaser.Sound;

  preload(): void {
    this.load.image('fondoNuevo', '/img/bg.jpg'); 
    this.load.spritesheet('personajeNuevo', '/img/pj.png', 108, 120); 
    this.load.audio('musica', '/sounds/sound.mp3');
  }
  create(): void {    
    this.fondo = this.add.tileSprite(0, 0, 800, 500, 'fondoNuevo');
      
    // Insertar y reproducir sonido de fondo en bucle (true)
    this.musicaFondo = this.add.audio('musica');
    //this.musicaFondo.play('', 0, 0.1, true); // Parámetros: marcador, posición, volumen (0.1), loop
    this.input.onDown.addOnce(() => {
          
          // 1. Forzamos al navegador a "despertar" el motor de audio
          if (this.game.sound.context && this.game.sound.context.state === 'suspended') {
              this.game.sound.context.resume();
          }
          
          // 2. Ahora sí, le damos play a la música con seguridad
          this.musicaFondo.play('', 0, 0.1, true); 
          
      }, this);

    // Nuevo personaje jugador animado
    this.jugador = this.add.sprite(100, 325, 'personajeNuevo');
      
    this.jugador.animations.add('correr', [0, 1, 2, 3, 4, 5, 6], 10, true);
    this.jugador.animations.play('correr');

    // Inicializamos el teclado
    this.cursores = this.input.keyboard.createCursorKeys();
  }
  update(): void {
    this.fondo.tilePosition.x -= 2;
    // Movimiento del personaje con el teclado
    if (this.cursores.right.isDown) {      
      this.jugador.x += 3;      
    } else if (this.cursores.left.isDown) {
      this.jugador.x -= 3;
      this.fondo.tilePosition.x += 4;
    }
      
    if (this.cursores.up.isDown) {
      this.jugador.y -= 3;
    } else if (this.cursores.down.isDown) {
      this.jugador.y += 3;
    }
  }
}

juego.state.add('principal', EstadoPrincipal)
juego.state.start('principal')