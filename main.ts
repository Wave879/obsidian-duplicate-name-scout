import { Notice, Plugin } from "obsidian";
import { reportText, SCANNERS } from "../../src/scanners";
export default class FreeScoutPlugin extends Plugin {
  onload(): void {
    const scanner = SCANNERS["duplicate-name-scout"];
    this.addCommand({ id: "scan-duplicate-name-scout", name: scanner.command, callback: () => new Notice(reportText("duplicate-name-scout", scanner.run(this.app)), 12000) });
  }
}