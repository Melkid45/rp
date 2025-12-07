class RAGE {    
    pool = new Map();

    constructor() {
        window.mp?.events.add("__events:call", (eventName, ...args) => {
            this.call(eventName, ...args);
        });
    }

    /**
     * Функция для регистрации евента
     * @param {string} eventName 
     * @param {Function} callback 
     */
    on(eventName, callback) {
        if (!this.pool.has(eventName))
            this.pool.set(eventName, []);

        const callbacks = this.pool.get(eventName) || [];
        callbacks.push(callback);

        this.pool.set(eventName, callbacks);
    }

    /**
     * Функция для уделения евента
     * @param {string} eventName 
     * @param {Function} callback 
     * @returns 
     */
    remove(eventName, callback = null) {
        if (this.pool.has(eventName)) {
            let callbacks = [];

            if (callback) {
                callbacks = this.pool.get(eventName) || [];

                for (let i = 0; i < callbacks.length; i++) {
                    if (callbacks[i] === callback) {
                        callbacks.splice(i, 1);
                        break;
                    }
                }
            }
            
            callbacks.length ? this.pool.set(eventName, callbacks) : this.pool.delete(eventName);
        }
    }

    /**
     * Функция вызова евентов
     * @param {string} eventName 
     * @param  {...any} args 
     * @returns 
     */
    call(eventName, ...args) {
        if (this.pool.has(eventName)) {
            const callbacks = this.pool.get(eventName) || [];
    
            callbacks.forEach((callback) => {
                callback(...args);
            });
        }
    }

    /**
     * Функция для вызова клиентского евента
     * @param {string} eventName 
     * @param {...any} args 
     */
    callClient(eventName, ...args) {
        if (this.isProduction) {
            mp.trigger(eventName, ...args);
        } else {
            console.log(`[W2C] ${eventName}: ${args}`);
        }
    }

    get isProduction() {
        return window.mp && window.mp.trigger && window.mp.events;
    }
}

export const rage = new RAGE();