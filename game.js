const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  physics: {
    default: 'arcade',
    arcade: { debug: false }
  },
  scene: { preload, create, update }
};

const game = new Phaser.Game(config);

let car;
let cursors;

function preload() {
  this.load.image('car', 'https://i.imgur.com/5QFZ8vP.png');
}

function create() {
  car = this.physics.add.sprite(
    config.width / 2,
    config.height - 120,
    'car'
  );
  car.setCollideWorldBounds(true);
  cursors = this.input.keyboard.createCursorKeys();
}

function update() {
  car.setVelocityX(0);
  if (cursors.left.isDown) car.setVelocityX(-300);
  if (cursors.right.isDown) car.setVelocityX(300);
}
