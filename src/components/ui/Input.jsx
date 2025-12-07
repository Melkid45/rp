import React from 'react';

const Input = ({
    label,
    error,
    icon,
    variant = 'default',
    className = '',
    ...props
}) => {

    return (
        <div className="input-wrapper">
            <div className='input-wrap'>
                <label className='input-wrap-label' htmlFor="">
                    {icon}
                </label>
                <input
                    className={`${className}`}
                    {...props}
                />
            </div>
            {error && (
                <p className="errors">{error}</p>
            )}
        </div>
    )
}

export default Input;