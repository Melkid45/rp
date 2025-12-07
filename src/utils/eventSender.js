/**
 * 
 * @param {'cef'|'client'|'server'} type
 * @param {string} eventName
 * @param {any} data
 * @param {function} callback
 */
export const sendEvent = (eventName, data, callback = null) => {
    console.log(`RAGE MP Event: ${eventName}`, data);

    if (typeof mp !== 'undefined' && mp.trigger) {
        const dataToSend = typeof data === 'object' ? JSON.stringify(data) : data;

        if (callback) {
            mp.events.add(`cef:${eventName}:response`, callback);
        }

        mp.trigger(`cef:${eventName}`, dataToSend);
        return true;
    } else {
        console.warn('RAGE MP не обнаружен. Режим разработки.');
        if (callback) {
            setTimeout(() => {
                callback(true, { success: true, message: 'Тестовый ответ' });
            }, 1000);
        }
        return false;
    }
};



export const sendAuthEvent = {
    signin: (data, callback) => sendEvent('client:authentication::signin', data, callback),
    signup: (data, callback) => sendEvent('client:authentication::signup', data, callback),
    recoveryLogin: (login, callback) => sendEvent('client:authentication::recovery::login', { login }, callback),
    recoveryCode: (code, callback) => sendEvent('client:authentication::recovery::code', { code }, callback),
    recoveryPassword: (password, callback) => sendEvent('client:authentication::recovery::password', { password }, callback)
};

export const initRageMPListeners = () => {
    if (typeof mp === 'undefined') return;

    mp.events.add('auth:signin:response', (success, message, token) => {
        console.log('Ответ на авторизацию:', success, message);
    });

    mp.events.add('auth:signup:response', (success, message) => {
        console.log('Ответ на регистрацию:', success, message);
    });

    mp.events.add('auth:recovery::login:response', (success, message) => {
        console.log('Ответ на запрос восстановления:', success, message);
        if (window.recoveryLoginCallback) {
            window.recoveryLoginCallback(success, { message });
            delete window.recoveryLoginCallback;
        }
    });

    mp.events.add('auth:recovery::code:response', (success, message) => {
        console.log('Ответ на код восстановления:', success, message);
        if (window.recoveryCodeCallback) {
            window.recoveryCodeCallback(success, { message });
            delete window.recoveryCodeCallback;
        }
    });

    mp.events.add('auth:recovery::password:response', (success, message) => {
        console.log('Ответ на смену пароля:', success, message);
        if (window.recoveryPasswordCallback) {
            window.recoveryPasswordCallback(success, { message });
            delete window.recoveryPasswordCallback;
        }
    });

    mp.events.add('cef:auth::changePage', (page) => {
        console.log('Бэкенд говорит: переходи на', page);
        window.location.hash = '#' + page;
        window.dispatchEvent(new CustomEvent('backendPageChange', {
            detail: { page }
        }));
    });
    mp.events.add('cef:auth::showError', (errorText) => {
        console.log('Ошибка от бэкенда:', errorText);

        // localStorage.setItem('backend_error', errorText);

        window.dispatchEvent(new CustomEvent('backendError', {
            detail: { message: errorText }
        }));

    });
    mp.events.add('closeBrowser', () => {
        if (typeof mp !== 'undefined' && mp.trigger) {
            mp.trigger('closeAuthBrowser');
        }
    });
};