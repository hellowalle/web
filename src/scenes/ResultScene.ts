import Phaser from "phaser";

export class ResultScene extends Phaser.Scene {
  constructor() {
    super({ key: "ResultScene" });
  }

  create(data: { win?: boolean }) {
    const { width, height } = this.scale;
    const message = data.win ? "YOU WIN!" : "GAME OVER";

    this.add
      .text(width / 2, height / 3, message, {
        fontSize: "36px",
        color: data.win ? "#00ff00" : "#ff0000",
        fontFamily: "monospace",
      })
      .setOrigin(0.5);

    this.add
      .text(width / 2, height / 2 + 40, "PRESS ENTER TO RETURN TO MENU", {
        fontSize: "14px",
        color: "#aaaaaa",
        fontFamily: "monospace",
      })
      .setOrigin(0.5);

    this.input.keyboard?.on("keydown-ENTER", () => {
      this.scene.start("MenuScene");
    });
  }
}
