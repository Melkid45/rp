import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import Back from '../assets/images/back.png';
import Left from '../assets/images/ui/left.png';
import Right from '../assets/images/ui/right.png';
import '../assets/styles/global.scss';
import { PROJECT_NAME } from '../const/vars';

const AuthLayout = ({ children, title, subtitle, footer }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const [backendError, setBackendError] = useState('');
    useEffect(() => {
        console.log('AuthLayout загружен, текущий путь:', location.pathname);

        // 1. Слушаем ошибки через window события (из eventSender.js)
        const handleBackendErrorEvent = (event) => {
            console.log('Событие ошибки от бэкенда через window:', event.detail);
            if (event.detail && event.detail.message) {
                setBackendError(event.detail.message);

                // Автоматически убираем через 5 секунд
                setTimeout(() => {
                    setBackendError('');
                }, 5000);
            }
        };

        window.addEventListener('backendError', handleBackendErrorEvent);

        // 2. Слушаем изменение hash (когда бэкенд меняет страницу через changePage)
        const handleHashChange = () => {
            const hash = window.location.hash.replace('#', '');
            console.log('Hash изменился:', hash, 'Текущий путь:', location.pathname);

            if (hash && hash !== location.pathname) {
                console.log('Переходим на:', hash);
                navigate(hash);
            }
        };

        window.addEventListener('hashchange', handleHashChange);

        // 3. Проверяем localStorage на наличие ошибок (на случай если reload сработал)
        const checkStoredError = () => {
            const errorFromStorage = localStorage.getItem('backend_error');
            if (errorFromStorage) {
                console.log('Найдена ошибка в localStorage:', errorFromStorage);
                setBackendError(errorFromStorage);
                localStorage.removeItem('backend_error');

                setTimeout(() => {
                    setBackendError('');
                }, 5000);
            }
        };

        checkStoredError();

        // 4. Также проверяем каждую секунду на случай пропуска
        const errorCheckInterval = setInterval(checkStoredError, 1000);

        return () => {
            window.removeEventListener('backendError', handleBackendErrorEvent);
            window.removeEventListener('hashchange', handleHashChange);
            clearInterval(errorCheckInterval);
        };
    }, [navigate, location.pathname]);

    const closeError = () => {
        setBackendError('');
    };
    return (
        <div className="auth-container">
            <div className="grad"></div>
            <img className='back' src={Back} alt="" />
            <div className="auth-container-wrap">
                <div className="ellipse"></div>
                <h1 className='wrap-title'>
                    <p>👋</p>
                    <p>Добро пожаловать на <span>{PROJECT_NAME}</span></p>
                </h1>
                <div className="auth-card">
                    <img className='left-image' src={Left} alt="" />
                    <img className='right-image' src={Right} alt="" />
                    <div className="form-navigation">
                        <NavLink to="/login" className="auth-link">Авторизация</NavLink>
                        <NavLink to="/register" className="auth-link">Регистрация</NavLink>
                        <NavLink to="/forgot-password" className="auth-link">Восстановление</NavLink>
                    </div>
                    {backendError && (
                        <div className='global-error'>
                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M7.56013 0.0431C6.97219 0.159578 6.47879 0.468546 6.11828 0.946069C5.99887 1.10426 0.488386 11.1407 0.239229 11.6538C0.164419 11.8079 0.079674 12.025 0.0509033 12.1363C-0.0103362 12.3734 -0.0178892 12.9133 0.0368001 13.1479C0.216664 13.92 0.777315 14.5736 1.49439 14.8471C1.90407 15.0034 1.75887 15 8 15C14.2411 15 14.0959 15.0034 14.5056 14.8471C15.2227 14.5736 15.7833 13.92 15.9632 13.1479C16.0179 12.9133 16.0103 12.3734 15.9491 12.1363C15.9203 12.025 15.8357 11.8079 15.761 11.6538C15.5141 11.1445 10.0017 1.10488 9.88172 0.946069C9.33608 0.223451 8.42962 -0.129127 7.56013 0.0431ZM8.38489 3.88136C8.58676 3.97004 8.79668 4.19366 8.87616 4.40467C8.9404 4.57525 8.94119 4.61158 8.93291 7.11962L8.92455 9.66168L8.84657 9.8133C8.74706 10.0068 8.51126 10.2178 8.32331 10.2814C8.13621 10.3447 7.86379 10.3447 7.67669 10.2814C7.48874 10.2178 7.25293 10.0068 7.15343 9.8133L7.07545 9.66168L7.06709 7.12559C7.05793 4.35997 7.05236 4.45653 7.2361 4.19319C7.48479 3.83679 7.97841 3.70279 8.38489 3.88136ZM8.38489 11.3519C8.8539 11.5579 9.07457 12.1629 8.84551 12.6147C8.74769 12.8076 8.51189 13.019 8.32331 13.0828C7.99536 13.1938 7.63078 13.123 7.38084 12.8998C6.83958 12.4165 7.0128 11.5638 7.70201 11.3188C7.8988 11.2488 8.18143 11.2625 8.38489 11.3519Z" fill="#F78529" />
                            </svg>
                            <p>{backendError}</p>
                            <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path fill-rule="evenodd" clip-rule="evenodd" d="M7.56013 0.0431C6.97219 0.159578 6.47879 0.468546 6.11828 0.946069C5.99887 1.10426 0.488386 11.1407 0.239229 11.6538C0.164419 11.8079 0.079674 12.025 0.0509033 12.1363C-0.0103362 12.3734 -0.0178892 12.9133 0.0368001 13.1479C0.216664 13.92 0.777315 14.5736 1.49439 14.8471C1.90407 15.0034 1.75887 15 8 15C14.2411 15 14.0959 15.0034 14.5056 14.8471C15.2227 14.5736 15.7833 13.92 15.9632 13.1479C16.0179 12.9133 16.0103 12.3734 15.9491 12.1363C15.9203 12.025 15.8357 11.8079 15.761 11.6538C15.5141 11.1445 10.0017 1.10488 9.88172 0.946069C9.33608 0.223451 8.42962 -0.129127 7.56013 0.0431ZM8.38489 3.88136C8.58676 3.97004 8.79668 4.19366 8.87616 4.40467C8.9404 4.57525 8.94119 4.61158 8.93291 7.11962L8.92455 9.66168L8.84657 9.8133C8.74706 10.0068 8.51126 10.2178 8.32331 10.2814C8.13621 10.3447 7.86379 10.3447 7.67669 10.2814C7.48874 10.2178 7.25293 10.0068 7.15343 9.8133L7.07545 9.66168L7.06709 7.12559C7.05793 4.35997 7.05236 4.45653 7.2361 4.19319C7.48479 3.83679 7.97841 3.70279 8.38489 3.88136ZM8.38489 11.3519C8.8539 11.5579 9.07457 12.1629 8.84551 12.6147C8.74769 12.8076 8.51189 13.019 8.32331 13.0828C7.99536 13.1938 7.63078 13.123 7.38084 12.8998C6.83958 12.4165 7.0128 11.5638 7.70201 11.3188C7.8988 11.2488 8.18143 11.2625 8.38489 11.3519Z" fill="#F78529" />
                            </svg>
                        </div>
                    )}
                    <div className="main-information">
                        {title && <h2 className="text-2xl font-bold text-white mt-6">{title}</h2>}
                        {subtitle && <p className="text-gray-400 mt-2">{subtitle}</p>}
                    </div>
                    <div className="form-group">
                        {children}
                    </div>
                    {footer && (
                        <div className="mt-6 pt-6 border-t border-gta-gray text-center">
                            {footer}
                        </div>
                    )}
                    <div className="ellipse-bottom"></div>

                </div>
            </div>
        </div>
    );
};

export default AuthLayout;