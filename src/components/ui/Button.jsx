export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Tag = 'button',
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-body font-medium rounded-full transition-all duration-200 ripple cursor-pointer select-none';

  const variants = {
    primary: 'bg-[#3D6B4F] text-white hover:bg-[#5A8C6A] active:scale-95 shadow-sm hover:shadow-md',
    outline: 'border-2 border-[#3D6B4F] text-[#3D6B4F] bg-transparent hover:bg-[#3D6B4F] hover:text-white active:scale-95',
    ghost: 'text-[#3D6B4F] bg-transparent hover:bg-[#F0EBE3] active:scale-95',
    accent: 'bg-[#A67C52] text-white hover:opacity-90 active:scale-95 shadow-sm',
    white: 'bg-white text-[#3D6B4F] hover:bg-[#F0EBE3] active:scale-95 shadow-sm',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
    xl: 'px-10 py-5 text-xl',
  };

  return (
    <Tag
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}
