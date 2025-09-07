import Link from "next/link";
import { FiArrowRight } from "react-icons/fi";

// imports para React
const icons = {
  arrowRight: FiArrowRight,
}

export const Button = ({
  type = 'button',
  className = '',
  disabled,
  children,
  showText = true, // si se muestra el texto del botón
  onClick,
  appearance = 'primary',
  icon = null, // nombre del ícono como string, ej: "arrowRight"
  iconPosition = 'right', // opcional: 'left' o 'right'
  href = null, // Make href optional - if null, renders button instead of link
  size = 'default' // 'small', 'default', 'large'
}) => {
  const appearances = {
    primary: `
      bg-orange-500 
      text-white font-medium
      rounded-full 
      hover:bg-orange-700
      hover:scale-[1.02]
      active:scale-[0.98]
      transition-all duration-300 ease-out
    `,
    secondary: `
      bg-white/10 
      text-white font-medium
      border border-white/20
      rounded-full
      backdrop-blur-md
      shadow-lg shadow-black/10
      hover:bg-white/15 
      hover:border-white/30
      hover:scale-[1.02]
      active:scale-[0.98]
      transition-all duration-300 ease-out
    `,
    logout: `
      bg-white/90 
      text-red-500 font-medium
      border border-red-500/20
      rounded-full
      backdrop-blur-md
      hover:bg-red-50
      hover:border-red-500/40
      transition-all duration-300
    `
  };

  // Standardized sizes - same padding regardless of icon presence
  const sizes = {
    small: "px-4 py-2 text-sm min-h-[36px]",
    default: "px-6 py-3 text-base min-h-[48px]",
    large: "px-8 py-4 text-lg min-h-[56px]"
  };

  // Icon sizes that fit well within the button padding
  const iconSizes = {
    small: 16,
    default: 20,
    large: 24
  };

  // Busca el ícono dinámicamente por nombre
  const Icon = icon ? icons[icon] : null;
  
  const buttonContent = (
    <>
      {iconPosition === 'left' && Icon && (
        <Icon 
          size={iconSizes[size]} 
          className="transition-transform duration-300  flex-shrink-0" 
        />
      )}
      {showText === true && (
        <span className="relative z-10">{children}</span>
      )}
      {iconPosition === 'right' && Icon && (
        <div className={`
          ${appearance === 'primary' ? 'bg-white/20' : 'bg-white/10'} 
          rounded-full
          transition-all duration-300 
          group-hover:bg-white/30
          ${appearance === 'primary' ? 'group-hover:-rotate-45' : ''}
          flex items-center justify-center
          flex-shrink-0
          ${size === 'small' ? 'w-6 h-6' : size === 'large' ? 'w-8 h-8' : 'w-7 h-7'}
        `}>
          <Icon 
            size={size === 'small' ? 12 : size === 'large' ? 16 : 14} 
            className="transition-transform duration-300 " 
          />
        </div>
      )}
    </>
  );

  const baseClasses = `
    ${appearances[appearance]} 
    ${sizes[size]} 
    ${className} 
    group
    inline-flex items-center justify-center gap-3
    font-medium
    disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100
    relative overflow-hidden
    select-none
  `;

  if (href) {
    return (
      <Link href={href} target="_blank" rel="noopener noreferrer" className={baseClasses}>
        {/* Background glow effect for primary */}
        {appearance === 'primary' && (
          <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full blur-xl -z-10"></div>
        )}
        {buttonContent}
      </Link>
    );
  }

  // Otherwise, render as button
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
    >
      {/* Background glow effect for primary */}
      {appearance === 'primary' && (
        <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full blur-xl -z-10"></div>
      )}
      {buttonContent}
    </button>
  );
};