import Phaser from "phaser";

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: "BootScene" });
  }

  preload() {
    // Future: load spritesheets, tilemaps, audio, etc.
  }

  create() {
    this.scene.start("MenuScene");
  }
}
