export default function Badge({ children, variant = 'default', className = '' }) {
  const variants = {
    default: 'bg-[#F0EBE3] text-[#6B6560]',
    green: 'bg-[#3D6B4F]/10 text-[#3D6B4F]',
    accent: 'bg-[#A67C52]/10 text-[#A67C52]',
    online: 'bg-[#4A7C59]/15 text-[#4A7C59]',
    offline: 'bg-[#6B6560]/10 text-[#6B6560]',
    verified: 'bg-[#3D6B4F]/10 text-[#3D6B4F]',
  };

  return (
    <span
      className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-body font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
