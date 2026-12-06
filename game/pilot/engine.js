export class PrologueEngine {
    constructor(data) {
        this.data = data;
        this.reset("nastya");
    }

    reset(heroId = this.heroId || "nastya") {
        this.heroId = heroId;
        this.currentNodeId = "home_box";
        this.glitch = 0;
        this.clues = [];
        this.usedChoices = new Set();
        this.log = [];
        this.pushLog(`Выбран герой: ${this.getHero().name} (${this.getHero().archetype}).`);
        this.enterNode(this.currentNodeId, false);
    }

    getHero() {
        return this.data.heroes[this.heroId];
    }

    getCurrentNode() {
        return this.data.nodes[this.currentNodeId];
    }

    getAvailableChoices() {
        const node = this.getCurrentNode();
        return node.choices.filter((c) => !(c.once && this.usedChoices.has(c.id)));
    }

    selectHero(heroId) {
        if (!this.data.heroes[heroId]) return;
        this.reset(heroId);
    }

    choose(choiceId) {
        const node = this.getCurrentNode();
        const choice = node.choices.find((c) => c.id === choiceId);
        if (!choice) return;

        if (choice.nextNode === "__RESET__") {
            this.reset(this.heroId);
            return;
        }

        if (choice.once) {
            this.usedChoices.add(choice.id);
        }

        this.pushLog(`Действие: ${choice.text}`);

        if (choice.grantClue && !this.clues.includes(choice.grantClue)) {
            this.clues.push(choice.grantClue);
            this.pushLog(`Новая зацепка: ${choice.grantClue}`);
        }

        if (choice.glitchDelta) {
            const scoutBonus = this.getHero().statBonus.scout || 0;
            const mitigated = choice.glitchDelta > 10 && scoutBonus >= 2 ? choice.glitchDelta - 3 : choice.glitchDelta;
            this.glitch = Math.min(100, this.glitch + mitigated);
            this.pushLog(`Уровень Сбоя: ${this.glitch}%`);
        }

        if (choice.nextNode && choice.nextNode !== this.currentNodeId) {
            this.enterNode(choice.nextNode, true);
        }
    }

    enterNode(nodeId, addGlitch = true) {
        this.currentNodeId = nodeId;
        const node = this.getCurrentNode();
        if (addGlitch && node.glitchDelta) {
            this.glitch = Math.min(100, this.glitch + node.glitchDelta);
        }
        this.pushLog(`[${node.label}] ${node.summary}`);
    }

    pushLog(entry) {
        this.log.unshift(entry);
    }
}