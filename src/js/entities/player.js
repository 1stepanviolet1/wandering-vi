/**
 * wandering-vi
 * 
 * This work is dedicated to the public domain under CC0 1.0 Universal.
 * https://creativecommons.org/publicdomain/zero/1.0/
 */


class Player {
    constructor() {
        this._x = 0;
        this._y = 0;
        this._jump_val = 3;
        this._managers = {
            game: null,
            event: null,
            physics: null,
            map: null,
            sound: null,
            sprite: null
        };

        this._route = "right"; // Possible values: "left", "right"
        this._exp = 0;
    }

    get x() { return this._x; }
    get y() { return this._y; }
    get jumpVal() { return this._jump_val; }
    get managers() { return this._managers; }
    get route() { return this._route; }
    get exp() { return this._exp; }
    
    set x(value) {
        if (typeof value !== 'number' || isNaN(value)) {
            console.error('x must be a valid number');
            return;
        }

        if (value < 0) {
            console.error('x must be non-negative');
            return;
        }

        this._x = value;
    }
    set y(value) {
        if (typeof value !== 'number' || isNaN(value)) {
            console.error('y must be a valid number');
            return;
        }

        if (value < 0) {
            console.error('y must be non-negative');
            return;
        }

        this._y = value;
    }

    set jumpVal(value) {
        if (typeof value !== 'number' || isNaN(value)) {
            console.error('jumpVal must be a valid number');
            return;
        }
        if (value >= 0) {
            console.error('jumpVal must be negative');
            return;
        }

        this._jump_val = value;
    }

    set managers(value) {
        if (typeof value !== 'object' || value === null || value === undefined) {
            console.error('managers must be a valid object');
            return;
        }

        const curr_managers = this._managers;

        try {
            this._managers = {
                game: value.game || curr_managers.game,
                event: value.event || curr_managers.event,
                physics: value.physics || curr_managers.physics,
                map: value.map || curr_managers.map,
                sound: value.sound || curr_managers.sound,
                sprite: value.sprite || curr_managers.sprite
            };
        } catch (error) {
            this._managers = curr_managers;
            console.error(error);
        }
    }

    set route(value) {
        if (value !== "left" && value !== "right") {
            console.error('route must be either "left" or "right"');
            return;
        }

        this._route = value;
    }

    increase_exp(amount) {
        if (typeof amount !== 'number' || isNaN(amount)) {
            console.error('amount must be a valid number');
            return;
        }
        if (amount <= 0) {
            console.error('amount must be positive');
            return;
        }

        this._exp += amount;
    }

    attack() {
        // TODO: прописать логику атаки
    }

    jump() {
        // TODO: прописать логику прыжка
    }

    move(route) {
        // TODO: прописать логику движения
    }

}

export default Player;

