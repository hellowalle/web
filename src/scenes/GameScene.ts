import Phaser from "phaser";

export class GameScene extends Phaser.Scene {
  private tank!: Phaser.GameObjects.Rectangle;
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private elapsed = 0;
  private readonly DEMO_DURATION = 5000; // auto-end after 5s for skeleton demo
  private readonly TANK_SPEED = 150;

  constructor() {
    super({ key: "GameScene" });
  }

  create() {
    this.elapsed = 0;
    const { width, height } = this.scale;

    // Draw a simple border to represent the battlefield
    const border = this.add.graphics();
    border.lineStyle(2, 0x888888);
    border.strokeRect(16, 16, width - 32, height - 32);

    // Simple rectangle as player tank placeholder
    this.tank = this.add.rectangle(width / 2, height / 2, 24, 24, 0x00ff00);
    this.physics.add.existing(this.tank);

    this.cursors = this.input.keyboard!.createCursorKeys();

    // HUD text
    this.add
      .text(width / 2, 4, "GAME SCENE (arrows to move, auto-ends in 5s)", {
        fontSize: "11px",
        color: "#666666",
        fontFamily: "monospace",
      })
      .setOrigin(0.5, 0);
  }

  update(_time: number, delta: number) {
    this.elapsed += delta;

    const body = this.tank.body as Phaser.Physics.Arcade.Body;
    body.setVelocity(0);

    if (this.cursors.left.isDown) body.setVelocityX(-this.TANK_SPEED);
    else if (this.cursors.right.isDown) body.setVelocityX(this.TANK_SPEED);

    if (this.cursors.up.isDown) body.setVelocityY(-this.TANK_SPEED);
    else if (this.cursors.down.isDown) body.setVelocityY(this.TANK_SPEED);

    // Auto-transition to result after demo duration
    if (this.elapsed >= this.DEMO_DURATION) {
      this.scene.start("ResultScene", { win: true });
    }
  }
}
