import Phaser from "phaser";

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: "MenuScene" });
  }

  create() {
    const { width, height } = this.scale;

    this.add
      .text(width / 2, height / 3, "TANK BATTLE", {
        fontSize: "36px",
        color: "#ffffff",
        fontFamily: "monospace",
      })
      .setOrigin(0.5);

    const startText = this.add
      .text(width / 2, height / 2 + 40, "PRESS ENTER TO START", {
        fontSize: "18px",
        color: "#aaaaaa",
        fontFamily: "monospace",
      })
      .setOrigin(0.5);

    // Blink effect
    this.tweens.add({
      targets: startText,
      alpha: 0,
      duration: 500,
      yoyo: true,
      repeat: -1,
    });

    this.input.keyboard?.on("keydown-ENTER", () => {
      this.scene.start("GameScene");
    });
  }
}
